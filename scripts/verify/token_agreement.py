"""How close the 4-bit model's probabilities are to the full-precision ones, step by step along one fixed path.

The greedy prefix stops at the first token that differs, which for this model
comes early: many genes have nearly the same probability, so a small
difference in the numbers swaps neighbours. To see more than that, the tokens
PyTorch produced at 32 bits (greedy_prefix.py --backend torch32) are fed to
every runtime as given, and at each step it is asked what probability it gives
the token the path took, where that token comes in its own ranking, and which
token it would have taken instead.

Usage, from the repository root (the PyTorch backends need an environment
that has PyTorch):
    python -I scripts/verify/token_agreement.py --backend mlx4
    python -I scripts/verify/token_agreement.py --backend mlxbf16 --bf16 <published weights>
    python -I scripts/verify/token_agreement.py --backend torch32 --bf16 <published weights>
    python -I scripts/verify/token_agreement.py --backend torch16cpu --bf16 <published weights>
    python -I scripts/verify/token_agreement.py --backend torch --bf16 <published weights>
    python -I scripts/verify/token_agreement.py --report

Writes validation/agree_<backend>.json and, with --report,
validation/token_agreement.json.
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import numpy as np  # noqa: E402

from greedy_prefix import TORCH_SETTINGS, prompts  # noqa: E402
from verify_common import CASES, DATA_DIR, MODEL_DIR, engine  # noqa: E402

BACKENDS = ["torch32", "torch16cpu", "torch", "mlxbf16", "mlx4"]
PATH = "torch32"
PAIRS = [
    ("torch32", "torch16cpu", "PyTorch at 16 bits against 32, both on the CPU"),
    ("torch32", "torch", "PyTorch on the GPU at 16 bits against the CPU at 32"),
    ("torch32", "mlxbf16", "MLX at 16 bits against PyTorch at 32"),
    ("mlxbf16", "mlx4", "4 bits against 16 bits, both in MLX"),
    ("torch32", "mlx4", "the model the app runs against PyTorch at 32"),
]
TOP = 10


def path_tokens():
    with open(os.path.join(DATA_DIR, f"greedy_{PATH}.json"), encoding="utf-8") as f:
        return {c["id"]: c["ids"] for c in json.load(f)["cases"]}


def summarise(log_probs, reference_ids, tokenizer):
    """Per step: the path's token, its log probability and rank, and the first choices.
    Rank 0 means no token is more probable than the path's token, so a tie for
    first counts as 0; `first_choice` is what the runtime would actually take,
    which in a tie falls to the token with the lower index."""
    steps = []
    log_probs = np.asarray(log_probs, dtype=np.float64)
    for row, token in zip(log_probs, reference_ids):
        token = int(token)
        best = np.argpartition(row, -TOP)[-TOP:]
        best = best[np.argsort(row[best])[::-1]]
        steps.append(
            {
                "token": token,
                "piece": tokenizer.convert_ids_to_tokens(token),
                "log_probability": float(row[token]),
                "rank": int((row > row[token]).sum()),
                "first_choice": int(best[0]),
                "first_choices": [int(t) for t in best],
            }
        )
    return steps


def run_mlx(model_dir, texts, reference):
    import mlx.core as mx

    eng = engine.CellGemmaEngine(model_dir, model_dir)
    eng.load_model()
    cases = []
    for (name, _), text in zip(CASES, texts):
        prompt_ids = eng.tokenizer.encode(text)
        logits = eng.model(mx.array([prompt_ids + list(reference[name])]))[0]
        # The row at position i predicts token i + 1, so these are the steps that
        # predict the path's tokens; the last row predicts a token beyond the path.
        steps = logits[len(prompt_ids) - 1 : -1].astype(mx.float32)
        log_probs = np.array(steps - mx.logsumexp(steps, axis=-1, keepdims=True))
        cases.append({"id": name, "steps": summarise(log_probs, reference[name], eng.tokenizer)})
        print(f"{name}: done", flush=True)
    return cases


def run_torch(bf16_dir, texts, reference, dtype_name, device):
    import torch
    from transformers import AutoModelForCausalLM, AutoTokenizer

    tokenizer = AutoTokenizer.from_pretrained(bf16_dir)
    dtype = {"bfloat16": torch.bfloat16, "float32": torch.float32}[dtype_name]
    model = AutoModelForCausalLM.from_pretrained(bf16_dir, dtype=dtype).to(device).eval()
    cases = []
    for (name, _), text in zip(CASES, texts):
        prompt_ids = tokenizer(text, add_special_tokens=False)["input_ids"]
        ids = prompt_ids + list(reference[name])
        with torch.no_grad():
            logits = model(input_ids=torch.tensor([ids], device=device)).logits[0].float()
        log_probs = torch.log_softmax(logits[len(prompt_ids) - 1 : -1], dim=-1).cpu().numpy()
        cases.append({"id": name, "steps": summarise(log_probs, reference[name], tokenizer)})
        print(f"{name}: done", flush=True)
    return cases


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--backend", choices=["mlx4", "mlxbf16", "torch", "torch16cpu", "torch32"])
    ap.add_argument("--bf16", help="the published weights, for every backend but mlx4")
    ap.add_argument("--report", action="store_true")
    args = ap.parse_args()

    if args.report:
        report()
        return
    if not args.backend:
        ap.error("--backend or --report")

    reference = path_tokens()
    texts = prompts()
    if args.backend in ("mlx4", "mlxbf16"):
        cases = run_mlx(MODEL_DIR if args.backend == "mlx4" else args.bf16, texts, reference)
    else:
        if not args.bf16:
            ap.error("--bf16 is needed")
        dtype, device = TORCH_SETTINGS[args.backend]
        cases = run_torch(args.bf16, texts, reference, dtype, device)
    path = os.path.join(DATA_DIR, f"agree_{args.backend}.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump({"backend": args.backend, "cases": cases}, f, ensure_ascii=False)
    print(f"wrote {path}", flush=True)


SIGNS = {"+", "▁+", "▁-"}


def is_gene(step):
    """Half of the path's tokens are the + or - before a gene, which every runtime
    gets right; the genes are what tells the runtimes apart."""
    return step["piece"] not in SIGNS


def report():
    runs = {}
    for backend in BACKENDS:
        path = os.path.join(DATA_DIR, f"agree_{backend}.json")
        if os.path.isfile(path):
            with open(path, encoding="utf-8") as f:
                runs[backend] = {c["id"]: c["steps"] for c in json.load(f)["cases"]}
    keys = (
        "same_first_choice",
        "path_token_first_choice_in_second",
        "path_token_in_second_top3",
        "path_token_in_second_top10",
    )
    rows = []
    for a, b, what in PAIRS:
        if a not in runs or b not in runs:
            continue
        per_case = []
        for name, _ in CASES:
            first, second = runs[a][name], runs[b][name]
            genes = [i for i, (x, y) in enumerate(zip(first, second)) if is_gene(x)]
            case = {"id": name, "steps": len(first), "gene_steps": len(genes)}
            for label, indices in (("all", range(len(first))), ("genes", genes)):
                same = [first[i]["first_choice"] == second[i]["first_choice"] for i in indices]
                case[label] = {
                    "same_first_choice": sum(same),
                    "path_token_first_choice_in_second": sum(1 for i in indices if second[i]["rank"] == 0),
                    "path_token_in_second_top3": sum(1 for i in indices if second[i]["rank"] < 3),
                    "path_token_in_second_top10": sum(1 for i in indices if second[i]["rank"] < TOP),
                    "mean_abs_log_probability_difference": float(
                        np.mean([abs(first[i]["log_probability"] - second[i]["log_probability"]) for i in indices])
                    ),
                }
            per_case.append(case)
        mean = {
            label: {k: float(np.mean([c[label][k] for c in per_case])) for k in (*keys, "mean_abs_log_probability_difference")}
            for label in ("all", "genes")
        }
        rows.append({"first": a, "second": b, "what": what, "cases": per_case, "mean": mean})
        g = mean["genes"]
        print(
            f"{what:48s} {b:10s} against {a:8s}, on the {per_case[0]['gene_steps']} gene steps of each input "
            f"(mean over {len(per_case)}): the same first choice at {g['same_first_choice']:.1f}; "
            f"the path's gene is {b}'s first choice at {g['path_token_first_choice_in_second']:.1f}, "
            f"in its top 3 at {g['path_token_in_second_top3']:.1f}, top 10 at {g['path_token_in_second_top10']:.1f}; "
            f"mean |difference of log probability| {g['mean_abs_log_probability_difference']:.3f}"
        )
    out = {"purpose": "Step-by-step agreement along the 32-bit path (docs/validation.md)", "rows": rows}
    path = os.path.join(DATA_DIR, "token_agreement.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"wrote {path}", flush=True)


if __name__ == "__main__":
    main()
