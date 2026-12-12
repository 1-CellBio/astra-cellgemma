"""Look for tied expression values where the prompt's gene lists are cut.

`top_genes` ranks the genes of a profile by expression and keeps the first
1,000 above zero. Where two genes have the same value, numpy's argsort decides
which comes first and, at the 1,000th gene, which one is left out. An
implementation that breaks ties another way (cellgemma-workbench takes the
lower gene index first) would then send a different list to the model.

Both lists of the prompt are checked: `Source:` (the control cell) and `Mean
Global prediction:` (the control plus the dataset's mean shift). Every
built-in control cell is checked, and the mean of a dataset's cells, which the
engine uses when asked for the control mean. A baseline made from the user's
own file is not covered.

Usage, from the repository root, with the engine's Python environment:
    python -I scripts/verify/tie_check.py

Writes validation/ties.json.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import numpy as np  # noqa: E402

from verify_common import DATA_DIR, engine, load_engine  # noqa: E402


def cut(values):
    """How the first 1,000 genes of a profile, highest first, are decided."""
    ranked = np.sort(np.asarray(values, dtype=np.float32))[::-1]
    above_zero = int((ranked > 0).sum())
    if above_zero <= 1000:
        return {"genes_above_zero": above_zero, "cut_applies": False}
    kept = ranked[:1000]
    _, counts = np.unique(kept, return_counts=True)
    return {
        "genes_above_zero": above_zero,
        "cut_applies": True,
        "tie_at_cut": bool(kept[-1] == ranked[1000]),
        "gap_at_cut": float(kept[-1] - ranked[1000]),
        "genes_sharing_cut_value": int((ranked == kept[-1]).sum()),
        "of_them_kept": int((kept == kept[-1]).sum()),
        "genes_tied_inside": int(counts[counts > 1].sum()),
        "largest_tie_inside": int(counts.max()),
    }


def main():
    eng = load_engine()
    names = [n for n in engine.DECODER_ORDER if n in eng.controls()]
    datasets = []
    for name in names:
        data = eng.dataset(name)
        mean_delta = data["mean_delta"]
        source_cells, mean_cells = [], []
        for index, cell in enumerate(data["control"].get("cells") or []):
            ctrl = np.asarray(cell["expression"], dtype=np.float32)
            source_cells.append(cut(ctrl))
            mean_cells.append(cut(np.maximum(0.0, ctrl + mean_delta)))
        source_mean = cut(data["control_mean"])
        mean_of_mean = cut(np.maximum(0.0, data["control_mean"] + mean_delta))
        row = {"dataset": name, "cells": len(source_cells)}
        for label, cuts, mean_cut in (("source", source_cells, source_mean), ("mean", mean_cells, mean_of_mean)):
            applies = [c for c in cuts if c["cut_applies"]]
            tied = [i for i, c in enumerate(cuts) if c["cut_applies"] and c["tie_at_cut"]]
            row[label] = {
                "cells_where_cut_applies": len(applies),
                "cells_with_tie_at_cut": len(tied),
                "first_such_cells": tied[:5],
                "smallest_gap_at_cut": min((c["gap_at_cut"] for c in applies), default=None),
                "genes_sharing_cut_value_at_most": max((cuts[i]["genes_sharing_cut_value"] for i in tied), default=0),
                "genes_sharing_cut_value_at_least": min((cuts[i]["genes_sharing_cut_value"] for i in tied), default=0),
                "cells_with_ties_inside": sum(1 for c in applies if c["genes_tied_inside"] > 0),
                "largest_tie_inside": max((c["largest_tie_inside"] for c in applies), default=0),
                "control_mean": mean_cut,
            }
        datasets.append(row)
        print(
            f"{name:10s} cells {row['cells']:3d} | Source: cut in {row['source']['cells_where_cut_applies']:3d}, "
            f"tie at cut {row['source']['cells_with_tie_at_cut']:3d}, smallest gap {row['source']['smallest_gap_at_cut']}, "
            f"ties inside {row['source']['cells_with_ties_inside']:3d} | "
            f"Mean: cut in {row['mean']['cells_where_cut_applies']:3d}, "
            f"tie at cut {row['mean']['cells_with_tie_at_cut']:3d}, smallest gap {row['mean']['smallest_gap_at_cut']}, "
            f"ties inside {row['mean']['cells_with_ties_inside']:3d}",
            flush=True,
        )

    cells = sum(d["cells"] for d in datasets)
    out = {
        "purpose": "Ties at the 1,000-gene cut of the prompt lists (docs/validation.md)",
        "datasets": datasets,
        "total": {
            "datasets": len(datasets),
            "control_cells": cells,
            "source_tie_at_cut": sum(d["source"]["cells_with_tie_at_cut"] for d in datasets),
            "mean_tie_at_cut": sum(d["mean"]["cells_with_tie_at_cut"] for d in datasets),
            "control_means_with_tie_at_cut": sum(
                int(bool(d["source"]["control_mean"].get("tie_at_cut")))
                + int(bool(d["mean"]["control_mean"].get("tie_at_cut")))
                for d in datasets
            ),
        },
    }
    path = os.path.join(DATA_DIR, "ties.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print("total:", json.dumps(out["total"]), f"({path})", flush=True)


if __name__ == "__main__":
    main()
