"""Shared by the scripts under scripts/verify.

They produce the numbers in docs/validation.md. Everything is worked out from
this file's place in the repository, so no script carries the path of one
machine. Their data files go to validation/, which is not kept in the
repository; a script that needs weights other than the 4-bit model under
model/ takes them as an argument.

Run the scripts from the repository root with the engine's Python environment:
    python -I scripts/verify/<name>.py
"""
import os
import sys

import numpy as np

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def find_model():
    """The folder that holds the CellGemma weights: directly under model/, or
    one folder of their own there when other models are kept beside them."""
    root = os.path.join(REPO, "model")
    candidates = [root] + sorted(
        os.path.join(root, name) for name in os.listdir(root) if os.path.isdir(os.path.join(root, name))
    )
    for candidate in candidates:
        if os.path.isfile(os.path.join(candidate, "controls_sample.json")) and os.path.isfile(
            os.path.join(candidate, "config.json")
        ):
            return candidate
    return root


MODEL_DIR = find_model()
DATA_DIR = os.path.join(REPO, "validation")

sys.path.insert(0, os.path.join(REPO, "engine"))

import engine  # noqa: E402

# The sampling `predict` uses: temperature is its default, the other two are
# the values it passes to `make_sampler`.
SAMPLING = {"temperature": 0.7, "top_p": 0.95, "top_k": 64}

DASATINIB_SMILES = "Cc1nc(Nc2ncc(s2)C(=O)Nc2c(C)cccc2Cl)cc(n1)N1CCN(CCO)CC1"

# The model card's Panobinostat example and the four other inputs that
# cellgemma-workbench published token counts for (its scripts/phase0_checks.py
# and scripts/PARITY.md). Each runs on the first built-in control cell.
CASES = [
    (
        "panobinostat_tahoe",
        {
            "dataset": "tahoe",
            "perturbation_type": "drug",
            "drug": "Panobinostat",
            "smiles": engine.PANOBINOSTAT_SMILES,
            "concentration": "0.5",
        },
    ),
    (
        "dasatinib_tahoe",
        {
            "dataset": "tahoe",
            "perturbation_type": "drug",
            "drug": "Dasatinib",
            "smiles": DASATINIB_SMILES,
            "concentration": "5",
        },
    ),
    (
        "myc_k562",
        {"dataset": "k562", "perturbation_type": "gene", "target_gene": "MYC"},
    ),
    (
        "ifng_k562",
        {"dataset": "k562", "perturbation_type": "cytokine", "custom_perturbation": "IFNG"},
    ),
    (
        "myc_max_k562",
        {"dataset": "k562", "perturbation_type": "gene", "target_gene": "MYC+MAX"},
    ),
]

# What cellgemma-workbench counted for the same five inputs with the Hugging
# Face tokenizer (scripts/PARITY.md), in the order of CASES.
PUBLISHED_TOKENS = [4128, 4135, 4484, 4910, 4930]


def request_for(case, **overrides):
    """The request `prepare` takes for a case, as `predict` would complete it."""
    return dict(CASES[case][1], samples=1, cell_index=0, **overrides)


def load_engine(model_dir=MODEL_DIR):
    """An engine that can build prompts and run decoders; the model is not loaded."""
    return engine.CellGemmaEngine(model_dir, model_dir)


def parse_keep(text, gene_set):
    """The model card's `parse_genes`: every listed gene stays, repeats too."""
    up, down = [], []
    for token in text.split():
        if token[:1] not in ("+", "-"):
            continue
        gene = token[1:].upper()
        if gene in gene_set:
            (up if token[0] == "+" else down).append(gene)
    return up, down


def basis_for(eng, dataset):
    """What `predict` hands to `decoder_delta` for the first control cell."""
    data = eng.dataset(dataset)
    return data, {
        "genes": data["genes"],
        "control": data["control_expr"],
        "baseline": data["baseline"],
        "mean_delta": data["mean_delta"],
    }


def engine_lists(eng, gene_set, texts):
    """The two lists `predict` gives the decoder for a set of samples. The
    engine's own function builds them, so nothing is worked out twice here."""
    samples = []
    for text in texts:
        up, down = engine.parse_output(text, gene_set)
        samples.append({"up": up, "down": down})
    return engine.consensus_lists(samples)


def cut_lists(eng, gene_set, texts, limit):
    """The engine's lists cut to `limit` genes a side: what `predict` gave the
    decoder up to 0.2.1, kept here to measure what the cut did."""
    up, down = engine_lists(eng, gene_set, texts)
    return up[:limit], down[:limit]


