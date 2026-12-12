"""Where everything is: the engine, the page, and what the server keeps."""
from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

PACKAGE_DIR = Path(__file__).resolve().parent
REPO_ROOT = PACKAGE_DIR.parent
ENGINE_SCRIPT = REPO_ROOT / "engine" / "engine.py"
WEB_DIST = REPO_ROOT / "web" / "dist"
MANIFESTS_DIR = REPO_ROOT / "model-manifests"

APP_ID = "ai.astra.cellgemma-web"
DEFAULT_ENDPOINT = "https://huggingface.co"
DEFAULT_PORT = 8765
# Saved rounds beyond this many are gone, the oldest first.
DEFAULT_RESULTS_KEEP = 100
# Room left free on the disk beyond what a download needs.
SPACE_MARGIN = 512 * 1024 * 1024
# The largest expression table the page can send.
MAX_UPLOAD_BYTES = 256 * 1024 * 1024
# The model the page is offered first: it is the one tried with, and a third
# of the size of the other.
PREFERRED_VARIANT = "4bit"


def default_data_dir() -> Path:
    told = os.environ.get("CELLGEMMA_DATA_DIR")
    if told:
        return Path(told).expanduser()
    return Path.home() / "Library" / "Application Support" / APP_ID


@dataclass(frozen=True)
class Paths:
    """The data directory and what is kept in it. Each is made on first use."""

    data: Path

    @property
    def results(self) -> Path:
        return self._made("rounds")

    @property
    def models(self) -> Path:
        return self._made("models")

    @property
    def uploads(self) -> Path:
        return self._made("uploads")

    @property
    def choice(self) -> Path:
        self.data.mkdir(parents=True, exist_ok=True)
        return self.data / "config.json"

    def _made(self, name: str) -> Path:
        folder = self.data / name
        folder.mkdir(parents=True, exist_ok=True)
        return folder
