"""What the server says while it works: one stream a page, told from anywhere,
ended when the server stops."""
from __future__ import annotations

import asyncio
import sys
import threading
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from cellgemma_web.events import Hub, sse  # noqa: E402


async def said(hub: Hub, queue: asyncio.Queue, count: int | None = None) -> list[str]:
    """What a page is given on its stream: `count` messages, or all of them
    until the stream ends."""
    messages = []
    async for message in hub.stream(queue):
        messages.append(message)
        if count is not None and len(messages) == count:
            break
    return messages


class HubTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self) -> None:
        self.hub = Hub()
        self.hub.attach()

    async def test_what_is_published_is_said_on_every_listening_page(self) -> None:
        first, second, gone = self.hub.subscribe(), self.hub.subscribe(), self.hub.subscribe()
        self.hub.unsubscribe(gone)
        self.hub.publish("engine-progress", "sampling|1/2")
        self.hub.publish("model-download-progress", '{"state": "done"}')
        # Written as a stream of server-sent events is.
        expected = [sse("engine-progress", "sampling|1/2"), sse("model-download-progress", '{"state": "done"}')]
        self.assertEqual(sse("engine-progress", "sampling|1/2"), "event: engine-progress\ndata: sampling|1/2\n\n")
        for queue in (first, second):
            self.assertEqual(await asyncio.wait_for(said(self.hub, queue, 2), 5), expected)
        # The page that stopped listening is told nothing: it would have the
        # first message at once if it were.
        with self.assertRaises(asyncio.TimeoutError):
            await asyncio.wait_for(said(self.hub, gone, 1), 0.2)

    async def test_what_is_published_from_another_thread_is_said_on_this_one(self) -> None:
        # A download runs in a thread of its own.
        queue = self.hub.subscribe()
        teller = threading.Thread(target=self.hub.publish, args=("engine-progress", "from a thread"))
        teller.start()
        teller.join(timeout=5)
        self.assertEqual(await asyncio.wait_for(said(self.hub, queue, 1), 5), [sse("engine-progress", "from a thread")])

    async def test_a_page_that_falls_behind_misses_lines_and_nobody_waits_for_it(self) -> None:
        hub = Hub(max_queued=2)
        hub.attach()
        queue = hub.subscribe()
        for number in range(5):
            hub.publish("engine-progress", str(number))
        self.assertEqual(await asyncio.wait_for(said(hub, queue, 2), 5), [sse("engine-progress", "0"), sse("engine-progress", "1")])

    async def test_a_line_is_sent_now_and_then_so_the_connection_is_known_to_be_alive(self) -> None:
        hub = Hub(ping_seconds=0.02)
        hub.attach()
        queue = hub.subscribe()
        self.assertEqual(await asyncio.wait_for(said(hub, queue, 1), 5), [": ping\n\n"])
        hub.publish("engine-progress", "at last")
        self.assertEqual(await asyncio.wait_for(said(hub, queue, 1), 5), [sse("engine-progress", "at last")])

    async def test_closing_ends_every_stream_and_nothing_is_said_after(self) -> None:
        first, second = self.hub.subscribe(), self.hub.subscribe()
        self.hub.publish("engine-progress", "said before")
        self.hub.close()
        self.hub.publish("engine-progress", "not said")
        for queue in (first, second):
            self.assertEqual(await asyncio.wait_for(said(self.hub, queue), 5), [sse("engine-progress", "said before")])
        # A page arriving after is let go at once, with nothing.
        self.assertEqual(await asyncio.wait_for(said(self.hub, self.hub.subscribe()), 5), [])

    async def test_a_page_that_is_behind_is_let_go_too(self) -> None:
        hub = Hub(max_queued=2)
        hub.attach()
        queue = hub.subscribe()
        for number in range(3):
            hub.publish("engine-progress", str(number))
        hub.close()
        # It is let go as the others are, with at most what it had room for.
        messages = await asyncio.wait_for(said(hub, queue), 5)
        self.assertLessEqual(len(messages), 2)

    async def test_what_was_published_before_the_server_ran_is_not_said(self) -> None:
        hub = Hub()
        hub.publish("engine-progress", "said to no one")
        hub.attach()
        hub.close()
        self.assertEqual(await asyncio.wait_for(said(hub, hub.subscribe()), 5), [])


if __name__ == "__main__":
    unittest.main()
