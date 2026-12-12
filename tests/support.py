"""What the tests share: a data directory, a fake engine, a folder of files
served over HTTP with the ranges a resumed download asks for."""
from __future__ import annotations

import hashlib
import http.server
import json
import os
import re
import shutil
import socket
import sys
import tempfile
import threading
import time
import unittest
from contextlib import contextmanager
from pathlib import Path
from unittest import mock

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT))

from cellgemma_web import models  # noqa: E402
from cellgemma_web.app import create_app  # noqa: E402
from cellgemma_web.config import Paths  # noqa: E402


def fake_engine_command(model_dir: str) -> list[str]:
    return [sys.executable, str(HERE / "fake_engine.py"), "--model", model_dir, "--serve"]


def make_model(folder: Path) -> Path:
    """A folder with what marks a model folder; nothing in it is a model."""
    folder.mkdir(parents=True, exist_ok=True)
    for name in ("config.json", "tokenizer.json", "controls_sample.json"):
        (folder / name).write_text("{}\n", encoding="utf-8")
    (folder / "decoders").mkdir()
    return folder


def a_manifest(variant: str, files: list[dict]) -> dict:
    """A list of files as ``model-manifests/`` holds them, for a model of `variant`."""
    return {
        "id": variant,
        "repo": f"someone/model-{variant}",
        "revision": "0" * 40,
        "title": f"Model {variant}",
        "bytes": sum(entry["bytes"] for entry in files),
        "files": files,
    }


def an_entry(path: str, content: bytes, sha256: str | None = None) -> dict:
    """A file of a list: where it is, how long, and its checksum (or one given)."""
    return {"path": path, "bytes": len(content), "sha256": sha256 or hashlib.sha256(content).hexdigest()}


def manifests_in(folder: Path, *manifests: dict) -> Path:
    """The lists written as ``model-manifests/`` holds them: one file a model."""
    folder.mkdir(parents=True, exist_ok=True)
    for manifest in manifests:
        (folder / f"{manifest['id']}.json").write_text(json.dumps(manifest), encoding="utf-8")
    return folder


class Hermetic:
    """Nothing of this computer's decides what a test sees: neither a model the
    environment names, nor a ``model/`` folder in the repository."""

    def make_hermetic(self) -> None:
        environment = mock.patch.dict(os.environ)
        environment.start()
        self.addCleanup(environment.stop)
        for name in ("CELLGEMMA_MODEL", "CELLGEMMA_DATA_DIR"):
            os.environ.pop(name, None)
        repository = mock.patch.object(models, "REPO_MODEL", self.tmp / "no-model-in-the-repository")
        repository.start()
        self.addCleanup(repository.stop)


# A decoder of two mebibytes, for what is fetched in pieces.
BIG = bytes(range(256)) * 8192
# What marks a model folder, as files of a list.
MARKS = ("config.json", "tokenizer.json", "controls_sample.json")


class Served:
    """The server over a client that runs it as it runs for real: started
    before the first request is answered, stopped after the last."""

    @contextmanager
    def client(self, **options):
        from fastapi.testclient import TestClient

        app = create_app(self.paths, engine_command=fake_engine_command, **options)
        self.server = app.state.server
        with TestClient(app) as client:
            yield client

    def use_model(self, client, folder: Path | None = None) -> None:
        """Make `folder` (the test's model by default) the one the engine loads."""
        told = str(folder or self.tmp / "a-model")
        response = client.post("/api/models/use", json={"path": told})
        assert response.status_code == 200, response.text


