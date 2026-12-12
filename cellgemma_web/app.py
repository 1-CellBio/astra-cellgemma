"""The HTTP face of the server: what the page asks for.

The page (``web/``) is served from here and talks only to ``/api/…``: it asks
for the engine's state and its decoders, for rounds (each answered with its
result when the round has ended, the stages coming over ``/api/events`` on the
way), for the files of rounds kept, and for models to be fetched, checked and
chosen, in the shapes the page's types say.

The server listens on this computer only. A page from elsewhere is not
answered: a request says where its page is, and that has to be the server's
own address.
"""
from __future__ import annotations

import asyncio
import json
import logging
import os
import platform
import re
import sys
import time
from contextlib import asynccontextmanager
from pathlib import Path
from urllib.parse import unquote

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse, Response, StreamingResponse
from fastapi.staticfiles import StaticFiles

from . import __version__
from .config import ENGINE_SCRIPT, MANIFESTS_DIR, MAX_UPLOAD_BYTES, WEB_DIST, Paths
from .events import Hub
from .models import ModelManager, looks_like_model
from .rounds import NotAFileOfThisStore, RoundStore
from .sidecar import Engine, EngineFailed, EngineRefused, Said

log = logging.getLogger("cellgemma_web")

# What the page looks for to know that this server serves it.
PAGE_MARK = '<meta name="cellgemma-local-server" content="1" />'

# What this release can do. The page has the same list (`web/src/lib/features.ts`).
FEATURES = {
    "rounds": True,
    "decoders": True,
    "models": True,
    "pathwayEnrichment": False,
    "comparison": False,
    "dataPreparation": False,
}

# What a request of a round may say, in the engine's names.
ROUND_KEYS = frozenset(
    {
        "dataset",
        "samples",
        "max_tokens",
        "temperature",
        "cell_index",
        "use_control_mean",
        "perturbation_type",
        "target_gene",
        "custom_perturbation",
        "drug",
        "smiles",
        "concentration",
        "input_file",
    }
)
# The engine gives up on this computer before it is tried.
ON_APPLE_SILICON = sys.platform == "darwin" and platform.machine() == "arm64"


def default_engine_command(model_dir: str) -> list[str]:
    """The engine as this server's Python runs it: both are installed in one
    environment (``requirements.txt``)."""
    return [sys.executable, str(ENGINE_SCRIPT), "--model", model_dir, "--serve"]


