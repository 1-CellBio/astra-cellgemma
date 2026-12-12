"""Greedy decoding of the first 64 tokens: how far the 4-bit model stays on the path of the full-precision one.

With sampling, a small change in the numbers hides behind chance. Greedy
decoding takes the most likely token at every step, so two runtimes agree
only while their numbers agree. The five inputs are decoded by:

  mlx4       the model the app runs: MLX at 4 bits (model/)
  mlxbf16    the published weights read by MLX at 16 bits
  torch      the published weights read by PyTorch at 16 bits, on the GPU,
             which is how the validation of 2 December 2026 read them
  torch16cpu the same at 16 bits on the CPU
  torch32    the same at 32 bits on the CPU: the reference, as the model
             card's code runs it

The PyTorch backends need an environment that has PyTorch, which the engine's
does not. `--report` then says for every pair how many tokens agree from the
start. With `--check-decoder` (PyTorch only) the engine's decoder is compared
with the model card's class on the same inputs.

Usage, from the repository root:
    python -I scripts/verify/greedy_prefix.py --backend mlx4
    python -I scripts/verify/greedy_prefix.py --backend mlxbf16 --bf16 <published weights>
    python -I scripts/verify/greedy_prefix.py --backend torch --bf16 <published weights>
    python -I scripts/verify/greedy_prefix.py --backend torch16cpu --bf16 <published weights>
    python -I scripts/verify/greedy_prefix.py --backend torch32 --bf16 <published weights>
    python -I scripts/verify/greedy_prefix.py --report

Writes validation/greedy_<backend>.json and, with --report,
validation/greedy_prefix.json.
"""
import argparse
import json
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import numpy as np  # noqa: E402

from verify_common import (  # noqa: E402
    CASES,
    DATA_DIR,
    MODEL_DIR,
    Recorder,
    basis_for,
    engine,
    load_engine,
    request_for,
)

BACKENDS = ["torch32", "torch16cpu", "torch", "mlxbf16", "mlx4"]
# What a pair of runtimes isolates, for the report.
PAIRS = [
    ("torch32", "torch16cpu", "PyTorch at 16 bits against 32, both on the CPU"),
    ("torch16cpu", "torch", "PyTorch at 16 bits, GPU against CPU"),
    ("torch32", "torch", "PyTorch on the GPU at 16 bits against the CPU at 32"),
    ("torch32", "mlxbf16", "MLX at 16 bits against PyTorch at 32"),
    ("torch16cpu", "mlxbf16", "MLX against PyTorch, both at 16 bits"),
    ("mlxbf16", "mlx4", "4 bits against 16 bits, both in MLX"),
    ("torch", "mlx4", "the model the app runs against PyTorch on the GPU at 16 bits"),
    ("torch32", "mlx4", "the model the app runs against PyTorch at 32"),
]
TORCH_SETTINGS = {
    "torch": ("bfloat16", "mps"),
    "torch16cpu": ("bfloat16", "cpu"),
    "torch32": ("float32", "cpu"),
}


def prompts():
    eng = load_engine()
    return [eng.prepare(request_for(i)).text for i in range(len(CASES))]


def pieces_of(tokenizer, ids):
    return [tokenizer.convert_ids_to_tokens(int(t)) for t in ids]


def run_mlx(model_dir, texts, limit):
    eng = engine.CellGemmaEngine(model_dir, model_dir)
    load_seconds = eng.load_model()
    generate, _, make_sampler = engine._load_mlx_lm()
    cases = []
    for (name, _), text in zip(CASES, texts):
        started = time.time()
        recorder = Recorder(make_sampler(temp=0.0))
        generate(eng.model, eng.tokenizer, prompt=text, max_tokens=limit, sampler=recorder, verbose=False)
        # The last token mlx_lm sampled was never emitted.
        ids = recorder.ids[:-1]
        cases.append(
            {
                "id": name,
                "prompt_tokens": len(eng.tokenizer.encode(text)),
                "ids": ids,
                "pieces": pieces_of(eng.tokenizer, ids),
                "text": eng.tokenizer.decode(ids),
                "seconds": round(time.time() - started, 2),
            }
        )
        print(f"{name}: {' '.join(cases[-1]['pieces'][:12])} ... ({cases[-1]['seconds']:.1f}s)", flush=True)
    return cases, {"model_load_seconds": round(load_seconds, 2)}


