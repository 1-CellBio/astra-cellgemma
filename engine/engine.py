"""CellGemma MLX 4-bit prediction engine.

Two modes:
  * one-shot:  engine.py --model ... --out result.json
  * resident:  engine.py --serve --model ... --assets ...
               JSON lines over stdin/stdout; the model is loaded once.

A third entry point shares the resident protocol but never loads the model:
  * prepare:   engine.py --serve --prepare --model ...
               turns single-cell files into baseline tables (prepare.py).
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import re
import sys
import time

_T0 = time.time()
from collections import defaultdict
from dataclasses import dataclass

import numpy as np
from safetensors.numpy import load_file

_IMPORT_DONE = time.time()
print(f"[engine] imports done in {_IMPORT_DONE - _T0:.1f}s", file=sys.stderr, flush=True)

PREAMBLE = (
    "Examine how the single-cell sample, captured in 'Source:', responds "
    "transcriptionally to the perturbation under the stated experimental "
    "conditions. You are given the dataset-wide average prediction in 'Mean "
    "Global prediction:' and you need to predict the residual from that mean "
    "to the true final expression."
)

DECODER_ORDER = [
    "tahoe",
    "k562",
    "l1000",
    "sciplex",
    "emeraldbay",
    "rpe1",
    "hepg2",
    "jurkat",
    "norman",
    "vcc",
    "parse",
    "dong",
    "tisch",
]

DECODER_METADATA: dict[str, dict[str, str]] = {
    "tahoe": {"cell_line": "A549", "perturbation_type": "drug", "context_group": "cell_lines"},
    "l1000": {"cell_line": "Multi-Line", "perturbation_type": "drug", "context_group": "cell_lines"},
    "sciplex": {"cell_line": "A549 / K562 / MCF7", "perturbation_type": "drug", "context_group": "cell_lines"},
    "emeraldbay": {"cell_line": "Cancer Lines", "perturbation_type": "drug", "context_group": "cell_lines"},
    "k562": {"cell_line": "K562", "perturbation_type": "gene", "context_group": "cell_lines"},
    "rpe1": {"cell_line": "RPE1", "perturbation_type": "gene", "context_group": "cell_lines"},
    "hepg2": {"cell_line": "HepG2", "perturbation_type": "gene", "context_group": "cell_lines"},
    "jurkat": {"cell_line": "Jurkat", "perturbation_type": "gene", "context_group": "cell_lines"},
    "norman": {"cell_line": "K562 (CRISPRa)", "perturbation_type": "gene", "context_group": "cell_lines"},
    "vcc": {"cell_line": "H1 hESC", "perturbation_type": "gene", "context_group": "cell_lines"},
    "parse": {"cell_line": "Human PBMC", "perturbation_type": "cytokine", "context_group": "primary_cells"},
    "dong": {"cell_line": "Primary Immune", "perturbation_type": "cytokine", "context_group": "primary_cells"},
    "tisch": {"cell_line": "Patient Tumors (TME)", "perturbation_type": "clinical", "context_group": "clinical_tme"},
}

GENE_ASSAYS = {k for k, v in DECODER_METADATA.items() if v["perturbation_type"] == "gene"}

CYTOKINE_ALIAS_MAP: dict[str, str] = {
    "INTERFERON-GAMMA": "IFNG",
    "INTERFERON GAMMA": "IFNG",
    "IFN-GAMMA": "IFNG",
    "IFN-Γ": "IFNG",
    "IFNG": "IFNG",
    "INTERFERON-BETA": "IFNB1",
    "INTERFERON BETA": "IFNB1",
    "IFN-BETA": "IFNB1",
    "IFN-Β": "IFNB1",
    "IFNB": "IFNB1",
    "IFNB1": "IFNB1",
    "INTERFERON-ALPHA": "IFNA1",
    "IFN-ALPHA": "IFNA1",
    "IFNA1": "IFNA1",
    "TNF-ALPHA": "TNF",
    "TNF ALPHA": "TNF",
    "TNF-Α": "TNF",
    "TNFA": "TNF",
    "TNF": "TNF",
    "IL-6": "IL6",
    "IL6": "IL6",
    "IL-1BETA": "IL1B",
    "IL-1B": "IL1B",
    "IL-1Β": "IL1B",
    "IL1B": "IL1B",
    "IL-2": "IL2",
    "IL2": "IL2",
    "IL-4": "IL4",
    "IL4": "IL4",
    "IL-10": "IL10",
    "IL10": "IL10",
    "TGF-BETA1": "TGFB1",
    "TGF-Β1": "TGFB1",
    "TGF-BETA": "TGFB1",
    "TGFB1": "TGFB1",
    "GM-CSF": "CSF2",
    "CSF2": "CSF2",
}

# The only compound whose structure is bundled: it keeps the out-of-the-box
# Panobinostat demo working when `smiles` is omitted.
PANOBINOSTAT_SMILES = "Cc1[nH]c2ccccc2c1CCNCc1ccc(/C=C/C(=O)NO)cc1"


def _parse_gene_list(raw: str) -> list[str]:
    """Split comma/plus/semicolon/whitespace-separated gene symbols cleanly while preserving order."""
    seen: set[str] = set()
    genes: list[str] = []
    for token in re.split(r"[,+;\s]+", raw.strip().upper()):
        if token and token not in seen:
            seen.add(token)
            genes.append(token)
    return genes


HEADER_FIRST_CELL_TOKENS = {
    "",
    "gene",
    "genes",
    "symbol",
    "gene_symbol",
    "feature",
    "id",
    "unnamed: 0",
}

PROTOCOL_OUT = sys.stdout


def _load_mlx_lm():
    from mlx_lm import generate, load
    from mlx_lm.sample_utils import make_sampler

    return generate, load, make_sampler


def emit(payload: dict) -> None:
    PROTOCOL_OUT.write(json.dumps(payload, ensure_ascii=False) + "\n")
    PROTOCOL_OUT.flush()


def println_progress(stage: str, message: str = "") -> None:
    print(f"PROGRESS|{stage}|{message}", flush=True)


def top_genes(values: np.ndarray, genes: list[str], k: int = 1000) -> list[str]:
    order = np.argsort(values)[::-1]
    return [genes[i] for i in order if values[i] > 0][:k]


def parse_output(text: str, gene_set: set[str]) -> tuple[list[str], list[str]]:
    up, down, seen = [], [], set()
    for token in text.split():
        if token[:1] not in ("+", "-"):
            continue
        gene = token[1:].upper()
        if gene in gene_set and gene not in seen:
            seen.add(gene)
            (up if token[0] == "+" else down).append(gene)
    return up, down


def aggregate_scores(samples: list[dict]) -> dict[str, float]:
    if not samples:
        return {}
    scores: dict[str, float] = defaultdict(float)
    for s in samples:
        for rank, g in enumerate(s["up"]):
            scores[g] += 1.0 / (rank + 1)
        for rank, g in enumerate(s["down"]):
            scores[g] -= 1.0 / (rank + 1)
    return {g: v / len(samples) for g, v in scores.items()}


def consensus_lists(samples: list[dict]) -> tuple[list[str], list[str]]:
    """What the decoder is given: every gene the samples listed, each on the side
    the samples together put it, strongest first.

    Nothing is cut. The model card's reference gives the decoder every gene a
    sample listed, and a list cut to its first 100 moves the decoded fold
    changes a long way, for the worse where it can be checked against measured
    data (docs/validation.md).
    """
    return ranked_sides(aggregate_scores(samples))


def ranked_sides(scores: dict[str, float]) -> tuple[list[str], list[str]]:
    """Genes with a positive score by falling score, then genes with a negative one by rising score."""
    up = sorted([g for g, v in scores.items() if v > 0], key=lambda g: -scores[g])
    down = sorted([g for g, v in scores.items() if v < 0], key=lambda g: scores[g])
    return up, down


# The host treats 180 s without any engine message as a hung engine, so a long
# sample must report progress on its own. mlx_lm calls the sampler once per
# generated token, which makes it a reliable per-token hook.
SAMPLER_HEARTBEAT_SECONDS = 10.0


class _HeartbeatSampler:
    """Forwards every call to the real sampler unchanged and reports progress while
    a sample runs. Sampling logic and parameters are untouched."""

    def __init__(self, sampler, progress, interval: float = SAMPLER_HEARTBEAT_SECONDS):
        self._sampler = sampler
        self._progress = progress
        self._interval = interval
        self._started = time.time()
        self._last = self._started
        self._tokens = 0

    def __call__(self, logits):
        now = time.time()
        if now - self._last >= self._interval:
            self._last = now
            elapsed = max(now - self._started, 1e-6)
            self._progress(
                "heartbeat",
                f"生成中 · 已完成 {self._tokens} tokens · {self._tokens / elapsed:.1f} tok/s",
            )
        self._tokens += 1
        return self._sampler(logits)


def _round6(values: np.ndarray) -> list[float]:
    """Round a vector exactly like ``make_row`` so rows and the full profile agree."""
    return [round(float(v), 6) for v in values]


@dataclass
class PerturbationSpec:
    """Perturbation block of the prompt plus the echo fields kept in the result."""

    type: str
    text: str
    label: str
    target_gene: str = ""
    drug: str = ""
    smiles: str = ""
    concentration: str = ""


@dataclass
class PreparedRequest:
    """Everything `predict` needs once a request is validated."""

    dataset: str
    samples: int
    max_tokens: int
    temperature: float
    cell_index: int
    use_control_mean: bool
    control: dict
    control_expr: np.ndarray
    control_cell_id: str
    input_file: str
    input_matched: int
    input_total: int
    spec: PerturbationSpec
    mean_delta: np.ndarray
    baseline: np.ndarray
    source_genes: list
    mean_genes: list
    text: str
    prompt_preview: str


class CellGemmaEngine:
    def __init__(self, model_dir: str, assets_dir: str):
        self.model_dir = model_dir
        self.assets_dir = assets_dir or model_dir
        self.model = None
        self.tokenizer = None
        self.datasets: dict[str, dict] = {}
        self.decoders: dict[str, dict] = {}
        self._controls: dict | None = None
        self._kg: dict[str, str] | None = None

    def load_model(self) -> float:
        t0 = time.time()
        _, load, _ = _load_mlx_lm()
        self.model, self.tokenizer = load(self.model_dir)
        return time.time() - t0

    def controls(self) -> dict:
        if self._controls is None:
            with open(os.path.join(self.assets_dir, "controls_sample.json"), encoding="utf-8") as f:
                self._controls = json.load(f)
        return self._controls

    def kg_sentences(self) -> dict[str, str] | None:
        if self._kg is None:
            kg_path = os.path.join(self.assets_dir, "kg_sentences.json")
            if not os.path.isfile(kg_path):
                return None
            with open(kg_path, encoding="utf-8") as f:
                raw = json.load(f)
            self._kg = {str(k).strip().upper(): str(v) for k, v in raw.items()}
        return self._kg

    def available_decoder_names(self) -> list[str]:
        decoders_root = os.path.join(self.assets_dir, "decoders")
        found: list[str] = []
        if os.path.isdir(decoders_root):
            for entry in os.listdir(decoders_root):
                sub = os.path.join(decoders_root, entry)
                if (
                    os.path.isdir(sub)
                    and os.path.isfile(os.path.join(sub, "mean_delta_global.json"))
                    and os.path.isfile(os.path.join(sub, "model.safetensors"))
                ):
                    found.append(entry)
        order_idx = {name: i for i, name in enumerate(DECODER_ORDER)}
        return sorted(found, key=lambda name: (order_idx.get(name, 999), name))

    def assay_list(self) -> list[dict]:
        controls = self.controls()
        names = self.available_decoder_names() or list(controls.keys())
        items: list[dict] = []
        for name in names:
            meta = DECODER_METADATA.get(name, {})
            control = controls.get(name)
            if control is not None:
                cells = control.get("cells") or []
                n_genes = len(control.get("genes", []))
                n_cells = len(cells)
                sample_cells = [
                    {
                        "index": i,
                        "cell_id": str(cell.get("cell_id") or f"cell_{i}"),
                        "n_expressed": int(sum(1 for x in cell.get("expression", []) if x > 0)),
                        "top_genes": str(cell.get("prompt_sentence", "")).split()[:4],
                    }
                    for i, cell in enumerate(cells[:30])
                ]
                cell_line = control.get("cell_line") or meta.get("cell_line", "")
            else:
                md_path = os.path.join(self.assets_dir, "decoders", name, "mean_delta_global.json")
                with open(md_path, encoding="utf-8") as f:
                    n_genes = len(json.load(f))
                n_cells = 0
                sample_cells = []
                cell_line = meta.get("cell_line", name)

            items.append(
                {
                    "id": name,
                    "cell_line": cell_line,
                    "context_group": meta.get("context_group", "cell_lines"),
                    "perturbation_type": meta.get("perturbation_type", "drug"),
                    "n_genes": n_genes,
                    "n_cells": n_cells,
                    "has_controls": n_cells > 0,
                    "sample_cells": sample_cells,
                }
            )
        return items

    def dataset(self, name: str) -> dict:
        if name in self.datasets:
            return self.datasets[name]
        controls = self.controls()
        mean_delta_path = os.path.join(self.assets_dir, "decoders", name, "mean_delta_global.json")
        if name not in controls and not os.path.isfile(mean_delta_path):
            raise ValueError(f"dataset {name!r} is not in controls_sample.json or decoders/")

        with open(mean_delta_path, encoding="utf-8") as f:
            mean_delta_raw = json.load(f)
        mean_delta_upper = {str(k).upper(): float(v) for k, v in mean_delta_raw.items()}

        if name in controls:
            control = controls[name]
            cells = control.get("cells") or []
            if not cells:
                raise ValueError(f"dataset {name!r} has no control cells")
            genes = [g.upper() for g in control["genes"]]
            control_expr = np.asarray(cells[0]["expression"], dtype=np.float32)
            control_mean = np.mean(
                np.asarray([cell["expression"] for cell in cells], dtype=np.float32),
                axis=0,
            )
        else:
            meta = DECODER_METADATA.get(name, {})
            control = {
                "cell_line": meta.get("cell_line", name),
                "genes": sorted(mean_delta_upper.keys()),
                "cells": [],
            }
            genes = control["genes"]
            control_expr = np.zeros(len(genes), dtype=np.float32)
            control_mean = np.zeros(len(genes), dtype=np.float32)

        mean_delta = np.asarray([mean_delta_upper.get(g, 0.0) for g in genes], dtype=np.float32)
        baseline = np.maximum(0.0, control_expr + mean_delta)
        data = {
            "control": control,
            "genes": genes,
            "gene_set": set(genes),
            "control_expr": control_expr,
            "control_mean": control_mean,
            "mean_delta": mean_delta,
            "baseline": baseline,
            "source_genes": top_genes(control_expr, genes),
            "mean_genes": top_genes(baseline, genes),
        }
        self.datasets[name] = data
        return data

    def load_decoder_weights(self, name: str) -> dict:
        if name not in self.decoders:
            path = os.path.join(self.assets_dir, "decoders", name, "model.safetensors")
            self.decoders[name] = load_file(path)
        return self.decoders[name]

    def load_expression(self, path: str, data: dict) -> tuple[np.ndarray, int, int]:
        """把用户上传的 CSV/TSV 映射到 assay 基因面板。

        支持两种布局：
          * gene,expression —— 每行一个基因（多列数值时取均值）
          * 基因 × 细胞矩阵 —— 首列为基因名，数值列取均值
        未匹配到的基因用该 assay 的 control 均值填充。
        """
        if not os.path.isfile(path):
            raise ValueError(f"找不到上传文件: {path}")
        with open(path, "r", encoding="utf-8-sig", newline="") as f:
            preview = f.read(8192)
            f.seek(0)
            delimiter = "\t" if preview.count("\t") > preview.count(",") else ","
            rows = [row for row in csv.reader(f, delimiter=delimiter) if any(c.strip() for c in row)]
        if not rows:
            raise ValueError("上传文件为空")

        def to_float(value: str) -> float | None:
            try:
                v = float(value)
            except (TypeError, ValueError):
                return None
            return v if np.isfinite(v) else None

        first = rows[0]
        header_like = len(first) > 1 and (
            all(to_float(c) is None for c in first[1:])
            or first[0].strip().lower() in HEADER_FIRST_CELL_TOKENS
        )
        body = rows[1:] if header_like else rows

        gene_to_idx = {g: i for i, g in enumerate(data["genes"])}
        sums: dict[int, float] = {}
        counts: dict[int, int] = {}
        seen_input_genes: set[str] = set()
        for row in body:
            if len(row) < 2:
                continue
            gene = row[0].strip().upper()
            if not gene:
                continue
            values = [v for v in (to_float(c) for c in row[1:]) if v is not None]
            if not values:
                continue
            seen_input_genes.add(gene)
            idx = gene_to_idx.get(gene)
            if idx is None:
                continue
            sums[idx] = sums.get(idx, 0.0) + float(np.mean(values))
            counts[idx] = counts.get(idx, 0) + 1

        matched = len(sums)
        total = len(seen_input_genes)
        if matched < 200:
            raise ValueError(
                f"上传文件只匹配到 {matched} 个基因（assay 面板 {len(data['genes'])} 个）；"
                "请确认基因名（symbol）与所选 assay 一致。"
            )
        expr = data["control_mean"].copy()
        for idx, value in sums.items():
            expr[idx] = value / counts[idx]
        return expr, matched, total

    def decoder_delta(
        self, name: str, data: dict, up: list[str], down: list[str]
    ) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
        weights = self.load_decoder_weights(name)
        gene_to_idx = {g: i for i, g in enumerate(data["genes"])}
        feats, ctrl_vals, idxs = [], [], []
        for is_up, glist in ((1.0, up), (0.0, down)):
            for rank, g in enumerate(glist):
                if g not in gene_to_idx:
                    continue
                feats.append([is_up, float(rank), float(len(up)), float(len(down))]
                             + [0.0] * 7 + [1.0])
                ctrl_vals.append(float(data["baseline"][gene_to_idx[g]]))
                idxs.append(gene_to_idx[g])

        residual = np.zeros_like(data["baseline"], dtype=np.float32)
        if feats:
            x = np.asarray(feats, dtype=np.float32)
            c = np.asarray(ctrl_vals, dtype=np.float32).reshape(-1, 1)
            x = np.concatenate([x, c], axis=1)
            h = (x - weights["mlp.0.running_mean"]) / np.sqrt(weights["mlp.0.running_var"] + 1e-5)
            h = h * weights["mlp.0.weight"] + weights["mlp.0.bias"]
            for li in (1, 3, 5):
                h = np.maximum(0.0, h @ weights[f"mlp.{li}.weight"].T + weights[f"mlp.{li}.bias"])
            out = h @ weights["mlp.7.weight"].T + weights["mlp.7.bias"]
            ctrl_safe = c - np.where(out >= 0, 1e-6, -1e-6)
            exp_term = np.clip(out / ctrl_safe, None, 88.0)
            neg_delta = ctrl_safe * (np.exp(exp_term) - 1.0)
            delta = np.where(out > 0, out, neg_delta) + 1e-6
            residual[idxs] = delta.flatten()
        predicted_expr = np.maximum(0.0, data["baseline"] + residual)
        total_lfc = predicted_expr - data["control"]
        return residual, predicted_expr, total_lfc

    def _build_perturbation(self, ptype: str, request: dict) -> PerturbationSpec:
        """Build the perturbation block. A missing argument is an error, never a default."""
        if ptype == "gene":
            genes = _parse_gene_list(str(request.get("target_gene") or ""))
            if not genes:
                raise ValueError("基因敲低模式需要提供目标基因 symbol（target_gene）")
            kg = self.kg_sentences()
            if kg is not None:
                missing = [g for g in genes if g not in kg]
                if missing:
                    raise ValueError(
                        f"基因 {', '.join(missing)} 不在知识图谱词表 (kg_sentences.json) 中"
                    )
                perturbation = "\n".join(f"Gene knockdown: {kg[g].strip()}" for g in genes)
            else:
                perturbation = "\n".join(f"Gene knockdown: {g}" for g in genes)
            return PerturbationSpec(
                type=ptype,
                text=perturbation,
                label=" + ".join(genes),
                target_gene=", ".join(genes),
            )

        if ptype == "cytokine":
            raw_name = str(request.get("custom_perturbation") or "").strip()
            if not raw_name:
                raise ValueError(
                    "细胞因子模式需要提供 custom_perturbation（细胞因子名称或 HGNC 基因名，如 IFNG、TNF、IL6）"
                )
            upper_name = raw_name.upper()
            resolved_sym = CYTOKINE_ALIAS_MAP.get(upper_name, upper_name)
            concentration = str(request.get("concentration") or "").strip()
            kg = self.kg_sentences()
            if kg is not None and resolved_sym in kg:
                return PerturbationSpec(
                    type=ptype, text=kg[resolved_sym].strip(), label=resolved_sym, concentration=concentration
                )
            return PerturbationSpec(type=ptype, text=raw_name, label=raw_name, concentration=concentration)

        if ptype == "clinical":
            custom_name = str(request.get("custom_perturbation") or "").strip()
            if not custom_name:
                raise ValueError("临床治疗模式需要提供干预方案名称（custom_perturbation）")
            return PerturbationSpec(type=ptype, text=custom_name, label=custom_name)

        drug = str(request.get("drug") or "").strip()
        smiles = str(request.get("smiles") or "").strip()
        concentration = str(
            request.get("concentration") if request.get("concentration") is not None else "0.5"
        ).strip()
        if not drug and not smiles:
            raise ValueError("药物扰动模式需要提供药物名称（drug）或 SMILES（smiles）")
        if not drug:
            raise ValueError("药物扰动模式需要提供药物名称（drug）")
        if not smiles:
            if drug.casefold() != "panobinostat":
                raise ValueError(
                    f"药物 \"{drug}\" 未提供 SMILES（smiles）；"
                    "只有 Panobinostat 在省略 smiles 时使用内置结构。"
                )
            smiles = PANOBINOSTAT_SMILES
        perturbation = (
            f"Drug name: {drug}\n"
            f"Drug SMILES: {smiles}\n"
            f"Concentration: {concentration} uM"
        )
        return PerturbationSpec(
            type=ptype, text=perturbation, label=drug, drug=drug, smiles=smiles, concentration=concentration
        )

    def prepare(self, request: dict) -> PreparedRequest:
        """Validate a request and build its prompt. Never loads or touches the model."""
        dataset = str(request.get("dataset") or "tahoe")
        samples_n = int(request.get("samples", 3))
        if not (1 <= samples_n <= 20):
            raise ValueError(f"samples 必须在 1 到 20 之间（当前为 {samples_n}）")
        max_tokens = int(request.get("max_tokens", 512))
        if not (64 <= max_tokens <= 8192):
            raise ValueError(f"max_tokens 必须在 64 到 8192 之间（当前为 {max_tokens}）")
        temperature = float(request.get("temperature", 0.7))
        if not np.isfinite(temperature) or not (0.0 <= temperature <= 2.0):
            raise ValueError(f"temperature 必须在 0.0 到 2.0 之间（当前为 {temperature}）")
        cell_index = int(request.get("cell_index", 0))
        use_control_mean = bool(request.get("use_control_mean", False))
        data = self.dataset(dataset)

        control = data["control"]
        cells = control.get("cells") or []
        input_file = str(request.get("input_file") or "")
        input_matched = 0
        input_total = 0
        if input_file:
            control_expr, input_matched, input_total = self.load_expression(input_file, data)
            control_cell_id = os.path.basename(input_file)
        elif not cells:
            raise ValueError(
                f"Assay {dataset!r} 没有内置对照细胞，请先上传表达矩阵 CSV/TSV 文件（或选择含内置对照的 tahoe / k562）"
            )
        elif use_control_mean:
            control_expr = data["control_mean"].copy()
            control_cell_id = f"pseudobulk_mean_{len(cells)}"
        else:
            if not (0 <= cell_index < len(cells)):
                raise ValueError(
                    f"cell_index {cell_index} 超出范围（可用细胞数：{len(cells)}）"
                )
            cell = cells[cell_index]
            control_expr = np.asarray(cell["expression"], dtype=np.float32)
            control_cell_id = str(cell.get("cell_id") or f"cell_{cell_index}")

        mean_delta = data["mean_delta"]
        baseline = np.maximum(0.0, control_expr + mean_delta)
        source_genes = top_genes(control_expr, data["genes"])
        if not source_genes:
            raise ValueError("输入表达谱中没有正值基因，无法构建有效模型上下文")
        mean_genes = top_genes(baseline, data["genes"])

        default_ptype = DECODER_METADATA.get(dataset, {}).get("perturbation_type", "drug")
        perturbation_type = str(request.get("perturbation_type") or default_ptype).strip().lower()
        if perturbation_type not in ("drug", "gene", "cytokine", "clinical"):
            raise ValueError(f"不支持的扰动类型: {perturbation_type!r}")
        spec = self._build_perturbation(perturbation_type, request)

        prompt = (
            f"{PREAMBLE}\n\n{spec.text}\n\n"
            f"Source: {' '.join(source_genes)}\n\n"
            f"Mean Global prediction: {' '.join(mean_genes)}\n"
            "Target: "
        )
        text = f"<bos><|turn>user\n{prompt}<turn|>\n<|turn>model\n"

        pert_preview = spec.text if len(spec.text) <= 450 else spec.text[:447].rstrip() + "…"
        source_preview = " ".join(source_genes[:15]) + (" …" if len(source_genes) > 15 else "")
        mean_preview = " ".join(mean_genes[:15]) + (" …" if len(mean_genes) > 15 else "")
        prompt_preview = (
            f"{PREAMBLE}\n\n{pert_preview}\n\n"
            f"Source: {source_preview} ({len(source_genes)} genes)\n\n"
            f"Mean Global prediction: {mean_preview} ({len(mean_genes)} genes)\n"
            "Target: "
        )
        return PreparedRequest(
            dataset=dataset,
            samples=samples_n,
            max_tokens=max_tokens,
            temperature=temperature,
            cell_index=cell_index,
            use_control_mean=use_control_mean,
            control=control,
            control_expr=control_expr,
            control_cell_id=control_cell_id,
            input_file=input_file,
            input_matched=input_matched,
            input_total=input_total,
            spec=spec,
            mean_delta=mean_delta,
            baseline=baseline,
            source_genes=source_genes,
            mean_genes=mean_genes,
            text=text,
            prompt_preview=prompt_preview,
        )

    def predict(self, request: dict, progress) -> dict:
        prep = self.prepare(request)
        spec = prep.spec
        data = self.dataset(prep.dataset)
        control_expr = prep.control_expr
        mean_delta = prep.mean_delta
        baseline = prep.baseline

        generate, _, make_sampler = _load_mlx_lm()
        samples = []
        for i in range(prep.samples):
            progress("sampling", f"{i + 1}/{prep.samples}")
            sampler = _HeartbeatSampler(
                make_sampler(temp=prep.temperature, top_p=0.95, top_k=64),
                progress,
            )
            t0 = time.time()
            raw = generate(
                self.model, self.tokenizer, prompt=prep.text, max_tokens=prep.max_tokens,
                sampler=sampler, verbose=False,
            )
            up, down = parse_output(raw, data["gene_set"])
            sample_tokens = [f"+{g}" for g in up[:100]] + [f"-{g}" for g in down[:100]]
            samples.append({
                "up": up,
                "down": down,
                "tokens": sample_tokens,
                "seconds": time.time() - t0,
            })
            progress("sample_done", f"{i + 1}/{prep.samples}|up={len(up)}|down={len(down)}|{samples[-1]['seconds']:.1f}s")

        progress("decoding", "aggregating samples and running decoder")
        scores = aggregate_scores(samples)
        up, down = ranked_sides(scores)
        basis = {
            "genes": data["genes"],
            "control": control_expr,
            "baseline": baseline,
            "mean_delta": mean_delta,
        }
        residual, predicted_expr, total_lfc = self.decoder_delta(prep.dataset, basis, up, down)

        def make_row(idx: int) -> dict:
            gene = data["genes"][idx]
            return {
                "gene": gene,
                "score": round(float(scores.get(gene, 0.0)), 6),
                "control": round(float(control_expr[idx]), 6),
                "mean_delta": round(float(mean_delta[idx]), 6),
                "residual": round(float(residual[idx]), 6),
                "lfc": round(float(total_lfc[idx]), 6),
                "baseline": round(float(baseline[idx]), 6),
                "predicted": round(float(predicted_expr[idx]), 6),
            }

        order_up = np.argsort(total_lfc)[::-1]
        order_down = np.argsort(total_lfc)
        top_up = [make_row(int(i)) for i in order_up if total_lfc[i] > 0][:30]
        top_down = [make_row(int(i)) for i in order_down if total_lfc[i] < 0][:30]

        changed = np.where(residual != 0)[0]
        if len(changed) > 200:
            changed = changed[np.argsort(np.abs(residual[changed]))[::-1][:200]]
        scatter = [make_row(int(i)) for i in changed]

        stage1_tokens = [f"+{g}" for g in up[:50]] + [f"-{g}" for g in down[:50]]
        per_sample_tokens = [s["tokens"][:200] for s in samples]

        progress("done", "result ready")
        # Whole-panel values for every gene; the host strips this into a sidecar
        # file so the main result keeps its existing shape. `score` is 0 for a
        # gene the model did not emit, exactly as in the cached rows: that is
        # what tells a reader that a gene's lfc is only the average response.
        full_profile = {
            "genes": data["genes"],
            "control": _round6(control_expr),
            "mean_delta": _round6(mean_delta),
            "baseline": _round6(baseline),
            "residual": _round6(residual),
            "predicted": _round6(predicted_expr),
            "lfc": _round6(total_lfc),
            "score": [round(float(scores.get(gene, 0.0)), 6) for gene in data["genes"]],
        }
        result = {
            "model": "cellgemma-mlx-4bit",
            "dataset": prep.dataset,
            "cell_line": prep.control.get("cell_line", ""),
            "cell_index": prep.cell_index,
            "control_cell_id": prep.control_cell_id,
            "use_control_mean": prep.use_control_mean,
            "perturbation_type": spec.type,
            "perturbation": spec.label,
            "samples": prep.samples,
            "temperature": round(prep.temperature, 3),
            "max_tokens": prep.max_tokens,
            "elapsed_seconds": round(sum(s["seconds"] for s in samples), 2),
            "n_up": len(up),
            "n_down": len(down),
            # Which genes the decoder was given, so that a result can be told
            # from one made when the lists were cut to their first 100.
            "decoder_input": "full_ranking",
            "input_file": os.path.basename(prep.input_file) if prep.input_file else "",
            "input_genes_matched": prep.input_matched,
            "input_genes_total": prep.input_total,
            "prompt_preview": prep.prompt_preview,
            "stage1_tokens": stage1_tokens,
            "per_sample_tokens": per_sample_tokens,
            "top_up": top_up,
            "top_down": top_down,
            "scatter": scatter,
            "sample_counts": [
                {"up": len(s["up"]), "down": len(s["down"]), "seconds": round(s["seconds"], 2)}
                for s in samples
            ],
            "full_profile": full_profile,
        }
        if spec.type == "gene":
            result["target_gene"] = spec.target_gene
        elif spec.type == "drug":
            result["concentration"] = spec.concentration
            result["smiles"] = spec.smiles
        elif spec.concentration:
            result["concentration"] = spec.concentration
        return result


def run_oneshot(args: argparse.Namespace) -> int:
    engine = CellGemmaEngine(args.model, args.assets or args.model)
    engine.load_model()
    request = {
        "dataset": args.dataset,
        "samples": args.samples,
        "max_tokens": args.max_tokens,
        "temperature": args.temperature,
        "cell_index": args.cell_index,
        "use_control_mean": args.use_control_mean,
        "perturbation_type": args.perturbation_type,
        "target_gene": args.target_gene,
        "custom_perturbation": args.custom_perturbation,
        "drug": args.drug,
        "smiles": args.smiles,
        "concentration": args.concentration,
        "input_file": args.input_file,
    }
    result = engine.predict(request, println_progress)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False)
    print(f"RESULT_READY|{args.out}", flush=True)
    return 0


def run_serve(args: argparse.Namespace) -> int:
    global PROTOCOL_OUT
    PROTOCOL_OUT = sys.stdout
    sys.stdout = sys.stderr  # keep the protocol channel clean

    engine = CellGemmaEngine(args.model, args.assets or args.model)
    load_seconds = engine.load_model()
    controls = engine.controls()
    warmup_name = "tahoe" if "tahoe" in controls else next(iter(controls), None)
    if warmup_name:
        engine.dataset(warmup_name)
    emit(
        {
            "type": "ready",
            "pid": os.getpid(),
            "model_load_seconds": round(load_seconds, 2),
            "assays": engine.assay_list(),
        }
    )

    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            request = json.loads(line)
        except Exception as exc:
            emit({"type": "error", "id": None, "message": f"bad json: {exc}"})
            continue
        if request.get("type") == "shutdown":
            break
        request_id = request.get("id")
        try:
            def progress(stage: str, message: str = "") -> None:
                emit({"type": "progress", "id": request_id, "stage": stage, "message": message})

            result = engine.predict(request, progress)
            emit({"type": "result", "id": request_id, "data": result})
        except Exception as exc:
            emit({"type": "error", "id": request_id, "message": f"{type(exc).__name__}: {exc}"})
    return 0


def run_prepare_serve(args: argparse.Namespace) -> int:
    """Serve data preparation over the resident protocol, with no model in memory."""
    global PROTOCOL_OUT
    PROTOCOL_OUT = sys.stdout
    sys.stdout = sys.stderr  # keep the protocol channel clean

    import prepare  # only this sidecar needs HDF5

    emit(
        {
            "type": "ready",
            "pid": os.getpid(),
            "prepare": True,
            "datasets": prepare.dataset_list(args.model),
        }
    )

    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            request = json.loads(line)
        except Exception as exc:
            emit({"type": "error", "id": None, "message": f"bad json: {exc}"})
            continue
        if request.get("type") == "shutdown":
            break
        request_id = request.get("id")
        # What the user is told follows the language of the request, and only
        # of that request: the next one, from somewhere else, sets it anew.
        prepare.set_language(request.get("lang"))
        try:
            def progress(stage: str, message: str = "", fraction: float | None = None) -> None:
                emit(
                    {
                        "type": "progress",
                        "id": request_id,
                        "stage": stage,
                        "message": message,
                        "fraction": fraction,
                    }
                )

            kind = request.get("type")
            if kind == "inspect":
                data = prepare.inspect(request.get("path") or "")
            elif kind == "convert":
                data = prepare.convert(request.get("params") or {}, args.model, progress)
            else:
                raise prepare.PrepareError("不认识的请求类型: {kind}", kind=kind)
            emit({"type": "result", "id": request_id, "data": data})
        except Exception as exc:
            emit({"type": "error", "id": request_id, "message": prepare.friendly_error(exc)})
    return 0


def build_arg_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser()
    parser.add_argument("--model", required=True)
    parser.add_argument("--assets", default="")
    parser.add_argument("--dataset", default="tahoe")
    parser.add_argument("--cell-index", type=int, default=0)
    parser.add_argument("--use-control-mean", action="store_true")
    parser.add_argument("--perturbation-type", default="")
    parser.add_argument("--target-gene", default="")
    parser.add_argument("--custom-perturbation", default="")
    parser.add_argument("--drug", default="Panobinostat")
    # No SMILES default: a named drug without --smiles is an error, except
    # Panobinostat which falls back to its bundled structure.
    parser.add_argument("--smiles", default="")
    parser.add_argument("--concentration", default="0.5")
    parser.add_argument("--samples", type=int, default=3)
    parser.add_argument("--max-tokens", type=int, default=512)
    parser.add_argument("--temperature", type=float, default=0.7)
    parser.add_argument("--out", default="")
    parser.add_argument("--input-file", default="")
    parser.add_argument("--serve", action="store_true")
    # The data-preparation sidecar: the resident protocol without the model.
    parser.add_argument("--prepare", action="store_true")
    return parser


def main() -> int:
    parser = build_arg_parser()
    args = parser.parse_args()

    try:
        if args.serve and args.prepare:
            return run_prepare_serve(args)
        if args.serve:
            return run_serve(args)
        if args.prepare:
            parser.error("--prepare is only used together with --serve")
        if not args.out:
            parser.error("--out is required unless --serve is used")
        return run_oneshot(args)
    except Exception as exc:
        print(f"ERROR|{type(exc).__name__}|{exc}", file=sys.stderr, flush=True)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