class Server:
    """Everything a request touches: the engine, the rounds, the models."""

    def __init__(
        self,
        paths: Paths,
        engine_command=default_engine_command,
        idle_seconds: float = 900.0,
        start_timeout: float = 300.0,
        manifests_dir: Path | None = None,
    ):
        self.paths = paths
        self.hub = Hub()
        self.rounds = RoundStore(paths.results)
        self.models = ModelManager(paths, self.hub, manifests_dir or MANIFESTS_DIR)
        self.engine_command = engine_command
        self.idle_seconds = idle_seconds
        self.start_timeout = start_timeout
        self.engine: Engine | None = None
        # The folder the engine process was started on.
        self.engine_on: str | None = None
        self.in_flight = 0
        self._idle_timer: asyncio.TimerHandle | None = None

    # ---- state ------------------------------------------------------------------------------

    def model(self) -> tuple[str | None, str]:
        return self.models.chosen()

    def info(self) -> dict:
        folder, _ = self.model()
        return {
            "engine": "CellGemma 引擎（Python）" if folder else "",
            "engine_ok": ON_APPLE_SILICON and ENGINE_SCRIPT.is_file(),
            "engine_running": bool(self.engine and self.engine.running),
            "model": folder or "",
            "model_ok": folder is not None,
            "gpu_busy": bool(self.engine and self.engine.busy),
            "queue_depth": max(0, self.in_flight - 1),
        }

    def status(self) -> dict:
        folder, found = self.model()
        return {
            "app": "cellgemma-web",
            "version": __version__,
            "features": dict(FEATURES),
            "engine": self.info(),
            "model_found": found,
            "data_dir": str(self.paths.data),
        }

    # ---- the engine -------------------------------------------------------------------------

    async def ensure_engine(self, folder: str) -> Engine:
        """The engine on `folder`, started if it is not running on it."""
        if not ON_APPLE_SILICON:
            raise EngineFailed(
                "引擎只能在 Apple Silicon 的 Mac 上运行（它用的是 MLX）。",
                "The engine runs on Apple Silicon Macs only (it uses MLX).",
            )
        current = self.engine
        if current is not None and self.engine_on == folder and current.running:
            self._arm_idle()
            return current
        if current is not None:
            await current.stop()
        engine = Engine(
            self.engine_command(folder),
            on_progress=lambda line: self.hub.publish("engine-progress", line),
            start_timeout=self.start_timeout,
        )
        self.engine, self.engine_on = engine, folder
        await engine.start()
        self._arm_idle()
        return engine

    def _arm_idle(self) -> None:
        """The engine is stopped after this long without a request: it holds
        the memory the model needs the whole time it runs."""
        if self._idle_timer is not None:
            self._idle_timer.cancel()
        loop = asyncio.get_running_loop()
        self._idle_timer = loop.call_later(self.idle_seconds, lambda: loop.create_task(self.stop_engine()))

    async def stop_engine(self) -> None:
        engine, self.engine, self.engine_on = self.engine, None, None
        if engine is not None:
            await engine.stop()

    async def warmup(self) -> dict:
        folder, _ = self.model()
        if not folder:
            raise Said(
                "还没有模型。先下载模型，或者填一个已有的模型文件夹的路径。",
                "There is no model yet. Fetch one, or give the path of a model folder.",
            )
        await self.ensure_engine(folder)
        return self.info()

    async def decoders(self) -> list[dict]:
        folder, _ = self.model()
        if not folder:
            raise Said(
                "还没有模型，列不出 decoder。先下载模型。",
                "There is no model yet, so no decoder can be listed. Fetch one first.",
            )
        engine = await self.ensure_engine(folder)
        # The engine names its decoders when it says it is ready.
        listed = engine.info.get("assays")
        if not isinstance(listed, list):
            raise EngineFailed("引擎没有列出 decoder。", "The engine did not list its decoders.")
        return listed

    async def round(self, request: dict) -> dict:
        """One round: answered with its result when it has ended, and kept."""
        folder, _ = self.model()
        if not folder:
            raise Said(
                "还没有模型，不能预测。先下载模型，或者填一个已有的模型文件夹的路径。",
                "There is no model yet, so nothing can be predicted. Fetch one, or give the path of a model folder.",
            )
        self.in_flight += 1
        try:
            engine = await self.ensure_engine(folder)
            result = await engine.ask(request)
        finally:
            self.in_flight -= 1
        if not isinstance(result, dict) or not isinstance(result.get("dataset"), str):
            raise EngineFailed("引擎没有给出这一轮的结果。", "The engine gave no result for this round.")
        self.rounds.save(result)
        main = dict(result)
        main.pop("full_profile", None)
        return main

    def check_round_request(self, body: object) -> dict:
        """Only what a round takes, as the page sends it; an expression table
        only from what the page sent before."""
        if not isinstance(body, dict):
            raise Said("请求要是一个 JSON 对象。", "The request has to be a JSON object.")
        unknown = sorted(set(body) - ROUND_KEYS)
        if unknown:
            raise Said(f"这一轮的请求里有不认识的参数：{', '.join(unknown)}", f"Unknown parameters: {', '.join(unknown)}")
        request = dict(body)
        told = request.get("input_file")
        if told:
            if not isinstance(told, str):
                raise Said("input_file 要是一个路径。", "input_file has to be a path.")
            try:
                # A file the server kept, not the folder they are kept in.
                inside = Path(told).is_file() and Path(told).resolve().is_relative_to(self.paths.uploads.resolve())
            except (OSError, ValueError):
                inside = False
            if not inside:
                raise Said(
                    "表达表要先上传，再用服务器给出的路径。",
                    "An expression table has to be sent first; the round takes the path the server gave for it.",
                )
        return request


def language(request: Request) -> str:
    told = request.headers.get("x-cellgemma-lang", "")
    if told not in ("zh", "en"):
        told = request.headers.get("accept-language", "zh")[:2].lower()
    return told if told in ("zh", "en") else "zh"


def error(request: Request, said: Said, status: int) -> JSONResponse:
    headers = {"Cache-Control": "no-store"}
    return JSONResponse({"error": said.in_language(language(request))}, status_code=status, headers=headers)


