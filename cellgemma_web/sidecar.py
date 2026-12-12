"""The engine as a process of its own, spoken to over its lines.

``engine/engine.py --serve`` reads one JSON request a line and answers on its
own lines: ``ready`` once it has loaded the model, then for each request
``progress`` any number of times and one ``result`` or ``error``. The model
stays loaded between requests. Each message carries the ``id`` of its request,
so a round's stages can be told apart when more than one is waiting.

The server's own process does not import the engine: the engine needs MLX and
the other packages of its environment, and a process of its own can be stopped
when it is not needed, which gives the memory back.
"""
from __future__ import annotations

import asyncio
import collections
import json
import logging
import os
from typing import Callable

log = logging.getLogger("cellgemma_web.engine")
# The last lines of the engine kept, and the most of them that are said.
HEARD = 40
SAID = 12


class Said(Exception):
    """A refusal or a failure, in both languages: the page reads one of them."""

    def __init__(self, zh: str, en: str | None = None):
        super().__init__(zh)
        self.zh = zh
        self.en = en or zh

    def in_language(self, lang: str) -> str:
        return self.zh if lang == "zh" else self.en


class EngineRefused(Said):
    """The engine said no to a request: an argument it cannot take."""


class EngineFailed(Said):
    """The engine could not be started, or went away."""


Message = dict
OnLine = Callable[[str], None]


