"""The model: which folder the engine is to load, and fetching one.

A model folder is looked for where
``CELLGEMMA_MODEL`` says, then the folder chosen last time, then ``model/`` in
the repository, then ``model/`` in the data directory, then a model the server
fetched itself (the 4-bit one first).

A model is fetched file by file from Hugging Face or a mirror of it, and every
file is checked against a list written down in advance (``model-manifests/``):
its size and its sha256. So a mirror can stand in for Hugging Face, and a
folder from anywhere else can be checked the same way before it is used. What
a pause kept is gone on with.
"""
from __future__ import annotations

import collections
import hashlib
import json
import os
import re
import shutil
import threading
import time
from pathlib import Path
from typing import Callable

import httpx

from .config import DEFAULT_ENDPOINT, MANIFESTS_DIR, PREFERRED_VARIANT, SPACE_MARGIN, Paths
from .events import Hub
from .sidecar import Said

USER_AGENT = "cellgemma-web"
CHUNK = 1 << 20
# Seconds a server may take to answer with the next piece of a file.
READ_TIMEOUT = 20.0
# How long a pause waits for the thread to notice it.
PAUSE_GRACE = 30.0

IDLE: dict = {
    "state": "idle",
    "variant": None,
    "endpoint": None,
    "file": None,
    "file_bytes": 0,
    "file_total": 0,
    "total": 0,
    "total_bytes": 0,
    "bytes_per_second": None,
    "error": None,
    "model_dir": None,
}
AT_WORK = ("downloading", "verifying", "installing")
# A model folder put next to the code, as during development.
REPO_MODEL = MANIFESTS_DIR.parent / "model"
# What a model folder has at its root, whoever made it.
MARKS = ("config.json", "tokenizer.json", "controls_sample.json", "decoders")


def load_manifests(directory: Path) -> list[dict]:
    """The lists the models are checked against, the preferred model first."""
    manifests = []
    for path in sorted(directory.glob("*.json")):
        data = json.loads(path.read_text(encoding="utf-8"))
        if isinstance(data, dict) and isinstance(data.get("files"), list):
            manifests.append(data)
    manifests.sort(key=lambda manifest: (manifest.get("id") != PREFERRED_VARIANT, str(manifest.get("id"))))
    return manifests


def looks_like_model(folder: Path) -> bool:
    return folder.is_dir() and all((folder / mark).exists() for mark in MARKS)


def sha256_of(path: Path) -> str:
    digest = hashlib.sha256()
    with open(path, "rb") as handle:
        while True:
            block = handle.read(8 * CHUNK)
            if not block:
                break
            digest.update(block)
    return digest.hexdigest()


def check_folder(folder: Path, manifest: dict) -> dict:
    """What the folder has against the list: every file there, of the size and
    the checksum the list gives. What the list calls optional (the license) is
    welcome and not needed: it is no problem to be without it."""
    problems = []
    checked = 0
    for entry in manifest["files"]:
        path = folder / entry["path"]
        needed = not entry.get("optional")
        if not path.is_file():
            if needed:
                problems.append({"path": entry["path"], "problem": "missing"})
        elif path.stat().st_size != entry["bytes"] or sha256_of(path) != entry["sha256"]:
            if needed:
                problems.append({"path": entry["path"], "problem": "different"})
        else:
            checked += 1
    return {
        "variant": manifest["id"],
        "title": manifest.get("title", manifest["id"]),
        "repo": manifest["repo"],
        "revision": manifest["revision"],
        "ok": not problems,
        # The files there are, as the list says they are.
        "checked": checked,
        "problems": problems,
    }


def name_of(repo: str) -> str:
    """What a model's folder is called: the last part of its repository."""
    return repo.rstrip("/").rsplit("/", 1)[-1]


class _Paused(Exception):
    pass


class _Run:
    """One download at work: its own status and its own stop signal."""

    def __init__(self, manifest: dict, endpoint: str, folder: Path):
        self.manifest = manifest
        self.status = dict(IDLE)
        self.status.update(
            state="downloading",
            variant=manifest["id"],
            endpoint=endpoint,
            total_bytes=manifest["bytes"],
            model_dir=str(folder),
        )
        self.stop = threading.Event()