def create_app(
    paths: Paths,
    *,
    engine_command=default_engine_command,
    addresses: set[str] | None = None,
    origins: set[str] | None = None,
    idle_seconds: float = 900.0,
    start_timeout: float = 300.0,
    manifests_dir: Path | None = None,
) -> FastAPI:
    """`addresses`: the ``Host`` values answered (the server's own); `origins`:
    the addresses the page may be opened from. Left out, nothing is checked:
    for the tests."""
    server = Server(
        paths,
        engine_command=engine_command,
        idle_seconds=idle_seconds,
        start_timeout=start_timeout,
        manifests_dir=manifests_dir,
    )

    @asynccontextmanager
    async def life(_: FastAPI):
        server.hub.attach()
        yield
        # The pages' streams are ended first: held open, they would have the
        # server wait for them instead of stopping.
        server.hub.close()
        await server.stop_engine()

    app = FastAPI(title="CellGemma web", version=__version__, lifespan=life, docs_url=None, redoc_url=None, openapi_url=None)

    @app.middleware("http")
    async def only_from_this_server(request: Request, call_next):
        if addresses is not None and request.headers.get("host", "") not in addresses:
            return error(request, Said("只回答本机页面。", "Only pages on this computer are answered."), 403)
        origin = request.headers.get("origin")
        if origins is not None and origin is not None and origin not in origins:
            return error(request, Said("只回答本机页面。", "Only pages on this computer are answered."), 403)
        if request.method == "POST" and request.url.path != "/api/uploads":
            kind = request.headers.get("content-type", "").split(";")[0].strip()
            if kind != "application/json":
                return error(request, Said("请求要以 JSON 发送。", "A request has to be sent as JSON."), 415)
        return await call_next(request)

    @app.exception_handler(Said)
    async def said(request: Request, reason: Said) -> JSONResponse:
        status = 503 if isinstance(reason, EngineFailed) else 400
        return error(request, reason, status)

    @app.exception_handler(NotAFileOfThisStore)
    async def not_a_file(request: Request, reason: NotAFileOfThisStore) -> JSONResponse:
        return error(request, Said("没有这份结果文件。", "There is no such result file."), 404)

    # ---- the page ---------------------------------------------------------------------------

    @app.get("/", response_class=Response)
    async def page() -> Response:
        index = WEB_DIST / "index.html"
        if not index.is_file():
            return Response(NO_PAGE, media_type="text/html; charset=utf-8")
        html = index.read_text(encoding="utf-8").replace("</head>", f"  {PAGE_MARK}\n  </head>", 1)
        return Response(html, media_type="text/html; charset=utf-8", headers={"Cache-Control": "no-cache"})

    # ---- state ------------------------------------------------------------------------------

    @app.get("/api/status")
    async def status() -> dict:
        return server.status()

    @app.get("/api/engine")
    async def engine_info() -> dict:
        return server.info()

    @app.post("/api/engine/warmup")
    async def warmup() -> dict:
        return await server.warmup()

    @app.get("/api/decoders")
    async def decoders() -> list[dict]:
        return await server.decoders()

    @app.get("/api/events")
    async def events() -> StreamingResponse:
        queue = server.hub.subscribe()

        async def messages():
            try:
                async for message in server.hub.stream(queue):
                    yield message
            finally:
                server.hub.unsubscribe(queue)

        return StreamingResponse(
            messages(),
            media_type="text/event-stream",
            headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
        )

    # ---- rounds -----------------------------------------------------------------------------

    @app.post("/api/rounds")
    async def round(request: Request) -> dict:
        body = await read_json(request)
        return await server.round(server.check_round_request(body))

    @app.get("/api/rounds/latest")
    async def latest() -> dict:
        return server.rounds.latest()

    @app.get("/api/rounds/result")
    async def result(path: str = "") -> dict:
        return server.rounds.read_result(path)

    @app.get("/api/rounds/profile")
    async def profile(path: str = "") -> dict:
        return server.rounds.read_profile(path)

    # ---- the model --------------------------------------------------------------------------

    @app.get("/api/models/catalog")
    async def catalog() -> dict:
        return server.models.catalog()

    @app.get("/api/models/status")
    async def download_status() -> dict:
        return dict(server.models.status)

    @app.post("/api/models/download")
    async def download(request: Request) -> dict:
        body = await read_json(request, keys=("variant", "endpoint"))
        variant, endpoint = body.get("variant"), body.get("endpoint")
        if not isinstance(variant, str) or not variant:
            raise Said("要说哪一个模型。", "Say which model.")
        if endpoint is not None and not isinstance(endpoint, str):
            raise Said("来源地址要是一段文字。", "The source address has to be text.")
        return server.models.start(variant, endpoint)

    @app.post("/api/models/pause")
    async def pause() -> bool:
        return server.models.pause()

    @app.post("/api/models/forget")
    async def forget() -> dict:
        await asyncio.to_thread(server.models.forget)
        return dict(server.models.status)

    @app.post("/api/models/verify")
    async def verify(request: Request) -> dict:
        body = await read_json(request, keys=("path",))
        told = body.get("path")
        if not isinstance(told, str) or not told.strip():
            raise Said("请填模型文件夹的路径。", "Give the path of the model folder.")
        return await asyncio.to_thread(server.models.verify, told.strip())

    @app.post("/api/models/use")
    async def use(request: Request) -> dict:
        body = await read_json(request, keys=("path",))
        told = body.get("path")
        if not isinstance(told, str) or not told.strip():
            raise Said("请填模型文件夹的路径。", "Give the path of the model folder.")
        folder = await asyncio.to_thread(server.models.use, told.strip())
        # The engine loads the model when it is asked for something next; what
        # was on screen belonged to the model before.
        return {"model": folder, "info": server.info()}

    # ---- what the page sends ----------------------------------------------------------------

    @app.post("/api/uploads")
    async def upload(request: Request) -> dict:
        """An expression table (CSV or TSV), sent as it is. It is kept under the
        data directory, and that path is what a round is given."""
        # The name is the file's own (only its name, never a path in it); what
        # it is called on the disk is that, in letters every system takes.
        told = Path(unquote(request.headers.get("x-file-name", "expression.csv"))).name[-80:] or "expression.csv"
        kept = re.sub(r"[^A-Za-z0-9._-]+", "_", told).strip("._")[-60:] or "expression"
        target = server.paths.uploads / f"{int(time.time() * 1000):x}_{kept}"
        size = 0
        try:
            with open(target, "wb") as handle:
                async for chunk in request.stream():
                    size += len(chunk)
                    if size > MAX_UPLOAD_BYTES:
                        raise Said(
                            f"表达表太大了（上限 {MAX_UPLOAD_BYTES // (1024 * 1024)} MB）。",
                            f"The expression table is too large (at most {MAX_UPLOAD_BYTES // (1024 * 1024)} MB).",
                        )
                    handle.write(chunk)
        except BaseException:
            target.unlink(missing_ok=True)
            raise
        if size == 0:
            target.unlink(missing_ok=True)
            raise Said("这个文件是空的。", "The file is empty.")
        return {"path": str(target), "name": told, "size": size}

    @app.post("/api/log")
    async def noted(request: Request) -> dict:
        body = await read_json(request, keys=("message",))
        message = body.get("message")
        if isinstance(message, str):
            log.info("page: %s", message[:500])
        return {}

    # ---- the page's files -------------------------------------------------------------------

    if WEB_DIST.is_dir():
        app.mount("/", StaticFiles(directory=str(WEB_DIST)), name="page")

    app.state.server = server
    return app


async def read_json(request: Request, keys: tuple[str, ...] = ()) -> dict:
    try:
        body = await request.json()
    except ValueError:
        raise Said("请求不是合法的 JSON。", "The request is not valid JSON.") from None
    if not isinstance(body, dict):
        raise Said("请求要是一个 JSON 对象。", "The request has to be a JSON object.")
    unknown = sorted(set(body) - set(keys)) if keys else []
    if unknown:
        raise Said(f"有不认识的参数：{', '.join(unknown)}", f"Unknown parameters: {', '.join(unknown)}")
    return body


NO_PAGE = """<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>ASTRA CellGemma</title>
<style>body{font:16px/1.6 -apple-system,system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1.5rem;color:#222}</style></head>
<body>
<h1>页面文件不在这里</h1>
<p>本地服务在运行，但 <code>web/dist</code> 里没有页面。把仓库完整地重新下载一次，再启动服务。</p>
<hr>
<h1>The page is missing</h1>
<p>The local server is running, but there is no page under <code>web/dist</code>. Fetch the repository again, whole, and start the server once more.</p>
</body></html>
"""
