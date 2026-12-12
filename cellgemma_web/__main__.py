"""Start the local server of the web version: ``python -m cellgemma_web``.

It keeps its files (the models it fetched, the rounds, what was sent to them)
in ``~/Library/Application Support/ai.astra.cellgemma-web``, or where
``CELLGEMMA_DATA_DIR`` says. It listens on this computer only, and opens the
page in the browser unless told not to.
"""
from __future__ import annotations

import argparse
import socket
import sys
import threading
import webbrowser
from pathlib import Path

import uvicorn

from . import __version__
from .app import ON_APPLE_SILICON, create_app
from .config import DEFAULT_PORT, Paths, WEB_DIST, default_data_dir
from .serve import Server

DEV_PAGE_PORTS = (5173,)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="cellgemma_web", description="The local server of the web version of ASTRA CellGemma.")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT, help=f"the port to listen on (default {DEFAULT_PORT})")
    parser.add_argument("--data-dir", help="where to keep models, rounds and what was sent (default: the application-support folder)")
    parser.add_argument("--no-open", action="store_true", help="do not open the page in the browser")
    parser.add_argument("--dev", action="store_true", help="the page is served by the development server (npm run dev in web/)")
    args = parser.parse_args(argv)

    if not ON_APPLE_SILICON:
        print("注意：引擎只能在 Apple Silicon 的 Mac 上运行（它用的是 MLX）。页面可以打开，但不能预测。", file=sys.stderr)
        print("Note: the engine runs on Apple Silicon Macs only (it uses MLX). The page opens, but nothing can be predicted.", file=sys.stderr)
    if not WEB_DIST.is_dir() and not args.dev:
        print("页面文件（web/dist）不在这里：页面会说明怎么做。", file=sys.stderr)
        print("The page (web/dist) is missing: the page will say so.", file=sys.stderr)
    if port_is_taken(args.port):
        print(
            f"端口 {args.port} 已经被占用。是本地服务已经在运行吗？否则用 --port 换一个。",
            file=sys.stderr,
        )
        print(f"Port {args.port} is taken. Is the local server running already? Otherwise choose another with --port.", file=sys.stderr)
        return 2

    paths = Paths(Path(args.data_dir).expanduser() if args.data_dir else default_data_dir())
    hosts = {f"127.0.0.1:{args.port}", f"localhost:{args.port}"}
    origins = {f"http://{host}" for host in hosts}
    if args.dev:
        origins |= {f"http://127.0.0.1:{port}" for port in DEV_PAGE_PORTS} | {f"http://localhost:{port}" for port in DEV_PAGE_PORTS}
    app = create_app(paths, addresses=hosts, origins=origins)
    url = f"http://127.0.0.1:{args.port}/"
    print(f"ASTRA CellGemma 网页版 {__version__}")
    print(f"  页面（page）: {url}{'（由开发服务器提供）' if args.dev else ''}")
    print(f"  数据（data）: {paths.data}")
    print("  停止（stop）: Ctrl-C")
    if not args.no_open and not args.dev:
        # Opened once the server is up, from a thread: this one is busy serving.
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    # The pages' streams are ended when the server is stopped: a page left
    # open would otherwise keep it from stopping.
    config = uvicorn.Config(app, host="127.0.0.1", port=args.port, log_level="warning")
    try:
        Server(config, app.state.server.hub).run()
    except KeyboardInterrupt:
        # Ctrl-C: it stopped as it should, without a traceback on the terminal.
        pass
    return 0


def port_is_taken(port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe:
        probe.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        return probe.connect_ex(("127.0.0.1", port)) == 0


if __name__ == "__main__":
    sys.exit(main())