class Case(Hermetic, Served, unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = Path(tempfile.mkdtemp(prefix="cellgemma_web_test_"))
        self.addCleanup(shutil.rmtree, self.tmp, ignore_errors=True)
        self.paths = Paths(self.tmp / "data")
        self.model = make_model(self.tmp / "a-model")
        self.make_hermetic()

class LiveCase(Case):
    """The server as it runs for real: uvicorn on a port of its own, asked over
    HTTP, answered only at its own address."""

    @contextmanager
    def live(self, client=None, **options):
        """The server running, and a client to ask it with: one of the test's
        own if it is given (`client`), so that a request can outlive the server."""
        import httpx
        import uvicorn

        from cellgemma_web.serve import Server

        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.bind(("127.0.0.1", 0))
        sock.listen(128)
        port = sock.getsockname()[1]
        address = f"http://127.0.0.1:{port}"
        owned = client is None
        if owned:
            client = httpx.Client(base_url=address, timeout=30)
        else:
            client.base_url = address
        hosts = {f"127.0.0.1:{port}", f"localhost:{port}"}
        app = create_app(
            self.paths,
            engine_command=fake_engine_command,
            addresses=hosts,
            origins={f"http://{host}" for host in hosts},
            **options,
        )
        self.server = app.state.server
        running = Server(uvicorn.Config(app, log_level="warning"), self.server.hub)
        thread = threading.Thread(target=running.run, kwargs={"sockets": [sock]}, daemon=True)
        thread.start()
        try:
            self.assertTrue(wait_until(lambda: running.started, seconds=10), "the server did not start")
            yield client
        finally:
            running.should_exit = True
            thread.join(timeout=10)
            self.assertFalse(thread.is_alive(), "the server did not stop")
            sock.close()
            if owned:
                client.close()


class ServerCase(Hermetic, Served, unittest.TestCase):
    """A folder served over HTTP on a port of its own, with Range honoured.
    A request can be held until the test lets it go (`hold_next`)."""

    def setUp(self) -> None:
        self.tmp = Path(tempfile.mkdtemp(prefix="cellgemma_web_files_"))
        self.addCleanup(shutil.rmtree, self.tmp, ignore_errors=True)
        self.folder = self.tmp / "served"
        self.folder.mkdir()
        self.paths = Paths(self.tmp / "data")
        self.asked_for: list[str | None] = []
        self.held: list[threading.Event] = []
        handler = serve_files_from(self.folder, self.asked_for, self.held)
        self.httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
        self.url = f"http://127.0.0.1:{self.httpd.server_port}"
        thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        thread.start()
        # Stopped first, then its socket closed: cleanups run last registered first.
        self.addCleanup(self.httpd.server_close)
        self.addCleanup(self.httpd.shutdown)
        self.make_hermetic()

    def put(self, relative: str, content: bytes) -> dict:
        """A file in the served folder, as an entry of a list."""
        path = self.folder / relative
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(content)
        return an_entry(relative, content)

    def hold_next(self) -> threading.Event:
        """An event that holds the next request answered until it is set."""
        event = threading.Event()
        self.held.append(event)
        return event


def wait_until(condition, seconds: float = 20.0) -> bool:
    """Whether `condition` came true within `seconds`; looked at every now and then."""
    deadline = time.monotonic() + seconds
    while time.monotonic() < deadline:
        if condition():
            return True
        time.sleep(0.01)
    return condition()


def serve_files_from(folder: Path, asked_for: list[str | None] | None = None, held: list[threading.Event] | None = None):
    class Handler(http.server.BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def handle(self) -> None:
            # The one asking may stop in the middle: a download that was paused.
            try:
                super().handle()
            except (BrokenPipeError, ConnectionResetError):
                return

        def do_GET(self) -> None:  # noqa: N802
            # Asked for as a model's file is: /<repo>/resolve/<revision>/<file>.
            asked_path = re.match(r"/[^/]+/[^/]+/resolve/[^/]+/(.+)", self.path.split("?")[0])
            relative = asked_path.group(1) if asked_path else ""
            path = folder / relative
            if asked_for is not None:
                asked_for.append(self.headers.get("Range"))
            if held:
                held.pop(0).wait()
            if not path.is_file():
                self.send_error(404)
                return
            size = path.stat().st_size
            asked = re.match(r"bytes=(\d+)-$", self.headers.get("Range", ""))
            start = int(asked.group(1)) if asked else 0
            if start >= size:
                self.send_response(416)
                self.send_header("Content-Length", "0")
                self.end_headers()
                return
            self.send_response(206 if asked else 200)
            self.send_header("Content-Length", str(size - start))
            if asked:
                self.send_header("Content-Range", f"bytes {start}-{size - 1}/{size}")
            self.end_headers()
            with open(path, "rb") as handle:
                handle.seek(start)
                while True:
                    block = handle.read(64 * 1024)
                    if not block:
                        break
                    self.wfile.write(block)

        def log_message(self, *_: object) -> None:
            pass

    return Handler