def run_torch(bf16_dir, texts, limit, dtype_name, device):
    import torch
    from transformers import AutoModelForCausalLM, AutoTokenizer

    tokenizer = AutoTokenizer.from_pretrained(bf16_dir)
    dtype = {"bfloat16": torch.bfloat16, "float32": torch.float32}[dtype_name]
    started = time.time()
    model = AutoModelForCausalLM.from_pretrained(bf16_dir, dtype=dtype).to(device).eval()
    load_seconds = time.time() - started
    end_of_turn = tokenizer.convert_tokens_to_ids("<turn|>")
    cases = []
    for (name, _), text in zip(CASES, texts):
        inputs = tokenizer(text, return_tensors="pt", add_special_tokens=False).to(device)
        started = time.time()
        with torch.no_grad():
            output = model.generate(
                **inputs,
                max_new_tokens=limit,
                do_sample=False,
                pad_token_id=tokenizer.pad_token_id,
                eos_token_id=[tokenizer.eos_token_id, end_of_turn],
            )
        ids = output[0, inputs["input_ids"].shape[1] :].tolist()
        cases.append(
            {
                "id": name,
                "prompt_tokens": int(inputs["input_ids"].shape[1]),
                "ids": ids,
                "pieces": pieces_of(tokenizer, ids),
                "text": tokenizer.decode(ids, skip_special_tokens=True),
                "seconds": round(time.time() - started, 2),
            }
        )
        print(f"{name}: {' '.join(cases[-1]['pieces'][:12])} ... ({cases[-1]['seconds']:.1f}s)", flush=True)
    return cases, {"model_load_seconds": round(load_seconds, 2)}


def check_decoder(bf16_dir):
    """The engine's decoder against the model card's class, on the same inputs.

    The class and the feature layout are the model card's, word for word; the
    inputs are random gene lists of plausible lengths for every dataset."""
    import torch
    from torch import nn
    from safetensors.torch import load_file

    class ExpressionDecoder(nn.Module):
        def __init__(self, input_dim, hidden_dims, max_exp_arg=88.0):
            super().__init__()
            self.input_dim = input_dim
            self.max_exp_arg = max_exp_arg
            self.bn0 = nn.BatchNorm1d(input_dim + 1)
            layers, d = [self.bn0], input_dim + 1
            for h in hidden_dims:
                layers += [nn.Linear(d, h), nn.ReLU()]
                d = h
            self.mlp = nn.Sequential(*layers, nn.Linear(d, 1))

        def forward(self, features, control_expression):
            eps, ctrl = 1e-6, control_expression.view(-1, 1)
            x = self.mlp(torch.cat([features, ctrl], dim=1))
            ctrl_safe = ctrl - torch.where(x >= 0, eps, -eps)
            exp_term = (x / ctrl_safe).clamp(max=self.max_exp_arg)
            neg_delta = ctrl_safe * (torch.exp(exp_term) - 1.0)
            return torch.where(x > 0, x, neg_delta) + eps

    eng = load_engine()
    rng = np.random.default_rng(0)
    rows = []
    for dataset in engine.DECODER_ORDER:
        weights_dir = os.path.join(MODEL_DIR, "decoders", dataset)
        if not os.path.isfile(os.path.join(weights_dir, "model.safetensors")):
            continue
        with open(os.path.join(weights_dir, "config.json"), encoding="utf-8") as f:
            cfg = json.load(f)
        if dataset in eng.controls():
            panel, data = basis_for(eng, dataset)
            genes, baseline = panel["genes"], data["baseline"]
        else:
            with open(os.path.join(weights_dir, "mean_delta_global.json"), encoding="utf-8") as f:
                deltas = {str(k).upper(): float(v) for k, v in json.load(f).items()}
            genes = sorted(deltas)
            baseline = np.maximum(0.0, np.asarray([deltas[g] for g in genes], dtype=np.float32))
            data = {"genes": genes, "baseline": baseline, "control": np.zeros_like(baseline)}
        decoder = ExpressionDecoder(cfg["input_dim"], cfg["hidden_dims"])
        decoder.load_state_dict(load_file(os.path.join(weights_dir, "model.safetensors")))
        decoder.eval()

        worst, checked = 0.0, 0
        for n_up, n_down in ((100, 100), (400, 150), (2048, 2048), (37, 2900)):
            up = [str(g) for g in rng.choice(genes, size=n_up, replace=False)]
            down = [str(g) for g in rng.choice([g for g in genes if g not in set(up)], size=n_down, replace=False)]
            ours = eng.decoder_delta(dataset, data, up, down)[0]
            index = {g: i for i, g in enumerate(genes)}
            # The model card's `reconstruct` builds the features like this.
            task_oh = [0.0] * 7 + [1.0]
            feats, ctrl_vals, places = [], [], []
            for is_up, gene_list in ((1.0, up), (0.0, down)):
                for rank, g in enumerate(gene_list):
                    feats.append([is_up, float(rank), float(len(up)), float(len(down))] + task_oh)
                    ctrl_vals.append(float(baseline[index[g]]))
                    places.append(index[g])
            with torch.no_grad():
                theirs = decoder(torch.tensor(feats, dtype=torch.float32), torch.tensor(ctrl_vals, dtype=torch.float32)).numpy().flatten()
            reference = np.zeros_like(ours)
            reference[places] = theirs
            worst = max(worst, float(np.abs(ours - reference).max()))
            checked += len(places)
        rows.append({"dataset": dataset, "genes_compared": checked, "largest_difference": worst})
        print(f"decoder {dataset:10s} {checked:5d} genes compared, largest difference {worst:.2e}", flush=True)
    return rows


