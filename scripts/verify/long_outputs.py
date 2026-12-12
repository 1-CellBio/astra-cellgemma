"""Generate full-length outputs with the engine's own prompt and sampling code,
and keep the raw text and token ids for later analysis.

`predict` keeps only the first 200 tokens of a sample in its result, so genes
that repeat late in a long output cannot be counted from saved results. This
script calls what `predict` calls (`prepare`, `make_sampler`, `mlx_lm.generate`,
with the engine's heartbeat sampler in between) and writes everything
`pipeline_compare.py` needs. No engine code is changed.

The inputs are the five in verify_common.CASES, three samples each by default
(the engine's own default), at the engine's largest setting of 8192 tokens.

Usage, from the repository root, with the engine's Python environment:
    python -I scripts/verify/long_outputs.py
    python -I scripts/verify/long_outputs.py --samples 1 --max-tokens 2048

Seeds are set per sample only so that this file can be regenerated; the app
itself does not seed. Samples are written in the order sample 0 of every input,
then sample 1, and so on, and the file is rewritten after each one.
"""
import argparse
import hashlib
import json
import os
import sys
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from verify_common import CASES, DATA_DIR, MODEL_DIR, SAMPLING, engine, generate_one  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default=MODEL_DIR)
    ap.add_argument("--samples", type=int, default=3, help="samples per input")
    ap.add_argument("--max-tokens", type=int, default=8192)
    ap.add_argument("--out", default="long_outputs.json", help="file name under validation/")
    args = ap.parse_args()

    import mlx_lm
    out_path = os.path.join(DATA_DIR, args.out)
    eng = engine.CellGemmaEngine(args.model, args.model)
    load_seconds = eng.load_model()
    eot = eng.tokenizer.convert_tokens_to_ids("<turn|>")
    out = {
        "purpose": "Full-length outputs for the repeat and pipeline check (docs/validation.md)",
        "date": date.today().isoformat(),
        "model": "mlx-4bit",
        "mlx_lm": mlx_lm.__version__,
        "sampling": dict(SAMPLING, max_tokens=args.max_tokens),
        "stop_token_ids": sorted(eng.tokenizer.eos_token_ids),
        "end_of_turn_token_id": eot,
        "model_load_seconds": round(load_seconds, 2),
        "prompts": [],
    }
    print(
        f"model loaded in {load_seconds:.1f}s; stop token ids {out['stop_token_ids']}, <turn|> is {eot}",
        flush=True,
    )

    prepared = []
    for name, request in CASES:
        req = dict(request, samples=1, max_tokens=args.max_tokens, cell_index=0)
        prep = eng.prepare(req)
        prepared.append(prep)
        out["prompts"].append(
            {
                "id": name,
                "dataset": prep.dataset,
                "request": request,
                "perturbation_text": prep.spec.text,
                "prompt_tokens": len(eng.tokenizer.encode(prep.text)),
                "prompt_sha256": hashlib.sha256(prep.text.encode("utf-8")).hexdigest(),
                "samples": [],
            }
        )
        print(f"{name}: {out['prompts'][-1]['prompt_tokens']} prompt tokens", flush=True)

    for j in range(args.samples):
        for i, (name, prep) in enumerate(zip([c[0] for c in CASES], prepared)):
            sample = generate_one(eng, prep.text, 3000 + i * 100 + j, args.max_tokens)
            sample["sample"] = j
            out["prompts"][i]["samples"].append(sample)
            print(
                f"{name} sample {j} (seed {sample['seed']}): {sample['seconds']:.1f}s, "
                f"{sample['tokens_generated']} tokens, "
                f"{'ended by stop token' if sample['ended_by_stop_token'] else 'ran to the limit'}, "
                f"<turn|> at {sample['end_of_turn_positions'][:3]}"
                f"{'...' if len(sample['end_of_turn_positions']) > 3 else ''}",
                flush=True,
            )
            with open(out_path, "w", encoding="utf-8") as f:
                json.dump(out, f, ensure_ascii=False)

    print(f"wrote {out_path}", flush=True)


if __name__ == "__main__":
    main()
