"""An engine that speaks the engine's lines without a model, for the tests.

Started as the real one is (``--model <dir> --serve``). It says it is ready
with two decoders, answers each request with a result after two lines of
progress, refuses what the real one refuses (more than twenty samples), and
does what the request tells it besides: ``"hang"`` makes it never answer,
``"die"`` makes it exit, and ``"crash": "<text>"`` makes it write the text to
stderr and exit.
"""
from __future__ import annotations

import json
import os
import sys
import time


def emit(message: dict) -> None:
    sys.stdout.write(json.dumps(message) + "\n")
    sys.stdout.flush()


def main() -> int:
    model = sys.argv[sys.argv.index("--model") + 1]
    sys.stderr.write("[engine] fake engine is starting\n")
    sys.stderr.flush()
    time.sleep(0.05)
    emit(
        {
            "type": "ready",
            "pid": os.getpid(),
            "model_load_seconds": 0.05,
            "model": model,
            "assays": [
                {"id": "tahoe", "cell_line": "A549", "n_genes": 40, "n_cells": 2, "has_controls": True, "sample_cells": []},
                {"id": "k562", "cell_line": "K562", "n_genes": 40, "n_cells": 0, "has_controls": False, "sample_cells": []},
            ],
        }
    )
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        request = json.loads(line)
        if request.get("type") == "shutdown":
            return 0
        asked = request.get("id")
        if request.get("die"):
            sys.exit(3)
        if request.get("crash"):
            sys.stderr.write(f"Traceback (most recent call last):\n{request['crash']}\n")
            sys.stderr.flush()
            sys.exit(5)
        if request.get("bad"):
            # Said between the lines of the protocol; the request is answered all the same.
            sys.stdout.write("this is not a line of the protocol\n")
            sys.stdout.flush()
        samples = int(request.get("samples", 1))
        if not 1 <= samples <= 20:
            emit({"type": "error", "id": asked, "message": f"samples 必须在 1 到 20 之间（当前为 {samples}）"})
            continue
        for sample in range(1, samples + 1):
            time.sleep(0.02)
            emit({"type": "progress", "id": asked, "stage": "sampling", "message": f"{sample}/{samples}"})
        emit({"type": "progress", "id": asked, "stage": "done", "message": "result ready"})
        if request.get("hang"):
            time.sleep(120)
            continue
        emit(
            {
                "type": "result",
                "id": asked,
                "data": {
                    "model": "fake",
                    "dataset": request.get("dataset", "tahoe"),
                    "perturbation": request.get("drug", ""),
                    "samples": samples,
                    "n_up": 3,
                    "n_down": 2,
                    "top_up": [],
                    "top_down": [],
                    "scatter": [],
                    "decoder_input": "full_ranking",
                    "full_profile": {"genes": ["A", "B", "C"], "residual": [0.1, 0.0, -0.1]},
                },
            }
        )
    return 0


if __name__ == "__main__":
    sys.exit(main())