def leading_agreement(a, b):
    """How many tokens the two agree on from the start."""
    n = 0
    for x, y in zip(a, b):
        if x != y:
            break
        n += 1
    return n


def report(limit):
    runs = {}
    for backend in BACKENDS:
        path = os.path.join(DATA_DIR, f"greedy_{backend}.json")
        if os.path.isfile(path):
            with open(path, encoding="utf-8") as f:
                runs[backend] = {c["id"]: c for c in json.load(f)["cases"]}
    rows = []
    for a, b, what in PAIRS:
        if a not in runs or b not in runs:
            continue
        per_case = []
        for name, _ in CASES:
            n = leading_agreement(runs[a][name]["ids"], runs[b][name]["ids"])
            per_case.append(
                {
                    "id": name,
                    "agree_from_the_start": n,
                    "of": limit,
                    "first_tokens_of_the_first": runs[a][name]["pieces"][:n + 2],
                    "first_tokens_of_the_second": runs[b][name]["pieces"][:n + 2],
                }
            )
        total = sum(c["agree_from_the_start"] for c in per_case)
        rows.append(
            {
                "first": a,
                "second": b,
                "what": what,
                "cases": per_case,
                "total": total,
                "of": limit * len(per_case),
            }
        )
        print(
            f"{what:48s} {a:8s} vs {b:8s}: "
            + ", ".join(str(c["agree_from_the_start"]) for c in per_case)
            + f"  = {total} of {limit * len(per_case)}",
            flush=True,
        )
    out = {"purpose": "Greedy prefix agreement (docs/validation.md)", "tokens": limit, "rows": rows}
    path = os.path.join(DATA_DIR, "greedy_prefix.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"wrote {path}", flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--backend", choices=["mlx4", "mlxbf16", "torch", "torch16cpu", "torch32"])
    ap.add_argument("--bf16", help="the published weights, for every backend but mlx4")
    ap.add_argument("--max-tokens", type=int, default=64)
    ap.add_argument("--report", action="store_true")
    ap.add_argument("--check-decoder", action="store_true", help="with --backend torch or torch32")
    args = ap.parse_args()

    if args.report:
        report(args.max_tokens)
        return
    if not args.backend:
        ap.error("--backend or --report")

    extra = {}
    if args.backend in ("mlx4", "mlxbf16"):
        import mlx_lm
        cases, info = run_mlx(MODEL_DIR if args.backend == "mlx4" else args.bf16, prompts(), args.max_tokens)
        versions = {"mlx_lm": mlx_lm.__version__}
        dtype, device = ("4-bit" if args.backend == "mlx4" else "bfloat16"), "Metal"
    else:
        if not args.bf16:
            ap.error("--bf16 is needed")
        import torch
        import transformers
        dtype, device = TORCH_SETTINGS[args.backend]
        cases, info = run_torch(args.bf16, prompts(), args.max_tokens, dtype, device)
        versions = {"torch": torch.__version__, "transformers": transformers.__version__}
        if args.check_decoder:
            extra["decoder_check"] = check_decoder(args.bf16)

    out = {
        "purpose": "Greedy decoding of the first tokens (docs/validation.md)",
        "backend": args.backend,
        "dtype": dtype,
        "device": device,
        "versions": versions,
        "tokens": args.max_tokens,
        **info,
        "cases": cases,
        **extra,
    }
    path = os.path.join(DATA_DIR, f"greedy_{args.backend}.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print(f"wrote {path}", flush=True)


if __name__ == "__main__":
    main()
