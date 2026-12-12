"""Count the tokens of the five reference inputs as the engine tokenizes them,
and compare with what cellgemma-workbench counted for the same inputs.

The engine's prompt is also rebuilt here the way the model card builds it,
straight from the assets, and the two texts are compared. Two independent
implementations agreeing on the text and on four thousand-odd token ids means
the model is shown the same input in both.

Usage, from the repository root, with the engine's Python environment:
    python -I scripts/verify/prompt_parity.py

Writes validation/prompt_parity.json.
"""
import json
import os
import sys
from pathlib import Path

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import numpy as np  # noqa: E402

from verify_common import (  # noqa: E402
    CASES,
    DATA_DIR,
    MODEL_DIR,
    PUBLISHED_TOKENS,
    engine,
    load_engine,
    request_for,
)

# From the model card, word for word.
PREAMBLE = (
    "Examine how the single-cell sample, captured in 'Source:', responds "
    "transcriptionally to the perturbation under the stated experimental "
    "conditions. You are given the dataset-wide average prediction in 'Mean "
    "Global prediction:' and you need to predict the residual from that mean "
    "to the true final expression."
)


def perturbation_texts():
    """The five perturbation blocks as cellgemma-workbench's phase0_checks.py writes them."""
    with open(os.path.join(MODEL_DIR, "kg_sentences.json"), encoding="utf-8") as f:
        kg = {str(k).strip().upper(): str(v).strip() for k, v in json.load(f).items()}
    return [
        f"Drug name: Panobinostat\nDrug SMILES: {engine.PANOBINOSTAT_SMILES}\nConcentration: 0.5 uM",
        "Drug name: Dasatinib\nDrug SMILES: Cc1nc(Nc2ncc(s2)C(=O)Nc2c(C)cccc2Cl)cc(n1)N1CCN(CCO)CC1\n"
        "Concentration: 5 uM",
        f"Gene knockdown: {kg['MYC']}",
        kg["IFNG"],
        f"Gene knockdown: {kg['MYC']}\nGene knockdown: {kg['MAX']}",
    ]


def model_card_prompt(model_dir, dataset, perturbation):
    """The model card's `build_prompt` and turn wrapper, on the first control cell."""
    with open(os.path.join(model_dir, "controls_sample.json"), encoding="utf-8") as f:
        controls = json.load(f)[dataset]
    with open(os.path.join(model_dir, "decoders", dataset, "mean_delta_global.json"), encoding="utf-8") as f:
        deltas = {k.upper(): float(v) for k, v in json.load(f).items()}
    genes = [g.upper() for g in controls["genes"]]
    ctrl = np.array(controls["cells"][0]["expression"], dtype=np.float32)
    base = np.maximum(0.0, ctrl + np.array([deltas[g] for g in genes], dtype=np.float32))

    def top_genes(v):
        ranked = [genes[i] for i in np.argsort(v)[::-1] if v[i] > 0]
        return " ".join(ranked[:1000])

    return (
        f"<bos><|turn>user\n{PREAMBLE}\n\n{perturbation}\n\n"
        f"Source: {top_genes(ctrl)}\n\n"
        f"Mean Global prediction: {top_genes(base)}\n"
        "Target: <turn|>\n<|turn>model\n"
    )


def main():
    import mlx_lm
    import tokenizers
    import transformers
    from mlx_lm.utils import load_tokenizer

    eng = load_engine()
    engine_tokenizer = load_tokenizer(Path(MODEL_DIR))
    hf_tokenizer = transformers.AutoTokenizer.from_pretrained(MODEL_DIR)

    rows = []
    for i, ((name, _), published, perturbation) in enumerate(zip(CASES, PUBLISHED_TOKENS, perturbation_texts())):
        prep = eng.prepare(request_for(i))
        reference = model_card_prompt(MODEL_DIR, prep.dataset, perturbation)
        ids_engine = engine_tokenizer.encode(prep.text)
        ids_hf = hf_tokenizer(prep.text, add_special_tokens=False)["input_ids"]
        row = {
            "id": name,
            "dataset": prep.dataset,
            "perturbation_text": prep.spec.text,
            "text_matches_model_card": prep.text == reference,
            "tokens_engine_tokenizer": len(ids_engine),
            "tokens_hf_tokenizer": len(ids_hf),
            "tokens_published": published,
            "ids_engine_equal_hf": ids_engine == ids_hf,
        }
        row["ok"] = row["text_matches_model_card"] and row["ids_engine_equal_hf"] and len(ids_hf) == published
        rows.append(row)
        print(
            f"[{'OK ' if row['ok'] else 'BAD'}] {name}: engine {len(ids_engine)}, Hugging Face {len(ids_hf)}, "
            f"published {published}; text as in the model card: {row['text_matches_model_card']}; "
            f"same ids: {row['ids_engine_equal_hf']}",
            flush=True,
        )

    out = {
        "purpose": "Token counts of the five reference inputs (docs/validation.md)",
        "versions": {
            "mlx_lm": mlx_lm.__version__,
            "transformers": transformers.__version__,
            "tokenizers": tokenizers.__version__,
        },
        "published_by": "cellgemma-workbench b872fc7, scripts/PARITY.md (Hugging Face tokenizer)",
        "rows": rows,
        "all_ok": all(r["ok"] for r in rows),
    }
    path = os.path.join(DATA_DIR, "prompt_parity.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print("PROMPT PARITY:", "PASS" if out["all_ok"] else "FAIL", f"({path})", flush=True)


if __name__ == "__main__":
    main()