def shape_of(text, gene_set):
    """How many genes a sample lists, and how many of them are repeats."""
    words = text.split()
    signed = [t for t in words if t[:1] in ("+", "-")]
    up, down = parse_keep(text, gene_set)
    entries = [t[1:].upper() for t in signed if t[1:].upper() in gene_set]
    unique_up, unique_down = engine.parse_output(text, gene_set)
    seen, first_repeat = set(), None
    for position, gene in enumerate(entries):
        if gene in seen and first_repeat is None:
            first_repeat = position
        seen.add(gene)
    return {
        "words": len(words),
        "entries": len(entries),
        "entries_up": len(up),
        "entries_down": len(down),
        "not_in_panel": len(signed) - len(entries),
        "other_words": len(words) - len(signed),
        "unique": len(seen),
        "unique_up": len(unique_up),
        "unique_down": len(unique_down),
        "in_both_lists": len(set(up) & set(down)),
        "extra": len(entries) - len(seen),
        "extra_share": (len(entries) - len(seen)) / max(1, len(entries)),
        "first_repeat_at": first_repeat,
        "unique_in_first_half": len(set(entries[: len(entries) // 2])),
    }


def wrap(prompt):
    """The turn format `prepare` wraps a prompt in."""
    return f"<bos><|turn>user\n{prompt}<turn|>\n<|turn>model\n"


class Recorder:
    """Wraps the sampler chain `predict` builds and notes every token it returns."""

    def __init__(self, inner):
        self._inner = inner
        self.ids = []

    def __call__(self, logits):
        token = self._inner(logits)
        self.ids.append(int(token))
        return token


def generate_one(eng, text, seed, max_tokens):
    """One sample, taken exactly as `predict` takes one, with its raw text kept.

    The seed is the only addition; the app does not seed. It makes a run of
    this file's scripts come out the same again.
    """
    import time

    import mlx.core as mx
    generate, _, make_sampler = engine._load_mlx_lm()
    mx.random.seed(seed)
    sampler = Recorder(
        engine._HeartbeatSampler(
            make_sampler(temp=SAMPLING["temperature"], top_p=SAMPLING["top_p"], top_k=SAMPLING["top_k"]),
            lambda stage, message="": None,
        )
    )
    started = time.time()
    raw = generate(
        eng.model, eng.tokenizer, prompt=text, max_tokens=max_tokens, sampler=sampler, verbose=False
    )
    seconds = time.time() - started
    # mlx_lm samples one token ahead of the one it yields, so the last call of
    # the sampler produced a token that was never emitted.
    ids = sampler.ids[:-1]
    stop = bool(ids) and ids[-1] in eng.tokenizer.eos_token_ids
    end_of_turn = eng.tokenizer.convert_tokens_to_ids("<turn|>")
    return {
        "seed": seed,
        "seconds": round(seconds, 2),
        "tokens_generated": len(ids) - (1 if stop else 0),
        "ended_by_stop_token": stop,
        "end_of_turn_positions": [k for k, t in enumerate(ids) if t == end_of_turn],
        "token_ids": ids,
        "raw": raw,
    }


def _ranks(values):
    values = np.asarray(values, dtype=np.float64)
    order = np.argsort(values, kind="stable")
    ranks = np.empty(len(values), dtype=np.float64)
    ordered = values[order]
    i = 0
    while i < len(values):
        j = i
        while j + 1 < len(values) and ordered[j + 1] == ordered[i]:
            j += 1
        ranks[order[i : j + 1]] = (i + j) / 2 + 1
        i = j + 1
    return ranks


def pearson(a, b):
    a = np.asarray(a, dtype=np.float64)
    b = np.asarray(b, dtype=np.float64)
    if len(a) < 3 or a.std() == 0 or b.std() == 0:
        return float("nan")
    return float(np.corrcoef(a, b)[0, 1])


def spearman(a, b):
    """Rank correlation with ties given their average rank, as scipy gives it."""
    return pearson(_ranks(a), _ranks(b))


def clean(value):
    """The same structure with NaN replaced by None, which JSON has and NaN does not."""
    if isinstance(value, dict):
        return {k: clean(v) for k, v in value.items()}
    if isinstance(value, list):
        return [clean(v) for v in value]
    if isinstance(value, float) and value != value:
        return None
    return value
