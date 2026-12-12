"""Full-precision outputs on the inputs the 4-bit model already ran, with the same seeds.

Sampling draws random numbers at every token, so two models given different
random numbers differ by both the model and the draw. Here the 16-bit model
is given the seed each 4-bit sample was given, so that both walk on the same
random numbers and differ by the model alone.

The inputs are the five of verify_common.CASES (long_outputs.py) and, when
validation/replogle_prompts.json is there, the four Replogle knockdowns that
have measured fold changes (replogle_long.py). Three samples each, as the
engine runs them by default.

Usage, from the repository root, with the engine's Python environment:
    python -I scripts/verify/bf16_outputs.py --bf16 <published weights>
    python -I scripts/verify/bf16_outputs.py --bf16 <published weights> --max-tokens 2048

Writes validation/bf16_outputs.json.
"""
import argparse
import json
import os
import sys
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from verify_common import (  # noqa: E402
    CASES,
    DATA_DIR,
    SAMPLING,
    engine,
    generate_one,
    load_engine,
    request_for,
    wrap,
)


def inputs(with_replogle):
    """(name, text, first seed), in the order the 4-bit scripts numbered them."""
    base = load_engine()
    items = [
        (name, base.prepare(request_for(i)).text, 3000 + i * 100) for i, (name, _) in enumerate(CASES)
    ]
    if with_replogle:
        with open(os.path.join(DATA_DIR, "replogle_prompts.json"), encoding="utf-8") as f:
            prompts = json.load(f)["prompts"]
        items += [(p["id"], wrap(p["prompt"]), 4000 + i * 100) for i, p in enumerate(prompts)]
    return items


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--bf16", required=True, help="the published weights")
    ap.add_argument("--samples", type=int, default=3, help="samples per input")
    ap.add_argument("--max-tokens", type=int, default=2048)
    ap.add_argument("--out", default="bf16_outputs.json", help="file name under validation/")
    args = ap.parse_args()

    import mlx_lm
    items = inputs(os.path.isfile(os.path.join(DATA_DIR, "replogle_prompts.json")))
    eng = engine.CellGemmaEngine(args.bf16, args.bf16)
    load_seconds = eng.load_model()
    out_path = os.path.join(DATA_DIR, args.out)
    out = {
        "purpose": "16-bit outputs paired with the 4-bit ones by seed (docs/validation.md)",
        "date": date.today().isoformat(),
        "model": "mlx-bf16",
        "mlx_lm": mlx_lm.__version__,
        "sampling": dict(SAMPLING, max_tokens=args.max_tokens),
        "stop_token_ids": sorted(eng.tokenizer.eos_token_ids),
        "model_load_seconds": round(load_seconds, 2),
        "prompts": [
            {"id": name, "first_seed": seed, "prompt_tokens": len(eng.tokenizer.encode(text)), "samples": []}
            for name, text, seed in items
        ],
    }
    print(f"model loaded in {load_seconds:.1f}s; {len(items)} inputs", flush=True)

    for j in range(args.samples):
        for i, (name, text, first_seed) in enumerate(items):
            sample = generate_one(eng, text, first_seed + j, args.max_tokens)
            sample["sample"] = j
            out["prompts"][i]["samples"].append(sample)
            print(
                f"{name} sample {j} (seed {first_seed + j}): {sample['seconds']:.1f}s, "
                f"{sample['tokens_generated']} tokens, "
                f"{'ended by stop token' if sample['ended_by_stop_token'] else 'ran to the limit'}",
                flush=True,
            )
            with open(out_path, "w", encoding="utf-8") as f:
                json.dump(out, f, ensure_ascii=False)

    print(f"wrote {out_path}", flush=True)


if __name__ == "__main__":
    main()
