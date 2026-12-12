"""How much the 4-bit model differs from the 16-bit one, in what a user sees.

bf16_outputs.py ran the 16-bit model on the inputs the 4-bit model had run,
giving each sample the seed its 4-bit counterpart had. Sampling draws a random
number at every token, so two models walked on the same random numbers differ
by the model alone.

Both sets are cut here to a token limit (a sample that stopped earlier stays as
it is). A sample's tokens do not depend on the limit it was run with, so this
is what a run at that limit would have given.

What is measured, at that limit:
  * paired:   how many genes the two models list the same before they part;
  * pairs:    for three kinds of pair (two seeds of one model; the two models
              with other seeds; the two models with the same seed) how often
              the first gene is the same, how much of the first 100 genes of a
              sample the two share, and how well the fold changes each decodes
              to agree;
  * merged:   the ranking of the samples of an input together, the two models
              against each other;
  * measured: on the Replogle knockdowns that have measured fold changes,
              agreement with the measurement for each model, with the decoder
              given the whole ranking and with it cut to the top 100.

Usage, from the repository root, with the engine's Python environment:
    python -I scripts/verify/bf16_vs_4bit.py --tokens 512
    python -I scripts/verify/bf16_vs_4bit.py --tokens 2048

Needs bf16_outputs.json, long_outputs.json and replogle_long.json under
validation/. Writes validation/bf16_vs_4bit_<tokens>.json.
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import numpy as np  # noqa: E402

from replogle_pipelines import against_observed  # noqa: E402
from verify_common import (  # noqa: E402
    CASES,
    DATA_DIR,
    MODEL_DIR,
    basis_for,
    clean,
    cut_lists,
    engine,
    engine_lists,
    load_engine,
    shape_of,
    spearman,
)

FOUR_BIT, SIXTEEN_BIT = "4-bit", "16-bit"
MODELS = (FOUR_BIT, SIXTEEN_BIT)
OTHER_SEED = "same model, other seed"
CROSS_MODEL = "other model, other seed"
SAME_SEED = "other model, same seed"
KINDS = (OTHER_SEED, CROSS_MODEL, SAME_SEED)
# What the decoder is given: the engine's lists, or their first 100 a side.
DECODED = {"whole ranking": True, "top 100": False}
MEASURED_KEYS = ("spearman_all", "spearman_top500", "pearson_top500", "up_hit50", "down_hit50")


def load(name):
    with open(os.path.join(DATA_DIR, name), encoding="utf-8") as f:
        return json.load(f)


def jaccard(a, b):
    a, b = set(a), set(b)
    return len(a & b) / len(a | b) if a | b else float("nan")


def first_agreement(a, b):
    """How many leading tokens two outputs share."""
    n = 0
    for x, y in zip(a, b):
        if x != y:
            break
        n += 1
    return n


def tokens_at(sample, limit):
    """The tokens a run with this limit would have given."""
    return sample["token_ids"][: sample["tokens_generated"]][:limit]


def stopped_before(sample, limit):
    """Whether a run with this limit would have ended by the stop token."""
    return bool(sample["ended_by_stop_token"]) and sample["tokens_generated"] <= limit


def mean(values):
    values = [v for v in values if v == v]
    return float(np.mean(values)) if values else float("nan")


def new_tally():
    """What is counted over a set of pairs of samples."""
    return {"first_gene_equal": 0, "first_100_overlap": [], "decoded_lfc_spearman": {label: [] for label in DECODED}}


def summarize(counts):
    """The counts over a set of pairs as shares and means."""
    pairs = len(counts["first_100_overlap"]) // 2
    return {
        "first_gene_equal": counts["first_gene_equal"] / pairs if pairs else float("nan"),
        "first_100_overlap": mean(counts["first_100_overlap"]),
        "decoded_lfc_spearman": {label: mean(values) for label, values in counts["decoded_lfc_spearman"].items()},
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tokens", type=int, default=2048)
    args = ap.parse_args()
    limit = args.tokens

    from mlx_lm.utils import load_tokenizer

    eng = load_engine()
    tokenizer = load_tokenizer(MODEL_DIR)

    four = load("long_outputs.json")["prompts"] + load("replogle_long.json")["prompts"]
    sixteen = load("bf16_outputs.json")["prompts"]
    assert [p["id"] for p in sixteen] == [p["id"] for p in four], "the two runs must cover the same inputs"
    four_by_id = {p["id"]: p for p in four}
    replogle_path = os.path.join(DATA_DIR, "replogle_prompts.json")
    replogle = {p["id"]: p for p in load("replogle_prompts.json")["prompts"]} if os.path.isfile(replogle_path) else {}
    cases_by_id = dict(CASES)
    every_pair = {kind: new_tally() for kind in KINDS}

    rows = []
    for p in sixteen:
        name = p["id"]
        if name in replogle:
            # What replogle_pipelines.py gives the decoder for these prompts.
            prompt = replogle[name]
            dataset, gene_set = prompt["dataset"], set(prompt["gene_set"])
            basis = {
                "genes": prompt["gene_order"],
                "control": np.asarray(prompt["control_expr"], dtype=np.float32),
                "baseline": np.asarray(prompt["baseline_expr"], dtype=np.float32),
                "mean_delta": np.asarray(prompt["mean_delta"], dtype=np.float32),
            }
        else:
            dataset = cases_by_id[name]["dataset"]
            panel, basis = basis_for(eng, dataset)
            gene_set = panel["gene_set"]

        def residual(texts, whole):
            """The residual of samples decoded together, with the whole ranking or with its first 100 a side."""
            lists = engine_lists(eng, gene_set, texts) if whole else cut_lists(eng, gene_set, texts, 100)
            return eng.decoder_delta(dataset, basis, *lists)[0]

        counterparts = four_by_id[name]["samples"]
        assert 0 < len(counterparts) <= len(p["samples"]), f"{name}: has the 16-bit run finished?"
        ids = {model: [] for model in MODELS}
        texts = {model: [] for model in MODELS}
        shapes = {model: [] for model in MODELS}
        stopped = {model: 0 for model in MODELS}
        speed = {model: [] for model in MODELS}
        paired = []
        for j, (q, b) in enumerate(zip(counterparts, p["samples"])):
            assert q["seed"] == b["seed"], "samples must be paired by seed"
            for model, sample in zip(MODELS, (q, b)):
                ids[model].append(tokens_at(sample, limit))
                # Whatever the engine kept of this sample must begin with what
                # the tokens give, or the tokens stored are not the text.
                text = tokenizer.decode(ids[model][-1])
                assert sample["raw"].startswith(text.rstrip("+- ")), name
                texts[model].append(text)
                shapes[model].append(shape_of(text, gene_set))
                stopped[model] += int(stopped_before(sample, limit))
                speed[model].append(sample["tokens_generated"] / sample["seconds"])
            paired.append(
                {
                    "sample": j,
                    "genes_listed_the_same": first_agreement(ids[FOUR_BIT][-1], ids[SIXTEEN_BIT][-1]) // 2,
                    "first_gene_equal": ids[FOUR_BIT][-1][:2] == ids[SIXTEEN_BIT][-1][:2],
                }
            )

        listed = {model: [engine.parse_output(text, gene_set) for text in texts[model]] for model in MODELS}
        n = len(texts[FOUR_BIT])
        own_pair = {kind: new_tally() for kind in KINDS}

        def pair(kind, a_model, a, b_model, b_):
            up_a, down_a = listed[a_model][a]
            up_b, down_b = listed[b_model][b_]
            for counts in (own_pair[kind], every_pair[kind]):
                counts["first_gene_equal"] += int(ids[a_model][a][:2] == ids[b_model][b_][:2])
                counts["first_100_overlap"] += [jaccard(up_a[:100], up_b[:100]), jaccard(down_a[:100], down_b[:100])]
                for label, whole in DECODED.items():
                    counts["decoded_lfc_spearman"][label].append(
                        spearman(residual([texts[a_model][a]], whole), residual([texts[b_model][b_]], whole))
                    )

        for a in range(n):
            for b_ in range(a + 1, n):
                for model in MODELS:
                    pair(OTHER_SEED, model, a, model, b_)
        for a in range(n):
            for b_ in range(n):
                pair(SAME_SEED if a == b_ else CROSS_MODEL, FOUR_BIT, a, SIXTEEN_BIT, b_)

        merged = {model: engine_lists(eng, gene_set, texts[model]) for model in MODELS}
        row = {
            "id": name,
            "samples": n,
            "paired": paired,
            "genes_listed_the_same": [x["genes_listed_the_same"] for x in paired],
            "pairs": {kind: summarize(own_pair[kind]) for kind in KINDS},
            "merged_first_100_overlap": {
                side: jaccard(merged[FOUR_BIT][i][:100], merged[SIXTEEN_BIT][i][:100]) for i, side in enumerate(("up", "down"))
            },
            "merged_first_ten": {model: {"up": up[:10], "down": down[:10]} for model, (up, down) in merged.items()},
            "listed": {model: {key: mean([s[key] for s in shapes[model]]) for key in ("entries", "extra_share")} for model in MODELS},
            "ended_before_the_limit": stopped,
            "tokens_per_second": {model: mean(v) for model, v in speed.items()},
        }
        if name in replogle:
            row["measured"] = {
                model: {label: against_observed(prompt, residual(texts[model], whole)) for label, whole in DECODED.items()}
                for model in MODELS
            }
        rows.append(row)

    def mean_over(key, *path):
        values = []
        for row in rows:
            value = row[key]
            for step in path:
                value = value[step]
            values.append(value)
        return mean(values)

    samples = sum(r["samples"] for r in rows)
    pairs_of = {kind: len(every_pair[kind]["first_100_overlap"]) // 2 for kind in KINDS}
    all_paired = [x for r in rows for x in r["paired"]]
    overall = {kind: summarize(every_pair[kind]) for kind in KINDS}
    print(f"At a limit of {limit} tokens: {len(rows)} inputs, {samples} samples per model.")
    print(
        f"  Paired by seed: the two models list the same genes for the first {mean([x['genes_listed_the_same'] for x in all_paired]):.1f} on average "
        f"(least {min(x['genes_listed_the_same'] for x in all_paired)}, most {max(x['genes_listed_the_same'] for x in all_paired)}); "
        f"the same first gene in {sum(x['first_gene_equal'] for x in all_paired)} of {samples}."
    )
    for kind in KINDS:
        print(
            f"  {kind:26s}: same first gene in {100 * overall[kind]['first_gene_equal']:.0f}% of {pairs_of[kind]} pairs; "
            f"the first 100 genes of a sample overlap {overall[kind]['first_100_overlap']:.3f}; "
            f"the fold changes they decode to correlate {overall[kind]['decoded_lfc_spearman']['whole ranking']:.3f} "
            f"(top 100: {overall[kind]['decoded_lfc_spearman']['top 100']:.3f})"
        )
    print(
        "  Ranking of the samples of an input together, first 100 genes, overlap between the models: "
        f"up {mean_over('merged_first_100_overlap', 'up'):.3f}, down {mean_over('merged_first_100_overlap', 'down'):.3f}"
    )
    for model in MODELS:
        print(
            f"  {model:6s}: a sample lists {mean_over('listed', model, 'entries'):.0f} genes, "
            f"{100 * mean_over('listed', model, 'extra_share'):.0f}% of them repeats; "
            f"{sum(r['ended_before_the_limit'][model] for r in rows)} of {samples} samples stop by themselves; "
            f"{mean_over('tokens_per_second', model):.1f} tokens a second"
        )
    measured = [r for r in rows if "measured" in r]
    if measured:
        print(f"  Agreement with measured fold changes ({len(measured)} Replogle knockdowns):")
        for model in MODELS:
            for label in DECODED:
                values = {key: mean([r["measured"][model][label][key] for r in measured]) for key in MEASURED_KEYS}
                print(
                    f"    {model:6s}, decoder given the {label:13s}: Spearman all {values['spearman_all']:.3f}, "
                    f"top 500 {values['spearman_top500']:.3f}, Pearson top 500 {values['pearson_top500']:.3f}; "
                    f"hits up {values['up_hit50']:.1f}, down {values['down_hit50']:.1f}"
                )
        print("  Per knockdown, Spearman over the 500 genes with the largest measured change (whole ranking / top 100):")
        for r in measured:
            print(
                f"    {r['id']:20s} "
                + "; ".join(
                    f"{model} {r['measured'][model]['whole ranking']['spearman_top500']:.3f} / "
                    f"{r['measured'][model]['top 100']['spearman_top500']:.3f}"
                    for model in MODELS
                )
            )
    print("\nPer input:")
    for row in rows:
        print(
            f"  {row['id']:20s} genes listed the same, per sample: {row['genes_listed_the_same']}; "
            f"merged first 100 overlap up {row['merged_first_100_overlap']['up']:.2f}, down {row['merged_first_100_overlap']['down']:.2f}"
        )
        for model in MODELS:
            ten = row["merged_first_ten"][model]
            print(f"      {model:6s} up: {' '.join(ten['up'])}")
            print(f"      {'':6s} down: {' '.join(ten['down'])}")

    summary = {
        "inputs": len(rows),
        "samples": samples,
        "genes_listed_the_same": mean([x["genes_listed_the_same"] for x in all_paired]),
        "first_gene_equal_paired": sum(x["first_gene_equal"] for x in all_paired),
        "pairs_of_a_kind": pairs_of,
        "pairs": overall,
        "merged_first_100_overlap": {side: mean_over("merged_first_100_overlap", side) for side in ("up", "down")},
        "extra_share": {model: mean_over("listed", model, "extra_share") for model in MODELS},
        "ended_before_the_limit": {model: sum(r["ended_before_the_limit"][model] for r in rows) for model in MODELS},
        "tokens_per_second": {model: mean_over("tokens_per_second", model) for model in MODELS},
        "measured": {
            model: {label: {key: mean([r["measured"][model][label][key] for r in measured]) for key in MEASURED_KEYS} for label in DECODED}
            for model in MODELS
        }
        if measured
        else None,
    }
    out = {
        "purpose": "The 4-bit model against the 16-bit one, paired by seed (docs/validation.md)",
        "tokens": limit,
        "summary": summary,
        "inputs": rows,
    }
    path = os.path.join(DATA_DIR, f"bf16_vs_4bit_{limit}.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(clean(out), f, ensure_ascii=False, indent=2)
    print(f"\nwrote {path}")


if __name__ == "__main__":
    main()
