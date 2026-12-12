"""Full-length outputs for the four Replogle prompts that come with observed data.

The Replogle runs of 2 December 2026 stopped at 512 tokens, where a sample
holds fewer than 300 listed genes. This runs the same prompts at the 8,192
tokens the model card recommends, three samples each, so that the engine's
pipeline and the model card's can be compared against measured fold changes
at that length (replogle_pipelines.py).

Needs validation/replogle_prompts.json, built from the Replogle data by the
earlier validation's build_replogle.py and kept with the data, not in the
repository.

Usage, from the repository root, with the engine's Python environment:
    python -I scripts/verify/replogle_long.py

Writes validation/replogle_long.json.
"""
import argparse
import json
import os
import sys
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from verify_common import (  # noqa: E402
    DATA_DIR,
    MODEL_DIR,
    SAMPLING,
    engine,
    generate_one,
    wrap,
)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default=MODEL_DIR)
    ap.add_argument("--samples", type=int, default=3, help="samples per prompt")
    ap.add_argument("--max-tokens", type=int, default=8192)
    ap.add_argument("--out", default="replogle_long.json", help="file name under validation/")
    args = ap.parse_args()

    import mlx_lm
    with open(os.path.join(DATA_DIR, "replogle_prompts.json"), encoding="utf-8") as f:
        prompts = json.load(f)["prompts"]

    eng = engine.CellGemmaEngine(args.model, args.model)
    load_seconds = eng.load_model()
    out = {
        "purpose": "Full-length Replogle outputs for the check against observed data (docs/validation.md)",
        "date": date.today().isoformat(),
        "model": "mlx-4bit",
        "mlx_lm": mlx_lm.__version__,
        "sampling": dict(SAMPLING, max_tokens=args.max_tokens),
        "stop_token_ids": sorted(eng.tokenizer.eos_token_ids),
        "model_load_seconds": round(load_seconds, 2),
        "prompts": [
            {
                "id": p["id"],
                "dataset": p["dataset"],
                "target_gene": p["target_gene"],
                "prompt_tokens": len(eng.tokenizer.encode(wrap(p["prompt"]))),
                "samples": [],
            }
            for p in prompts
        ],
    }
    print(f"model loaded in {load_seconds:.1f}s", flush=True)

    out_path = os.path.join(DATA_DIR, args.out)
    for j in range(args.samples):
        for i, p in enumerate(prompts):
            sample = generate_one(eng, wrap(p["prompt"]), 4000 + i * 100 + j, args.max_tokens)
            sample["sample"] = j
            out["prompts"][i]["samples"].append(sample)
            print(
                f"{p['id']} sample {j} (seed {sample['seed']}): {sample['seconds']:.1f}s, "
                f"{sample['tokens_generated']} tokens, "
                f"{'ended by stop token' if sample['ended_by_stop_token'] else 'ran to the limit'}, "
                f"<turn|> at {sample['end_of_turn_positions'][:3]}",
                flush=True,
            )
            with open(out_path, "w", encoding="utf-8") as f:
                json.dump(out, f, ensure_ascii=False)

    print(f"wrote {out_path}", flush=True)


if __name__ == "__main__":
    main()
