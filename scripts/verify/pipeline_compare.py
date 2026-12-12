"""Count the genes that repeat in full-length outputs, and measure what each
step between the model card's pipeline and the engine's does to the numbers.

The engine and the model card read a sample differently in two places:

  * repeats: the card keeps a gene every time it is listed, so it takes part
    several times, with the rank of each occurrence; the engine keeps the first;
  * length: the card gives the decoder every listed gene. Up to 0.2.1 the
    engine first merged the samples into one ranking and kept the top 100 up
    and top 100 down; since 0.2.2 it gives the decoder the whole ranking.

For each output all of them are computed, so that the difference can be
attributed: the same lists with and without repeats, and the lists without
repeats in full and cut to 100. Everything goes through the engine's own
`parse_output`, `aggregate_scores`, `consensus_lists` and `decoder_delta`.

Needs long_outputs.json from long_outputs.py.

Usage, from the repository root, with the engine's Python environment:
    python -I scripts/verify/pipeline_compare.py

Writes validation/pipeline_metrics.json.
"""
import json
import os
import sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import numpy as np  # noqa: E402

from verify_common import (  # noqa: E402
    DATA_DIR,
    basis_for,
    clean,
    cut_lists,
    engine,
    load_engine,
    parse_keep,
    shape_of,
    spearman,
)


def read_outputs():
    with open(os.path.join(DATA_DIR, "long_outputs.json"), encoding="utf-8") as f:
        return json.load(f)


# Where a gene sits in its list: first, last place; the last runs to the end.
PLACES = ((1, 10), (11, 100), (101, 500), (501, None))


def place_label(place):
    for first, last in PLACES:
        if place >= first and (last is None or place <= last):
            return f"{first}-{last}" if last is not None else f"{first}-"
    raise ValueError(place)


def compare(lfc_a, lfc_b, res_a, res_b, label_a, label_b):
    """What changes from pipeline A to pipeline B, over the whole gene panel."""
    listed = (res_a != 0) | (res_b != 0)
    both = (res_a != 0) & (res_b != 0)
    diff = lfc_a - lfc_b
    order_a, order_b = np.argsort(lfc_a), np.argsort(lfc_b)
    top_a = {"up": set(order_a[::-1][:100]), "down": set(order_a[:100])}
    top_b = {"up": set(order_b[::-1][:100]), "down": set(order_b[:100])}
    rank_a = np.empty(len(lfc_a), dtype=np.int64)
    rank_b = np.empty(len(lfc_b), dtype=np.int64)
    rank_a[order_a[::-1]], rank_b[order_b[::-1]] = np.arange(len(lfc_a)), np.arange(len(lfc_b))
    out = {
        "from": label_a,
        "to": label_b,
        "genes_getting_a_residual_a": int((res_a != 0).sum()),
        "genes_getting_a_residual_b": int((res_b != 0).sum()),
        "listed_in_either": int(listed.sum()),
        "mean_abs_lfc_change": float(np.abs(diff[listed]).mean()),
        "max_abs_lfc_change": float(np.abs(diff[listed].max())),
        "lfc_spearman_all_genes": spearman(lfc_a, lfc_b),
        "lfc_spearman_listed_in_both": spearman(lfc_a[both], lfc_b[both]),
        "residual_sign_flips_among_listed_in_both": int(((res_a[both] > 0) != (res_b[both] > 0)).sum()),
        "lfc_sign_flips_among_listed_in_either": int(((lfc_a[listed] > 0) != (lfc_b[listed] > 0)).sum()),
    }
    for side in ("up", "down"):
        common = top_a[side] & top_b[side]
        out[f"top100_{side}_overlap"] = len(common)
        out[f"top100_{side}_kept_by_a_mean_lfc"] = float(lfc_a[list(top_a[side])].mean())
        out[f"top100_{side}_same_genes_lfc_under_b"] = float(lfc_b[list(top_a[side])].mean())
        if common:
            common = list(common)
            out[f"top100_{side}_mean_rank_move"] = float(np.abs(rank_a[common] - rank_b[common]).mean())
    return out


