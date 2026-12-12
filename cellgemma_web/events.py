"""What the server says while it works, to every page that listens.

The page opens one stream (``GET /api/events``, server-sent events) and is
told on it what happens: the stages of a round, the progress of a model
download. A page that falls behind misses lines; nothing waits for it, and
what a call was asked for comes back in the answer to that call.

When the server stops, the streams are ended from here: a page that is still
open would otherwise have the server wait for it.
"""
from __future__ import annotations

import asyncio
import threading
from typing import AsyncIterator


def sse(event: str, data: str) -> str:
    """One message of a stream of server-sent events."""
    lines = "".join(f"data: {line}\n" for line in data.splitlines() or [""])
    return f"event: {event}\n{lines}\n"


class Hub:
    """Keeps a queue per listening page and puts each message on all of them."""

    def __init__(self, max_queued: int = 200, ping_seconds: float = 15.0):
        self._queues: set[asyncio.Queue] = set()
        self._max_queued = max_queued
        self._ping_seconds = ping_seconds
        self._loop: asyncio.AbstractEventLoop | None = None
        self._thread: int | None = None
        self._closed = False

    def attach(self) -> None:
        """Called once the server runs, from its event loop: a message put from
        another thread (a download, the engine's reader) is handed over there."""
        self._loop = asyncio.get_running_loop()
        self._thread = threading.get_ident()

    def subscribe(self) -> asyncio.Queue:
        queue: asyncio.Queue = asyncio.Queue(maxsize=self._max_queued)
        self._queues.add(queue)
        if self._closed:
            queue.put_nowait(None)
        return queue

    def unsubscribe(self, queue: asyncio.Queue) -> None:
        self._queues.discard(queue)

    def close(self) -> None:
        """The server is stopping: every stream ends with what it already has."""
        self._closed = True
        for queue in list(self._queues):
            while True:
                try:
                    queue.put_nowait(None)
                    break
                except asyncio.QueueFull:
                    # This page is behind: what it did not read yet is not kept for it.
                    queue.get_nowait()

    def publish(self, event: str, data: str) -> None:
        """From any thread."""
        loop = self._loop
        if loop is None or self._closed:
            return
        if threading.get_ident() == self._thread:
            self._put(event, data)
        else:
            loop.call_soon_threadsafe(self._put, event, data)

    def _put(self, event: str, data: str) -> None:
        message = sse(event, data)
        for queue in list(self._queues):
            try:
                queue.put_nowait(message)
            except asyncio.QueueFull:
                # This page is behind; it goes on with what arrives next.
                pass

    async def stream(self, queue: asyncio.Queue) -> AsyncIterator[str]:
        """What one page is given: its messages, and a line now and then so
        that the connection is known to be alive on both sides."""
        while True:
            try:
                message = await asyncio.wait_for(queue.get(), timeout=self._ping_seconds)
            except asyncio.TimeoutError:
                yield ": ping\n\n"
                continue
            if message is None:
                return
            yield message