class ModelManager:
    def __init__(self, paths: Paths, hub: Hub, manifests_dir: Path = MANIFESTS_DIR):
        self.paths = paths
        self.hub = hub
        self.manifests = load_manifests(manifests_dir)
        self.status: dict = dict(IDLE)
        self.told_by_environment = os.environ.get("CELLGEMMA_MODEL") or None
        # Called with a folder's path when a download made a whole model.
        self.on_installed: Callable[[str], None] | None = None
        self._run: _Run | None = None
        self._thread: threading.Thread | None = None

    # ---- which model -----------------------------------------------------------------------

    def chosen(self) -> tuple[str | None, str]:
        """The folder the engine is to load, and where it was found."""
        candidates: list[tuple[str | None, str]] = [(self.told_by_environment, "环境变量 CELLGEMMA_MODEL")]
        remembered = self.remembered()
        candidates.append((remembered, "上次选的文件夹"))
        for folder, found in ((REPO_MODEL, "仓库里的 model/"), (self.paths.data / "model", "数据目录里的 model/")):
            candidates.append((str(folder) if looks_like_model(folder) else None, found))
        for manifest in self.manifests:
            folder = self.paths.models / name_of(manifest["repo"])
            if self._whole(folder, manifest):
                candidates.append((str(folder), "下载的模型"))
        for folder, found in candidates:
            if folder and looks_like_model(Path(folder)):
                return folder, found
        return None, ""

    def remembered(self) -> str | None:
        try:
            data = json.loads(self.paths.choice.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return None
        told = data.get("model_dir") if isinstance(data, dict) else None
        return told if isinstance(told, str) and told else None

    def remember(self, folder: str | None) -> None:
        path = self.paths.choice
        if folder is None:
            data = {}
        elif path.exists():
            try:
                data = json.loads(path.read_text(encoding="utf-8"))
            except (OSError, ValueError):
                data = {}
        else:
            data = {}
        data["model_dir"] = folder
        temporary = path.with_name(path.name + ".tmp")
        temporary.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        temporary.replace(path)

    # ---- what the page is offered -----------------------------------------------------------

    def manifest_of(self, variant: str) -> dict:
        for manifest in self.manifests:
            if manifest["id"] == variant:
                return manifest
        raise Said(f"没有叫「{variant}」的模型。", f"There is no model called “{variant}”.")

    def folder_of(self, manifest: dict) -> Path:
        return self.paths.models / name_of(manifest["repo"])

    def catalog(self) -> dict:
        variants = []
        for manifest in self.manifests:
            folder = self.folder_of(manifest)
            variants.append(
                {
                    "id": manifest["id"],
                    "title": manifest.get("title", manifest["id"]),
                    "repo": manifest["repo"],
                    "revision": manifest["revision"],
                    "bytes": manifest["bytes"],
                    "files": len(manifest["files"]),
                    "dir": str(folder),
                    "installed": self._whole(folder, manifest),
                }
            )
        try:
            free: int | None = shutil.disk_usage(self.paths.models).free
        except OSError:
            free = None
        return {
            "variants": variants,
            "default_endpoint": DEFAULT_ENDPOINT,
            "models_dir": str(self.paths.models),
            "free_bytes": free,
        }

    def _whole(self, folder: Path, manifest: dict) -> bool:
        """Whether every file of the list is there with the size the list gives.
        The checksum was checked when each arrived; this is not hashed again.
        What the list calls optional is not needed for a model to be whole."""
        return all(
            (folder / entry["path"]).is_file() and (folder / entry["path"]).stat().st_size == entry["bytes"]
            for entry in manifest["files"]
            if not entry.get("optional")
        )

    # ---- fetching --------------------------------------------------------------------------

    def at_work(self) -> bool:
        return self.status.get("state") in AT_WORK

    def start(self, variant: str, endpoint: str | None) -> dict:
        """Start fetching a model, or go on with one that was paused."""
        manifest = self.manifest_of(variant)
        source = (endpoint or DEFAULT_ENDPOINT).strip().rstrip("/")
        # Plain HTTP only from this computer itself: a mirror started by hand, or the tests.
        on_this_machine = re.fullmatch(r"http://(127\.0\.0\.1|localhost)(:\d+)?", source)
        if not source.startswith("https://") and not on_this_machine:
            raise Said("来源地址必须以 https:// 开头。", "The source address has to start with https://.")
        if self.at_work():
            if self.status.get("variant") == variant and self.status.get("endpoint") == source:
                return dict(self.status)
            raise Said("另一个下载还在进行，先暂停它。", "Another download is at work; pause it first.")
        folder = self.folder_of(manifest)
        arrived = sum(self._arrived(folder, entry) for entry in manifest["files"])
        remaining = manifest["bytes"] - arrived
        try:
            free = shutil.disk_usage(self.paths.models).free
        except OSError:
            free = 0
        if free < max(0, remaining) + SPACE_MARGIN:
            raise Said(
                f"磁盘放不下这个模型：还差 {max(0, remaining + SPACE_MARGIN - free) / 1e9:.1f} GB。",
                f"Not enough room on the disk for this model: {max(0, remaining + SPACE_MARGIN - free) / 1e9:.1f} GB short.",
            )
        folder.mkdir(parents=True, exist_ok=True)
        previous, self._thread = self._thread, None
        run = _Run(manifest, source, folder)
        run.status["total"] = arrived
        self._run = run
        self.status = dict(run.status)
        self._thread = threading.Thread(target=self._download, args=(run, previous), daemon=True, name="model-download")
        self._thread.start()
        return dict(self.status)

    @staticmethod
    def _has_final(folder: Path, entry: dict) -> bool:
        path = folder / entry["path"]
        return path.is_file() and path.stat().st_size == entry["bytes"]

    @classmethod
    def _arrived(cls, folder: Path, entry: dict) -> int:
        """How much of a file is there: all of it, or what a pause kept of its part."""
        if cls._has_final(folder, entry):
            return entry["bytes"]
        part = cls._part_of(folder / entry["path"])
        return min(part.stat().st_size, entry["bytes"]) if part.is_file() else 0

    def pause(self) -> bool:
        run = self._run
        if run is None or run.status["state"] not in AT_WORK:
            return False
        run.stop.set()
        return True

    def forget(self) -> None:
        """Throw away what a paused or failed download kept."""
        run = self._run
        thread = self._thread
        if run is not None:
            run.stop.set()
            if thread is not None and thread.is_alive() and thread is not threading.current_thread():
                thread.join(timeout=PAUSE_GRACE)
        variant = self.status.get("variant")
        self.status = dict(IDLE)
        self._run = None
        self._thread = None
        if variant:
            try:
                manifest = self.manifest_of(variant)
            except Said:
                return
            folder = self.folder_of(manifest)
            for part in folder.rglob("*.part"):
                part.unlink(missing_ok=True)

    def _download(self, run: _Run, previous: threading.Thread | None) -> None:
        """In a thread of its own: nothing is left at work if it goes."""
        try:
            # The thread of the download before, if it is still ending, is
            # waited for: two must not write one file.
            if previous is not None and previous.is_alive():
                previous.join()
            self._bring(run)
        except _Paused:
            run.status.update(state="paused", bytes_per_second=None)
            self._tell(run)
        except Exception as error:  # noqa: BLE001: whatever went wrong, the page is told
            said = error.in_language("zh") if isinstance(error, Said) else f"{type(error).__name__}: {error}"
            run.status.update(state="failed", error=said, bytes_per_second=None)
            self._tell(run)
        finally:
            if self._run is run:
                self._run = None

    def _bring(self, run: _Run) -> None:
        """Fetch every file of the list and see to it that the folder is whole."""
        manifest, status = run.manifest, run.status
        folder = Path(status["model_dir"])
        with httpx.Client(
                follow_redirects=True,
                timeout=httpx.Timeout(30.0, read=READ_TIMEOUT),
                headers={"User-Agent": USER_AGENT},
        ) as client:
            for entry in manifest["files"]:
                if run.stop.is_set():
                    raise _Paused
                target = folder / entry["path"]
                target.parent.mkdir(parents=True, exist_ok=True)
                if self._has_final(folder, entry):
                    continue
                if not self._fetch(client, run, entry, target):
                    # The source has no such file, and none is needed.
                    status.update(file=None, file_bytes=0, file_total=0)
                    self._tell(run)
                    continue
                status["state"] = "verifying"
                status["bytes_per_second"] = None
                self._tell(run)
                part = self._part_of(target)
                if sha256_of(part) != entry["sha256"]:
                    part.unlink(missing_ok=True)
                    raise Said(
                        f"{entry['path']} 与清单不一致，已经删掉；再点一次继续会重新下载这个文件。",
                        f"{entry['path']} does not match the list and was removed; start again to fetch it anew.",
                    )
                part.replace(target)
                status.update(file=None, file_bytes=0, file_total=0)
                self._tell(run)
            if run.stop.is_set():
                raise _Paused
            status["state"] = "installing"
            self._tell(run)
            whole = check_folder(folder, manifest)
            if not whole["ok"]:
                missing = sum(1 for problem in whole["problems"] if problem["problem"] == "missing")
                raise Said(
                    f"下载结束时有 {len(whole['problems'])} 个文件与清单对不上"
                    + ("，再点一次继续会把它们补齐。" if missing else "。"),
                    f"When the download ended, {len(whole['problems'])} files did not match the list"
                    + ("; start again to fetch the missing ones." if missing else "."),
                )
            status.update(
                state="done",
                total=status["total_bytes"],
                file=None,
                file_bytes=0,
                file_total=0,
                bytes_per_second=None,
                error=None,
            )
            self._tell(run)
            self.remember(str(folder))
            if self.on_installed:
                self.on_installed(str(folder))

    @staticmethod
    def _part_of(target: Path) -> Path:
        return target.with_name(target.name + ".part")

    def _fetch(self, client: httpx.Client, run: _Run, entry: dict, target: Path) -> bool:
        """One file, gone on with from where a pause left its part. False when
        the source has no such file and the list does not need it."""
        manifest, status = run.manifest, run.status
        url = f"{status['endpoint']}/{manifest['repo']}/resolve/{manifest['revision']}/{entry['path']}"
        part = self._part_of(target)
        there = min(part.stat().st_size, entry["bytes"]) if part.is_file() else 0
        if part.is_file() and part.stat().st_size > entry["bytes"]:
            # Longer than the file: it is not the file on its way. What it held
            # is not counted as arrived any more, and the file is made anew.
            part.unlink()
            status["total"] -= there
            there = 0
        if there and there >= entry["bytes"]:
            # As long as the file: it is checked after, as a part that has
            # just arrived is; the source is not asked for anything.
            return True
        # What the run has counted as arrived for this file is what its part holds.
        start = there
        counted = start
        headers = {"Range": f"bytes={start}-"} if start else {}
        status.update(file=entry["path"], file_bytes=start, file_total=entry["bytes"])
        with client.stream("GET", url, headers=headers) as response:
            append = False
            if response.status_code == 206:
                # From `start` to the end: the length said is what is still coming.
                append = True
                length = start + int(response.headers.get("Content-Length") or 0)
            elif response.status_code == 416:
                # Nothing is left that was asked for: the part is as long as the file, or longer.
                return True
            elif response.status_code == 200:
                length = int(response.headers.get("Content-Length") or entry["bytes"])
            elif response.status_code == 404 and entry.get("optional"):
                # This copy of the repository has no such file, and none is needed.
                part.unlink(missing_ok=True)
                status["total"] -= counted
                return False
            else:
                raise Said(
                    f"来源没有给出 {entry['path']}（HTTP {response.status_code}）。",
                    f"The source did not give {entry['path']} (HTTP {response.status_code}).",
                )
            if start and (not append or start > length):
                # The source did not go on from where the part stood, or the part
                # is longer than the file: the file is made anew, and what the
                # part held is no longer counted as arrived.
                status["total"] -= counted
                append, start = False, 0
                status["file_bytes"] = 0
            status["file_total"] = length
            window: collections.deque[tuple[float, int]] = collections.deque(maxlen=20)
            last_told = 0.0
            with open(part, "ab" if append else "wb") as handle:
                for chunk in response.iter_bytes(chunk_size=CHUNK):
                    if run.stop.is_set():
                        raise _Paused
                    handle.write(chunk)
                    status["total"] += len(chunk)
                    status["file_bytes"] = handle.tell()
                    window.append((time.monotonic(), status["total"]))
                    if window[0][0] < time.monotonic() and len(window) == window.maxlen:
                        seconds = window[-1][0] - window[0][0]
                        status["bytes_per_second"] = int((window[-1][1] - window[0][1]) / seconds) if seconds > 0 else None
                    if time.monotonic() - last_told > 0.25:
                        self._tell(run)
                        last_told = time.monotonic()
        return True

    def _tell(self, run: _Run) -> None:
        """The status is the page's only while this download is the current one."""
        if self._run is not run:
            return
        self.status = dict(run.status)
        self.hub.publish("model-download-progress", json.dumps(self.status, ensure_ascii=False))

    # ---- a folder from elsewhere -------------------------------------------------------------

    def verify(self, told: str) -> dict:
        folder = Path(told).expanduser()
        if not folder.is_dir():
            raise Said(f"没有这个文件夹：{told}", f"There is no such folder: {told}")
        if not looks_like_model(folder):
            raise Said(
                "这个文件夹里没有模型要有的文件（config.json、tokenizer.json、controls_sample.json、decoders）。",
                "The folder does not hold what a model folder holds (config.json, tokenizer.json, controls_sample.json, decoders).",
            )
        checks = [check_folder(folder, manifest) for manifest in self.manifests]
        for check in checks:
            if check["ok"]:
                return check
        # None is whole: the one it is nearest to being is what is told.
        return min(checks, key=lambda check: len(check["problems"]))

    def use(self, told: str) -> str:
        """Make the folder at `told` the one the engine loads."""
        folder = Path(told).expanduser()
        if not looks_like_model(folder):
            raise Said(
                "这个文件夹不是一个模型文件夹。",
                "This folder is not a model folder.",
            )
        self.remember(str(folder))
        return str(folder)

