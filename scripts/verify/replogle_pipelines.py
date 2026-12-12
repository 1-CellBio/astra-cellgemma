"""Which pipeline comes closer to measured fold changes: the model card's, the
engine's as it is now, or the engine's as it was up to 0.2.1.

Four Replogle knockdowns have observed pseudobulk log fold changes, kept in
validation/replogle_prompts.json. Every pipeline below turns the same outputs
into predicted fold changes, which are then compared with the observed ones:

  reference          the model card: each sample is decoded on its own, with
                     every listed gene, repeats included; residuals averaged
  repeats dropped    the same, each gene taken once, at its first occurrence
  merged, in full    the engine's ranking of the samples together, the decoder
                     given the whole ranking: what `predict` does since 0.2.2
  cut to top 100     that ranking cut to the top 100 up and top 100 down: what
                     `predict` gave the decoder up to 0.2.1

The fold change is the dataset's mean shift plus the residual, as in the
validation of 2 December 2026, so that its numbers are met again here.

Usage, from the repository root, with the engine's Python environment:
    python -I scripts/verify/replogle_pipelines.py

Reads, under validation/, whichever exist: results_replogle_mlx4.json and
results_replogle_bf16.json (512 tokens, 2 samples, from the earlier
validation) and replogle_long.json (8192 tokens, 3 samples, from
replogle_long.py). Writes validation/replogle_pipelines.json.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import numpy as np  # noqa: E402

from verify_common import (  # noqa: E402
    DATA_DIR,
    clean,
    cut_lists,
    engine,
    engine_lists,
    load_engine,
    parse_keep,
    pearson,
    shape_of,
    spearman,
)

SOURCES = [
    ("mlx-4bit, 512 tokens", "results_replogle_mlx4.json"),
    ("PyTorch bf16, 512 tokens", "results_replogle_bf16.json"),
    ("mlx-4bit, 8192 tokens", "replogle_long.json"),
]
PIPELINES = ["reference", "repeats dropped", "merged, in full", "cut to top 100"]
DECEMBER_KEYS = ("spearman_all", "spearman_top500", "pearson_top500")


def load(name):
    path = os.path.join(DATA_DIR, name)
    if not os.path.isfile(path):
        return None
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def residuals(eng, prompt, texts):
    """The four pipelines on the same outputs."""
    dataset = prompt["dataset"]
    gene_set = set(prompt["gene_set"])
    basis = {
        "genes": prompt["gene_order"],
        "control": np.asarray(prompt["control_expr"], dtype=np.float32),
        "baseline": np.asarray(prompt["baseline_expr"], dtype=np.float32),
        "mean_delta": np.asarray(prompt["mean_delta"], dtype=np.float32),
    }
    kept, dropped = [], []
    for text in texts:
        kept.append(eng.decoder_delta(dataset, basis, *parse_keep(text, gene_set))[0])
        dropped.append(eng.decoder_delta(dataset, basis, *engine.parse_output(text, gene_set))[0])
    return {
        "reference": np.mean(kept, axis=0),
        "repeats dropped": np.mean(dropped, axis=0),
        "merged, in full": eng.decoder_delta(dataset, basis, *engine_lists(eng, gene_set, texts))[0],
        "cut to top 100": eng.decoder_delta(dataset, basis, *cut_lists(eng, gene_set, texts, 100))[0],
    }


def against_observed(prompt, residual):
    """As analyze_replogle.py measured it; only the hit lists are read off the
    predicted fold changes here, so that every pipeline is judged the same way."""
    obs = np.asarray(prompt["observed_lfc"], dtype=np.float64)
    ctrl = np.asarray(prompt["control_expr"], dtype=np.float64)
    genes = np.asarray(prompt["gene_order"])
    pred = np.asarray(prompt["mean_delta"], dtype=np.float64) + residual
    mask = ctrl > 0.1
    order = np.argsort(obs[mask])
    observed_up = set(genes[mask][order[-50:]])
    observed_down = set(genes[mask][order[:50]])
    top500 = np.argsort(np.abs(obs[mask]))[-500:]
    listed_up, listed_down = np.where(residual > 0)[0], np.where(residual < 0)[0]
    up100 = set(genes[listed_up[np.argsort(pred[listed_up])[::-1][:100]]])
    down100 = set(genes[listed_down[np.argsort(pred[listed_down])[:100]]])
    return {
        "spearman_all": spearman(pred[mask], obs[mask]),
        "spearman_top500": spearman(pred[mask][top500], obs[mask][top500]),
        "pearson_top500": pearson(pred[mask][top500], obs[mask][top500]),
        "up_hit50": len(up100 & observed_up),
        "down_hit50": len(down100 & observed_down),
        "genes_with_residual": int((residual != 0).sum()),
    }


def main():
    eng = load_engine()
    prompts = {p["id"]: p for p in load("replogle_prompts.json")["prompts"]}
    december = load("replogle_metrics.json")

    rows, met_december = [], None
    for source, name in SOURCES:
        results = load(name)
        if results is None:
            continue
        for item in results["prompts"]:
            prompt = prompts[item["id"]]
            gene_set = set(prompt["gene_set"])
            texts = [s["raw"] for s in item["samples"]]
            shapes = [shape_of(t, gene_set) for t in texts]
            res = residuals(eng, prompt, texts)
            for pipeline in PIPELINES:
                m = against_observed(prompt, res[pipeline])
                rows.append({"source": source, "id": item["id"], "pipeline": pipeline, **m})
                print(
                    f"{source:24s} {item['id']:20s} {pipeline:15s} Spearman all {m['spearman_all']:.3f}, "
                    f"top 500 {m['spearman_top500']:.3f}, Pearson top 500 {m['pearson_top500']:.3f}; "
                    f"top-50 hits up {m['up_hit50']:2d}, down {m['down_hit50']:2d}; "
                    f"genes with a residual {m['genes_with_residual']:5d}",
                    flush=True,
                )
            print(
                f"{'':24s} {'':20s} {len(texts)} samples: "
                + "; ".join(
                    f"{s['entries']} listed, {s['extra']} of them repeats ({100 * s['extra_share']:.0f}%)"
                    for s in shapes
                ),
                flush=True,
            )
            if name == "results_replogle_mlx4.json" and december is not None:
                saved = december[item["id"]]["mlx4"]
                # rows[-1] is the pipeline of 0.2.1 and earlier on this prompt.
                ok = all(abs(rows[-1][k] - saved[k]) < 1e-9 for k in DECEMBER_KEYS)
                met_december = ok if met_december is None else (met_december and ok)

    sources = [s for s, _ in SOURCES if any(r["source"] == s for r in rows)]
    keys = ["spearman_all", "spearman_top500", "pearson_top500", "up_hit50", "down_hit50"]
    means = {
        source: {
            pipeline: {
                k: float(np.mean([r[k] for r in rows if r["source"] == source and r["pipeline"] == pipeline]))
                for k in keys
            }
            for pipeline in PIPELINES
        }
        for source in sources
    }
    print("\nMean over the prompts:")
    for source in sources:
        for pipeline in PIPELINES:
            m = means[source][pipeline]
            print(
                f"  {source:24s} {pipeline:15s} Spearman all {m['spearman_all']:.3f}, "
                f"top 500 {m['spearman_top500']:.3f}, Pearson top 500 {m['pearson_top500']:.3f}; "
                f"top-50 hits up {m['up_hit50']:.1f}, down {m['down_hit50']:.1f}"
            )
    if met_december is not None:
        print(
            "\nthe pipeline of 0.2.1 and earlier on the 512-token outputs meets the numbers of 2 December 2026:",
            met_december,
        )

    out = {
        "purpose": "Pipelines against observed Replogle fold changes (docs/validation.md)",
        "rows": clean(rows),
        "means": clean(means),
        "meets_december_2026_numbers": met_december,
    }
    path = os.path.join(DATA_DIR, "replogle_pipelines.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"\nwrote {path}")


if __name__ == "__main__":
    main()
