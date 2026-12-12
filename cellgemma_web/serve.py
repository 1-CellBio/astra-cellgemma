"""Running the server, and stopping it."""
from __future__ import annotations

import socket

import uvicorn

from .events import Hub


class Server(uvicorn.Server):
    """uvicorn's server, with what a page holds open let go of first when it
    stops.

    A page keeps a stream of events open to the server the whole time it is
    open. uvicorn waits for connections to end before it asks the application
    to stop, so the streams cannot be ended from there: the server would wait
    for every page to be closed first. They are ended here.
    """

    def __init__(self, config: uvicorn.Config, hub: Hub):
        super().__init__(config)
        self.hub = hub

    async def shutdown(self, sockets: list[socket.socket] | None = None) -> None:
        self.hub.close()
        await super().shutdown(sockets)