class Engine:
    """One engine process on one model folder."""

    def __init__(
        self,
        command: list[str],
        cwd: os.PathLike | None = None,
        on_progress: OnLine | None = None,
        on_gone: Callable[[Said], None] | None = None,
        start_timeout: float = 300.0,
    ):
        self.command = command
        self.cwd = cwd
        self.on_progress = on_progress
        self.on_gone = on_gone
        self.start_timeout = start_timeout
        self.proc: asyncio.subprocess.Process | None = None
        self.ready: asyncio.Future[Message] | None = None
        self.info: Message = {}
        self.waiters: dict[str, asyncio.Future] = {}
        self.gate = asyncio.Lock()
        self._taken = 0
        self._tasks: list[asyncio.Task] = []
        self.busy = False
        # What the engine wrote besides the protocol, for when it goes.
        self._besides: collections.deque[str] = collections.deque(maxlen=HEARD)
        self._became_ready = False

    @property
    def running(self) -> bool:
        return self.proc is not None

    async def start(self) -> Message:
        """Start the process and wait until it says it is ready."""
        if self.running:
            return self.info
        loop = asyncio.get_running_loop()
        self.ready = loop.create_future()
        try:
            proc = await asyncio.create_subprocess_exec(
                *self.command,
                cwd=self.cwd,
                stdin=asyncio.subprocess.PIPE,
                stdout=asyncio.subprocess.PIPE,
                stderr=asyncio.subprocess.PIPE,
                limit=64 * 1024 * 1024,
            )
        except OSError as error:
            self.ready = None
            raise EngineFailed(
                f"引擎没有启动：{error}",
                f"The engine did not start: {error}",
            ) from error
        self.proc = proc
        self._became_ready = False
        # What the engine before wrote is not this one's to answer for.
        self._besides.clear()
        hearing = asyncio.create_task(self._read(proc.stdout, self._on_line))
        noting = asyncio.create_task(self._read(proc.stderr, self._on_stderr))
        self._tasks = [hearing, noting, asyncio.create_task(self._watch(proc, hearing, noting))]
        try:
            return await asyncio.wait_for(asyncio.shield(self.ready), timeout=self.start_timeout)
        except asyncio.TimeoutError as error:
            said = EngineFailed(
                f"引擎在 {self.start_timeout / 60:g} 分钟内没有加载完模型。{self._after(self._last_said())}",
                f"The engine did not load the model within {self.start_timeout / 60:g} minutes.{self._after(self._last_said())}",
            )
            await self.stop()
            raise said from error
        except asyncio.CancelledError:
            await self.stop()
            raise

    async def ask(self, request: dict) -> dict:
        """One request, answered with its result. Requests are taken one at a
        time, in the order they came."""
        async with self.gate:
            await self.start()
            proc = self.proc
            assert proc is not None and proc.stdin is not None
            self._taken += 1
            asked = str(self._taken)
            waiter = asyncio.get_running_loop().create_future()
            self.waiters[asked] = waiter
            self.busy = True
            try:
                proc.stdin.write((json.dumps({"id": asked, **request}) + "\n").encode("utf-8"))
                await proc.stdin.drain()
                return await waiter
            except (BrokenPipeError, OSError) as error:
                raise EngineFailed(
                    "引擎没有接住这一轮的请求。",
                    "The engine did not take the request of this round.",
                ) from error
            finally:
                self.waiters.pop(asked, None)
                self.busy = False

    async def stop(self) -> None:
        """End the process: asked first, made to after ten seconds."""
        proc, self.proc = self.proc, None
        self._fail_waiters(EngineFailed("引擎已经停了。", "The engine was stopped."))
        if self.ready is not None and not self.ready.done():
            self.ready.cancel()
        self.ready = None
        for task in self._tasks:
            task.cancel()
        self._tasks = []
        if proc is None:
            return
        try:
            if proc.stdin is not None:
                proc.stdin.write(b'{"type": "shutdown"}\n')
                await proc.stdin.drain()
                proc.stdin.close()
        except (OSError, BrokenPipeError):
            pass
        try:
            await asyncio.wait_for(proc.wait(), timeout=10)
        except asyncio.TimeoutError:
            proc.kill()
            await proc.wait()

    async def _watch(self, proc: asyncio.subprocess.Process, hearing: asyncio.Task, noting: asyncio.Task) -> None:
        """Wait for the process to end, and say so if that was not asked for."""
        code = await proc.wait()
        if self.proc is not proc:
            return
        # What the engine wrote last is not always read when it has ended.
        await asyncio.wait({hearing, noting}, timeout=1.0)
        if self.proc is not proc:
            return
        self.proc = None
        # It was not asked to end: why is in what it wrote last.
        after = self._after(self._last_said())
        if not self._became_ready:
            said = EngineFailed(f"引擎没有启动起来（代码 {code}）。{after}", f"The engine did not start (code {code}).{after}")
        elif code == 0:
            said = EngineFailed(f"引擎退出了。{after}", f"The engine exited.{after}")
        else:
            said = EngineFailed(f"引擎意外退出（代码 {code}）。{after}", f"The engine exited unexpectedly (code {code}).{after}")
        self._fail_waiters(said)
        if self.ready is not None and not self.ready.done():
            self.ready.set_exception(said)
            self.ready = None
        if self.on_gone:
            self.on_gone(said)

    def _last_said(self) -> str:
        """The last lines the engine wrote besides the protocol."""
        return "\n".join(list(self._besides)[-SAID:])[-800:].strip()

    @staticmethod
    def _after(said: str) -> str:
        """`said`, set off after what was said before it."""
        return f"\n{said}" if said else ""

    def _fail_waiters(self, said: Said) -> None:
        for waiter in self.waiters.values():
            if not waiter.done():
                waiter.set_exception(said)
        self.waiters.clear()

    async def _read(self, stream: asyncio.StreamReader | None, on_line: OnLine) -> None:
        if stream is None:
            return
        while True:
            line = await stream.readline()
            if not line:
                return
            text = line.decode("utf-8", errors="replace").strip()
            if text:
                on_line(text)

    def _on_stderr(self, line: str) -> None:
        self._besides.append(line)
        log.info("engine: %s", line[:300])

    def _on_line(self, line: str) -> None:
        try:
            message = json.loads(line)
        except ValueError:
            self._on_stderr(line)
            return
        if not isinstance(message, dict):
            return
        kind = message.get("type")
        if kind == "ready":
            self.info = message
            self._became_ready = True
            if self.ready is not None and not self.ready.done():
                self.ready.set_result(message)
            return
        if kind == "progress":
            if self.on_progress:
                self.on_progress(f"{message.get('stage', '')}|{message.get('message', '')}")
            return
        waiter = self.waiters.get(str(message.get("id")))
        if kind == "result" and waiter is not None and not waiter.done():
            data = message.get("data")
            waiter.set_result(data if isinstance(data, dict) else {})
        elif kind == "error":
            said = str(message.get("message", ""))
            if waiter is not None and not waiter.done():
                waiter.set_exception(EngineRefused(said))
            else:
                # Said outside any request: for the log.
                self._on_stderr(f"error: {said}")
        else:
            self._on_stderr(line)
