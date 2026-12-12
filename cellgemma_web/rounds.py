"""The rounds the server keeps: one file for what a round says, and next to
it the values of every gene of the panel.

The files are named and split as they always have been, so that what is
written about reading them holds here too: ``pred_<time>_<pid>_<dataset>.json``
holds the result without ``full_profile``, and ``<the same>.full.json`` holds
``full_profile``.
"""
from __future__ import annotations

import json
import os
import re
import time
from pathlib import Path

from .config import DEFAULT_RESULTS_KEEP

NAME = re.compile(r"pred_\d+_\d+_[A-Za-z0-9_]+\.json")


def is_result_file(name: str) -> bool:
    """A result file, not the profile next to it."""
    return bool(NAME.fullmatch(name)) and not name.endswith(".full.json")


class RoundStore:
    def __init__(self, directory: Path, keep: int = DEFAULT_RESULTS_KEEP):
        self.directory = directory
        self.keep = keep
        directory.mkdir(parents=True, exist_ok=True)
        # The round that ran last, as the page asks for it after each round.
        self.last: dict[str, str | None] = {"saved_path": None, "full_profile_path": None}

    def save(self, result: dict) -> tuple[Path, Path | None]:
        """Write a round's result and its profile; prune the oldest beyond `keep`."""
        main = dict(result)
        profile = main.pop("full_profile", None)
        dataset = re.sub(r"[^A-Za-z0-9_]", "_", str(main.get("dataset", "unknown")))
        stem = f"pred_{int(time.time())}_{os.getpid()}_{dataset}"
        main_path = self.directory / f"{stem}.json"
        at = 1
        while main_path.exists():
            at += 1
            main_path = self.directory / f"{stem}_{at}.json"
        profile_path = None
        if isinstance(profile, dict):
            profile_path = main_path.with_name(main_path.stem + ".full.json")
            _write(profile_path, profile)
        _write(main_path, main)
        self.last = {"saved_path": str(main_path), "full_profile_path": str(profile_path) if profile_path else None}
        self.prune()
        return main_path, profile_path

    def names(self) -> list[str]:
        return sorted(p.name for p in self.directory.iterdir() if p.is_file() and is_result_file(p.name))

    def prune(self) -> int:
        """Remove the oldest rounds beyond `keep`, their profiles with them."""
        gone = self.names()[: max(0, len(self.names()) - self.keep)]
        for name in gone:
            for path in (self.directory / name, self.directory / (name[:-5] + ".full.json")):
                path.unlink(missing_ok=True)
        return len(gone)

    def latest(self) -> dict[str, str | None]:
        return dict(self.last)

    def _open(self, told: str, profile: bool) -> Path:
        """The file at `told`, if it is one of this store's and of the kind asked for."""
        try:
            path = Path(told).resolve()
            path.relative_to(self.directory.resolve())
        except (ValueError, OSError):
            raise NotAFileOfThisStore(told) from None
        if not path.is_file():
            raise NotAFileOfThisStore(told)
        if profile:
            if not path.name.endswith(".full.json"):
                raise NotAFileOfThisStore(told)
        elif not is_result_file(path.name):
            raise NotAFileOfThisStore(told)
        return path

    def read_result(self, told: str) -> dict:
        return _read(self._open(told, profile=False))

    def read_profile(self, told: str) -> dict:
        return _read(self._open(told, profile=True))


class NotAFileOfThisStore(Exception):
    """Not a file the store wrote: elsewhere, another kind, or not there."""


def _write(path: Path, data: dict) -> None:
    temporary = path.with_name(path.name + ".tmp")
    with open(temporary, "w", encoding="utf-8") as handle:
        json.dump(data, handle, ensure_ascii=False)
    temporary.replace(path)


def _read(path: Path) -> dict:
    try:
        with open(path, encoding="utf-8") as handle:
            data = json.load(handle)
    except (OSError, ValueError):
        raise NotAFileOfThisStore(str(path)) from None
    if not isinstance(data, dict):
        raise NotAFileOfThisStore(str(path))
    return data