def decode(eng, dataset, basis, up, down):
    """The engine's decoder; the fold change is given with and without its floor at zero."""
    residual, predicted, lfc = eng.decoder_delta(dataset, basis, up, down)
    plain = basis["baseline"] + residual - basis["control"]
    return residual, lfc, plain


def same_sign(eng, dataset, panel, basis, up, down):
    """Share of the listed genes whose residual has the sign of their list.
    A gene in both lists is left out, so that its value is its own."""
    both = set(up) & set(down)
    up = [g for g in up if g not in both]
    down = [g for g in down if g not in both]
    residual = eng.decoder_delta(dataset, basis, up, down)[0]
    index = {g: i for i, g in enumerate(panel["genes"])}
    return {
        "up_genes": len(up),
        "up_with_a_positive_residual": float(np.mean([residual[index[g]] > 0 for g in up])) if up else float("nan"),
        "down_genes": len(down),
        "down_with_a_negative_residual": float(np.mean([residual[index[g]] < 0 for g in down])) if down else float("nan"),
    }


def main():
    eng = load_engine()
    data = read_outputs()
    limit = data["sampling"]["max_tokens"]

    samples, report = [], []
    by_place = defaultdict(list)
    for prompt in data["prompts"]:
        dataset = prompt["dataset"]
        panel, basis = basis_for(eng, dataset)
        gene_set = panel["gene_set"]
        index_of = {g: i for i, g in enumerate(panel["genes"])}
        group = {"reference": [], "dedup": []}
        for sample in prompt["samples"]:
            raw_up, raw_down = parse_keep(sample["raw"], gene_set)
            dedup_up, dedup_down = engine.parse_output(sample["raw"], gene_set)
            cut_up, cut_down = cut_lists(eng, gene_set, [sample["raw"]], 100)
            res = {}
            res["reference"], _, lfc_reference = decode(eng, dataset, basis, raw_up, raw_down)
            res["dedup"], _, lfc_dedup = decode(eng, dataset, basis, dedup_up, dedup_down)
            res["cut"], lfc_cut, lfc_cut_plain = decode(eng, dataset, basis, cut_up, cut_down)
            group["reference"].append(res["reference"])
            group["dedup"].append(res["dedup"])

            # How large the residual is by a gene's place in its list. A gene in
            # both lists is left out, so that its value is its own.
            in_both = set(dedup_up) & set(dedup_down)
            for side, genes in ((1, dedup_up), (-1, dedup_down)):
                for place, gene in enumerate(genes, start=1):
                    if gene not in in_both:
                        value = float(res["dedup"][index_of[gene]])
                        by_place[place_label(place)].append((abs(value), value * side > 0))

            shape = shape_of(sample["raw"], gene_set)
            shape.update(
                id=prompt["id"],
                dataset=dataset,
                sample=sample["sample"],
                seed=sample["seed"],
                seconds=sample["seconds"],
                tokens=sample["tokens_generated"],
                ran_to_limit=not sample["ended_by_stop_token"],
                end_of_turn_positions=sample["end_of_turn_positions"],
                first_up_gene=raw_up[0] if raw_up else None,
                first_down_gene=raw_down[0] if raw_down else None,
            )
            samples.append(shape)

            row = {"id": prompt["id"], "dataset": dataset, "sample": sample["sample"]}
            row["repeats"] = compare(
                lfc_reference, lfc_dedup, res["reference"], res["dedup"], "reference", "repeats dropped"
            )
            row["cut_to_100"] = compare(
                lfc_dedup, lfc_cut_plain, res["dedup"], res["cut"], "repeats dropped", "cut to top 100"
            )
            row["total"] = compare(
                lfc_reference, lfc_cut_plain, res["reference"], res["cut"], "reference", "cut to top 100"
            )
            floor = (lfc_cut != lfc_cut_plain)
            row["floor_at_zero"] = {
                "genes_changed": int(floor.sum()),
                "largest_change": float(np.abs(lfc_cut - lfc_cut_plain).max()),
            }
            row["lists"] = {
                "reference": [len(raw_up), len(raw_down)],
                "repeats_dropped": [len(dedup_up), len(dedup_down)],
                "cut": [len(cut_up), len(cut_down)],
            }
            row["sign_of_the_residual"] = {
                "in_full_lists": same_sign(eng, dataset, panel, basis, dedup_up, dedup_down),
                "in_cut_lists": same_sign(eng, dataset, panel, basis, cut_up, cut_down),
            }
            row["first_listed_gene_lfc"] = {}
            for side, gene in (("up", raw_up[0] if raw_up else None), ("down", raw_down[0] if raw_down else None)):
                if gene is None:
                    continue
                i = panel["genes"].index(gene)
                row["first_listed_gene_lfc"][side] = {
                    "gene": gene,
                    "reference": float(lfc_reference[i]),
                    "repeats_dropped": float(lfc_dedup[i]),
                    "cut": float(lfc_cut_plain[i]),
                }
            report.append(row)

        # All samples of the input together, which is how the engine runs it.
        if len(prompt["samples"]) > 1:
            texts = [s["raw"] for s in prompt["samples"]]
            cut_up, cut_down = cut_lists(eng, gene_set, texts, 100)
            res_cut, lfc_cut, lfc_cut_plain = decode(eng, dataset, basis, cut_up, cut_down)
            res_reference = np.mean(group["reference"], axis=0)
            res_dedup = np.mean(group["dedup"], axis=0)
            lfc_reference = basis["baseline"] + res_reference - basis["control"]
            lfc_dedup = basis["baseline"] + res_dedup - basis["control"]
            report.append(
                {
                    "id": prompt["id"],
                    "sample": "all",
                    "lists": {
                        "reference": [int(np.mean([len(parse_keep(t, gene_set)[0]) for t in texts])),
                                      int(np.mean([len(parse_keep(t, gene_set)[1]) for t in texts]))],
                        "cut": [len(cut_up), len(cut_down)],
                    },
                    "repeats": compare(
                        lfc_reference, lfc_dedup, res_reference, res_dedup, "reference", "repeats dropped"
                    ),
                    "cut_to_100": compare(
                        lfc_dedup, lfc_cut_plain, res_dedup, res_cut, "repeats dropped", "cut to top 100"
                    ),
                    "total": compare(
                        lfc_reference, lfc_cut_plain, res_reference, res_cut, "reference", "cut to top 100"
                    ),
                }
            )

    # What one sample looks like.
    print(f"{'input':18s} s  tokens   entries  up/down   unique  up/down   extra   first repeat  ended")
    for s in samples:
        print(
            f"{s['id']:18s} {s['sample']}  {s['tokens']:6d}  {s['entries']:7d}  {s['entries_up']}/{s['entries_down']}"
            f"  {s['unique']:7d}  {s['unique_up']}/{s['unique_down']}"
            f"  {s['extra']:5d} ({100 * s['extra_share']:3.0f}%)  {str(s['first_repeat_at']):>11s}  "
            f"{'ran to the limit' if s['ran_to_limit'] else 'stopped itself'}"
        )
    single = [s for s in samples]
    totals = {
        "samples": len(single),
        "ran_to_the_limit": sum(1 for s in single if s["ran_to_limit"]),
        "emitted_end_of_turn": sum(1 for s in single if s["end_of_turn_positions"]),
        "entries": sum(s["entries"] for s in single),
        "extra": sum(s["extra"] for s in single),
        "extra_share": sum(s["extra"] for s in single) / max(1, sum(s["entries"] for s in single)),
        "in_both_lists": sum(s["in_both_lists"] for s in single),
        "not_in_panel": sum(s["not_in_panel"] for s in single),
        "other_words": sum(s["other_words"] for s in single),
        "extra_share_min": min(s["extra_share"] for s in single),
        "extra_share_max": max(s["extra_share"] for s in single),
        "first_repeat_at_min": min((s["first_repeat_at"] for s in single if s["first_repeat_at"] is not None), default=None),
        "first_repeat_at_max": max((s["first_repeat_at"] for s in single if s["first_repeat_at"] is not None), default=None),
        "seconds_mean": float(np.mean([s["seconds"] for s in single])),
        "tokens_per_second_mean": float(np.mean([s["tokens"] / s["seconds"] for s in single])),
        "max_tokens": limit,
    }

    # What the difference does, one sample at a time.
    print("\nOne sample: reference -> repeats dropped -> cut to top 100 (the engine up to 0.2.1)")
    print(f"{'input':18s} s  {'mean |change|':>13s} {'max |change|':>12s} {'Spearman':>8s} {'flips':>5s} {'top100 up kept':>14s} {'top100 dn kept':>14s}")
    summary = {"single": {"repeats": [], "cut_to_100": [], "total": []}}
    for row in report:
        if row["sample"] == "all":
            continue
        for step in ("repeats", "cut_to_100"):
            m = row[step]
            summary["single"][step].append(m)
            print(
                f"{row['id']:18s} {row['sample']}  {m['mean_abs_lfc_change']:13.3f} {m['max_abs_lfc_change']:12.3f} "
                f"{m['lfc_spearman_all_genes']:8.3f} {m['residual_sign_flips_among_listed_in_both']:5d} "
                f"{m['top100_up_overlap']:6d}/100     {m['top100_down_overlap']:6d}/100     [{m['to']}]"
            )
        summary["single"]["total"].append(row["total"])

    def mean_of(rows, key):
        values = [r[key] for r in rows if r[key] == r[key] and r[key] is not None]
        return float(np.mean(values)) if values else None

    def summarize(rows):
        return {
            "samples": len(rows),
            "mean_abs_lfc_change_mean": mean_of(rows, "mean_abs_lfc_change"),
            "mean_abs_lfc_change_max": max(r["mean_abs_lfc_change"] for r in rows),
            "max_abs_lfc_change_max": max(r["max_abs_lfc_change"] for r in rows),
            "lfc_spearman_all_genes_mean": mean_of(rows, "lfc_spearman_all_genes"),
            "lfc_spearman_all_genes_min": min(r["lfc_spearman_all_genes"] for r in rows),
            "lfc_spearman_listed_in_both_mean": mean_of(rows, "lfc_spearman_listed_in_both"),
            "residual_sign_flips_among_listed_in_both_mean": mean_of(rows, "residual_sign_flips_among_listed_in_both"),
            "lfc_sign_flips_among_listed_in_either_mean": mean_of(rows, "lfc_sign_flips_among_listed_in_either"),
            "top100_up_overlap_mean": mean_of(rows, "top100_up_overlap"),
            "top100_down_overlap_mean": mean_of(rows, "top100_down_overlap"),
            "genes_getting_a_residual_from_mean": mean_of(rows, "genes_getting_a_residual_a"),
            "genes_getting_a_residual_to_mean": mean_of(rows, "genes_getting_a_residual_b"),
            "top100_up_mean_lfc_from": mean_of(rows, "top100_up_kept_by_a_mean_lfc"),
            "top100_up_same_genes_lfc_to": mean_of(rows, "top100_up_same_genes_lfc_under_b"),
            "top100_down_mean_lfc_from": mean_of(rows, "top100_down_kept_by_a_mean_lfc"),
            "top100_down_same_genes_lfc_to": mean_of(rows, "top100_down_same_genes_lfc_under_b"),
        }

    summary["single"] = {step: summarize(rows) for step, rows in summary["single"].items()}
    summary["grouped"] = {
        step: summarize([row[step] for row in report if row["sample"] == "all"])
        for step in ("repeats", "cut_to_100", "total")
    }

    print("\nMean over the samples:")
    for step in ("repeats", "cut_to_100", "total"):
        s = summary["single"][step]
        print(
            f"  {step:10s} mean |change| {s['mean_abs_lfc_change_mean']:.3f}, largest {s['max_abs_lfc_change_max']:.3f}; "
            f"Spearman over all genes {s['lfc_spearman_all_genes_mean']:.3f} (lowest {s['lfc_spearman_all_genes_min']:.3f}); "
            f"top 100 up kept {s['top100_up_overlap_mean']:.0f}, top 100 down kept {s['top100_down_overlap_mean']:.0f}"
        )
    print("All samples of an input together:")
    for step in ("repeats", "cut_to_100", "total"):
        s = summary["grouped"][step]
        print(
            f"  {step:10s} mean |change| {s['mean_abs_lfc_change_mean']:.3f}, largest {s['max_abs_lfc_change_max']:.3f}; "
            f"Spearman over all genes {s['lfc_spearman_all_genes_mean']:.3f}; "
            f"top 100 up kept {s['top100_up_overlap_mean']:.0f}, top 100 down kept {s['top100_down_overlap_mean']:.0f}; "
            f"mean LFC of the top 100 up: {s['top100_up_mean_lfc_from']:+.3f} -> {s['top100_up_same_genes_lfc_to']:+.3f} "
            f"on the same genes; top 100 down: {s['top100_down_mean_lfc_from']:+.3f} -> {s['top100_down_same_genes_lfc_to']:+.3f}"
        )

    print("\nThe first gene listed, fold change under each pipeline:")
    for row in report:
        if row["sample"] == "all":
            continue
        for side, values in row["first_listed_gene_lfc"].items():
            print(
                f"  {row['id']:18s} {row['sample']} {side:4s} {values['gene']:10s} "
                f"reference {values['reference']:+.3f}   repeats dropped {values['repeats_dropped']:+.3f}   "
                f"cut to 100 {values['cut']:+.3f}"
            )

    # The decoder does not have to follow the list: its residual may point the other way.
    print("\nListed genes whose residual has the sign of their list:")
    sign_summary = {}
    for dataset in sorted({r["dataset"] for r in report if r["sample"] != "all"}):
        rows = [r for r in report if r["sample"] != "all" and r["dataset"] == dataset]
        sign_summary[dataset] = {}
        for which in ("in_full_lists", "in_cut_lists"):
            m = {
                k: float(np.nanmean([r["sign_of_the_residual"][which][k] for r in rows]))
                for k in ("up_with_a_positive_residual", "down_with_a_negative_residual")
            }
            sign_summary[dataset][which] = m
            print(
                f"  {dataset:6s} {which:17s} up genes with a positive residual {100 * m['up_with_a_positive_residual']:3.0f}%, "
                f"down genes with a negative residual {100 * m['down_with_a_negative_residual']:3.0f}% "
                f"({len(rows)} samples)"
            )

    # The residual shrinks down the list: far down it is small, and its sign is noise.
    print("\nThe residual by a gene's place in its list (repeats dropped):")
    size_by_place = {}
    print(f"  {'place':8s} {'genes':>6s} {'mean |residual|':>15s} {'below 0.01':>10s} {'below 0.05':>10s} {'on the listed side':>18s}")
    for first, last in PLACES:
        label = f"{first}-{last}" if last is not None else f"{first}-"
        values = by_place[label]
        m = {
            "genes": len(values),
            "mean_abs_residual": float(np.mean([v for v, _ in values])),
            "below_0.01": float(np.mean([v < 0.01 for v, _ in values])),
            "below_0.05": float(np.mean([v < 0.05 for v, _ in values])),
            "on_the_listed_side": float(np.mean([s for _, s in values])),
        }
        size_by_place[label] = m
        print(
            f"  {label:8s} {m['genes']:6d} {m['mean_abs_residual']:15.3f} {100 * m['below_0.01']:9.0f}% "
            f"{100 * m['below_0.05']:9.0f}% {100 * m['on_the_listed_side']:17.0f}%"
        )

    out = {
        "purpose": "Repeats in full-length outputs and the pipeline difference (docs/validation.md)",
        "sampling": data["sampling"],
        "totals": totals,
        "samples": samples,
        "per_sample": report,
        "summary": summary,
        "sign_of_the_residual": sign_summary,
        "residual_by_place": size_by_place,
    }
    path = os.path.join(DATA_DIR, "pipeline_metrics.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(clean(out), f, ensure_ascii=False, indent=2)
    print(f"\nwrote {path}")


if __name__ == "__main__":
    main()
