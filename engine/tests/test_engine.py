"""Unit tests for engine.py that never load the language model.

Run from the ``engine`` directory with a Python that has ``numpy`` and
``safetensors`` installed; nothing else of the engine's requirements is
needed::

    python -m unittest discover -s tests -v

Each test builds a tiny synthetic model directory (control cells, one decoder
MLP, a few knowledge-graph sentences) in a temp dir and swaps
``engine._load_mlx_lm`` for a fake generator, so ``predict()`` runs end to end
without MLX or the 4 GB checkpoint.

``golden_prompts.json`` was captured from the engine before the validation
refactor; it pins the prompt template byte for byte.
"""
from __future__ import annotations

import json
import os
import sys
import tempfile
import unittest
from unittest import mock

HERE = os.path.dirname(os.path.abspath(__file__))
ENGINE_DIR = os.path.dirname(HERE)
if ENGINE_DIR not in sys.path:
    sys.path.insert(0, ENGINE_DIR)

import numpy as np
from safetensors.numpy import save_file

import engine

N_GENES = 40
PANEL = [f"GENE{i:03d}" for i in range(N_GENES)]
# Up: GENE005, GENE007 · Down: GENE001, GENE002 · ZZZZ is not in the panel.
FAKE_OUTPUT = "+GENE005 -GENE001 +GENE007 -GENE002 +ZZZZ"
TRAMETINIB_TEST_SMILES = "C1=CC=C(C=C1)O"


def builtin_panobinostat_smiles() -> str:
    return engine.PANOBINOSTAT_SMILES


def make_model_dir(root: str, n_genes: int = N_GENES) -> str:
    """Create a minimal valid model directory and return its path."""
    os.makedirs(root)
    panel = [f"GENE{i:03d}" for i in range(n_genes)]
    rng = np.random.default_rng(0)
    cells = []
    for idx, cell_id in enumerate(("cell_a", "cell_b")):
        expression = np.round(rng.uniform(0.0, 2.0, n_genes), 4)
        cells.append(
            {
                "cell_id": cell_id,
                "expression": [float(v) for v in expression],
                "prompt_sentence": " ".join(panel[:3]),
            }
        )
    controls = {"tahoe": {"cell_line": "A549", "genes": panel, "cells": cells}}
    with open(os.path.join(root, "controls_sample.json"), "w", encoding="utf-8") as f:
        json.dump(controls, f)

    dec_dir = os.path.join(root, "decoders", "tahoe")
    os.makedirs(dec_dir)
    mean_delta = np.round(rng.normal(0.0, 0.05, n_genes), 4)
    with open(os.path.join(dec_dir, "mean_delta_global.json"), "w", encoding="utf-8") as f:
        json.dump({g: float(v) for g, v in zip(panel, mean_delta)}, f)

    # The decoder is BatchNorm(13) -> 13x32 -> 32x32 -> 32x32 -> 32x1.
    weights = {
        "mlp.0.weight": np.ones(13, dtype=np.float32),
        "mlp.0.bias": np.zeros(13, dtype=np.float32),
        "mlp.0.running_mean": np.zeros(13, dtype=np.float32),
        "mlp.0.running_var": np.ones(13, dtype=np.float32),
        "mlp.1.weight": rng.normal(0.0, 0.1, (32, 13)).astype(np.float32),
        "mlp.1.bias": np.zeros(32, dtype=np.float32),
        "mlp.3.weight": rng.normal(0.0, 0.1, (32, 32)).astype(np.float32),
        "mlp.3.bias": np.zeros(32, dtype=np.float32),
        "mlp.5.weight": rng.normal(0.0, 0.1, (32, 32)).astype(np.float32),
        "mlp.5.bias": np.zeros(32, dtype=np.float32),
        "mlp.7.weight": rng.normal(0.0, 0.1, (1, 32)).astype(np.float32),
        "mlp.7.bias": np.zeros(1, dtype=np.float32),
    }
    save_file(weights, os.path.join(dec_dir, "model.safetensors"))

    kg = {
        "GENE001": "GENE001 functional interacts with GENE002 in the synthetic pathway.",
        "GENE002": "GENE002 functional regulates the synthetic cell cycle.",
    }
    with open(os.path.join(root, "kg_sentences.json"), "w", encoding="utf-8") as f:
        json.dump(kg, f)
    return root


class FakeLM:
    """Stands in for ``_load_mlx_lm()``: records prompts and returns fixed text."""

    def __init__(self, text: str = FAKE_OUTPUT):
        self.text = text
        self.prompts: list[str] = []
        self.max_tokens: list[int] = []
        self.sampler_params: list[dict] = []
        self.samplers: list = []

    def loader(self):
        return self._generate, None, self._make_sampler

    def _generate(self, model, tokenizer, prompt, max_tokens, sampler, verbose):
        self.prompts.append(prompt)
        self.max_tokens.append(max_tokens)
        self.samplers.append(sampler)
        return self.text

    def _make_sampler(self, temp, top_p, top_k):
        self.sampler_params.append({"temp": temp, "top_p": top_p, "top_k": top_k})
        return lambda logits: None


def canonical_requests() -> dict[str, dict]:
    """Requests that are valid before and after the validation change."""
    base = {
        "dataset": "tahoe",
        "samples": 1,
        "max_tokens": 512,
        "temperature": 0.7,
        "cell_index": 0,
        "use_control_mean": False,
    }
    return {
        "drug": {
            **base,
            "perturbation_type": "drug",
            "drug": "Trametinib",
            "smiles": TRAMETINIB_TEST_SMILES,
            "concentration": "0.1",
        },
        "panobinostat_default_smiles": {
            **base,
            "perturbation_type": "drug",
            "drug": "Panobinostat",
            "concentration": "0.5",
        },
        "gene": {**base, "perturbation_type": "gene", "target_gene": "GENE001, GENE002"},
        "cytokine": {**base, "perturbation_type": "cytokine", "custom_perturbation": "GENE002"},
        "clinical": {**base, "perturbation_type": "clinical", "custom_perturbation": "Anti-PD-1 therapy"},
    }


class EngineTestCase(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory(prefix="cellgemma_engine_test_")
        self.model_dir = make_model_dir(os.path.join(self.tmp.name, "model"))
        self.eng = engine.CellGemmaEngine(self.model_dir, self.model_dir)

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def predict(self, request: dict, text: str = FAKE_OUTPUT) -> tuple[dict, FakeLM]:
        fake = FakeLM(text)
        progress = []
        with mock.patch.object(engine, "_load_mlx_lm", fake.loader):
            result = self.eng.predict(dict(request), lambda stage, msg="": progress.append((stage, msg)))
        return result, fake

    def assertRejected(self, request: dict, *fragments: str) -> None:
        with self.assertRaises(ValueError) as ctx:
            self.predict(request)
        message = str(ctx.exception)
        for fragment in fragments:
            self.assertIn(fragment, message)


class PromptGoldenTests(EngineTestCase):
    def test_prompt_template_matches_golden(self) -> None:
        with open(os.path.join(HERE, "golden_prompts.json"), encoding="utf-8") as f:
            golden = json.load(f)
        for case, request in canonical_requests().items():
            with self.subTest(case=case):
                _, fake = self.predict(request)
                self.assertEqual(len(fake.prompts), 1)
                self.assertEqual(fake.prompts[0], golden[case])


class PredictShapeTests(EngineTestCase):
    def test_predict_parses_ranks_and_decodes(self) -> None:
        result, fake = self.predict(canonical_requests()["drug"])
        self.assertEqual(fake.max_tokens, [512])
        self.assertEqual(fake.sampler_params, [{"temp": 0.7, "top_p": 0.95, "top_k": 64}])
        self.assertEqual((result["n_up"], result["n_down"]), (2, 2))
        self.assertEqual(result["perturbation_type"], "drug")
        self.assertEqual(result["perturbation"], "Trametinib")
        self.assertEqual(result["cell_line"], "A549")
        self.assertEqual(result["control_cell_id"], "cell_a")
        self.assertLessEqual(len(result["top_up"]), 30)
        self.assertLessEqual(len(result["top_down"]), 30)
        for section in ("top_up", "top_down", "scatter"):
            for row in result[section]:
                for key in ("gene", "score", "control", "mean_delta", "residual", "lfc", "baseline", "predicted"):
                    self.assertIn(key, row)

    def test_unknown_gene_outside_kg_vocabulary_is_rejected(self) -> None:
        request = {**canonical_requests()["gene"], "target_gene": "NOSUCHGENE"}
        self.assertRejected(request, "NOSUCHGENE")


class PerturbationValidationTests(EngineTestCase):
    """1.2: a missing perturbation argument must fail loudly, never fall back."""

    def test_drug_mode_requires_name_or_smiles(self) -> None:
        base = canonical_requests()["drug"]
        self.assertRejected({k: v for k, v in base.items() if k not in ("drug", "smiles")}, "drug", "smiles")
        self.assertRejected({**base, "drug": "", "smiles": ""}, "drug", "smiles")

    def test_other_drug_without_smiles_is_rejected(self) -> None:
        base = canonical_requests()["drug"]
        no_smiles = {k: v for k, v in base.items() if k != "smiles"}
        self.assertRejected(no_smiles, "Trametinib", "SMILES")
        self.assertRejected({**base, "smiles": ""}, "Trametinib", "SMILES")

    def test_panobinostat_without_smiles_keeps_builtin_smiles(self) -> None:
        builtin = builtin_panobinostat_smiles()
        self.assertTrue(builtin)
        for smiles_value in (None, ""):
            request = canonical_requests()["panobinostat_default_smiles"]
            if smiles_value is not None:
                request["smiles"] = smiles_value
            with self.subTest(smiles=smiles_value):
                _, fake = self.predict(request)
                self.assertIn(f"Drug SMILES: {builtin}\n", fake.prompts[0])
        # A different drug must never inherit the Panobinostat SMILES.
        other = {**canonical_requests()["drug"]}
        other.pop("smiles")
        self.assertRejected(other, "SMILES")

    def test_cytokine_without_custom_perturbation_is_rejected(self) -> None:
        base = canonical_requests()["cytokine"]
        no_custom = {k: v for k, v in base.items() if k != "custom_perturbation"}
        # Even when a drug name is present it must not be reused as the cytokine.
        self.assertRejected({**no_custom, "drug": "Panobinostat"}, "custom_perturbation")
        self.assertRejected({**base, "custom_perturbation": ""}, "custom_perturbation")

    def test_clinical_without_custom_perturbation_is_rejected(self) -> None:
        base = canonical_requests()["clinical"]
        no_custom = {k: v for k, v in base.items() if k != "custom_perturbation"}
        self.assertRejected({**no_custom, "drug": "Panobinostat"}, "custom_perturbation")
        self.assertRejected({**base, "custom_perturbation": ""}, "custom_perturbation")

    def test_cli_does_not_default_smiles_for_a_named_drug(self) -> None:
        parser = engine.build_arg_parser()
        args = parser.parse_args(["--model", "m", "--out", "o.json", "--drug", "Trametinib"])
        self.assertEqual(args.smiles, "")
        args = parser.parse_args(["--model", "m", "--out", "o.json"])
        self.assertEqual(args.drug, "Panobinostat")


class FullProfileTests(EngineTestCase):
    """2.1: every panel gene gets its values in result.full_profile.

    Uses a 400-gene panel: the cached sections hold at most 30 + 30 + 200 genes,
    so with the 40-gene default panel there would be no "uncached" gene to check.
    """

    N = 400
    KEYS = ("genes", "control", "mean_delta", "baseline", "residual", "predicted", "lfc", "score")
    VALUE_KEYS = ("control", "mean_delta", "residual", "lfc", "baseline", "predicted")

    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory(prefix="cellgemma_engine_test_")
        self.model_dir = make_model_dir(os.path.join(self.tmp.name, "model"), n_genes=self.N)
        self.eng = engine.CellGemmaEngine(self.model_dir, self.model_dir)

    def test_full_profile_covers_the_whole_panel(self) -> None:
        result, _ = self.predict({**canonical_requests()["drug"], "use_control_mean": True})
        profile = result["full_profile"]
        self.assertEqual(tuple(profile), self.KEYS)
        self.assertEqual(profile["genes"], [f"GENE{i:03d}" for i in range(self.N)])
        for key in self.KEYS[1:]:
            self.assertEqual(len(profile[key]), self.N)

        # Cached rows and the profile are rounded the same way, so they must agree exactly.
        cached_rows = result["top_up"] + result["top_down"] + result["scatter"]
        self.assertLess(len({row["gene"] for row in cached_rows}), self.N)
        for row in cached_rows:
            idx = profile["genes"].index(row["gene"])
            for key in (*self.VALUE_KEYS, "score"):
                self.assertEqual(profile[key][idx], row[key], (row["gene"], key))

        cached = {row["gene"] for row in cached_rows}
        untouched = [g for g in PANEL if g not in cached]
        self.assertTrue(untouched, "the fake output should leave most genes untouched")
        idx = profile["genes"].index(untouched[0])
        self.assertEqual(profile["residual"][idx], 0.0)
        self.assertAlmostEqual(
            profile["lfc"][idx], profile["baseline"][idx] - profile["control"][idx], places=5
        )
        # A gene the model never emitted carries score 0 all down the panel: a
        # reader can tell its lfc is only the average response.
        self.assertEqual(profile["score"][idx], 0.0)

        # Every gene the model emitted, and nothing else, has a non-zero score.
        emitted = {token[1:] for sample in result["per_sample_tokens"] for token in sample}
        self.assertTrue(emitted)
        scored = {g for g, score in zip(profile["genes"], profile["score"]) if score != 0.0}
        self.assertEqual(scored, emitted)
        for gene in emitted:
            idx = profile["genes"].index(gene)
            self.assertNotEqual(profile["residual"][idx], 0.0, gene)

    def test_cached_sections_keep_their_size(self) -> None:
        result, _ = self.predict(canonical_requests()["drug"])
        self.assertEqual((result["n_up"], result["n_down"]), (2, 2))
        self.assertEqual(len(result["scatter"]), 4)
        self.assertEqual(len(result["per_sample_tokens"][0]), 4)


class ConsensusListsTests(unittest.TestCase):
    """The lists the decoder is given, built from parsed samples."""

    def test_a_gene_listed_by_more_samples_and_earlier_comes_first(self) -> None:
        samples = [
            {"up": ["A", "B", "C"], "down": ["X"]},
            {"up": ["B", "A"], "down": ["Y", "X"]},
        ]
        up, down = engine.consensus_lists(samples)
        # A and B score (1 + 1/2) / 2 each, C (1/3) / 2; X -(1 + 1/2) / 2, Y -1 / 2.
        self.assertEqual(up, ["A", "B", "C"])
        self.assertEqual(down, ["X", "Y"])

    def test_nothing_is_cut(self) -> None:
        up_genes = [f"U{i:04d}" for i in range(300)]
        down_genes = [f"D{i:04d}" for i in range(300)]
        up, down = engine.consensus_lists([{"up": up_genes, "down": down_genes}])
        self.assertEqual((up, down), (up_genes, down_genes))

    def test_a_gene_on_both_sides_goes_where_its_ranks_put_it(self) -> None:
        # First up and last down: the up side has it. The same rank both ways: neither.
        up, down = engine.consensus_lists([{"up": ["A", "B"], "down": ["C", "A"]}])
        self.assertEqual((up, down), (["A", "B"], ["C"]))
        self.assertEqual(engine.consensus_lists([{"up": ["A"], "down": ["A"]}]), ([], []))
        self.assertEqual(engine.consensus_lists([]), ([], []))


class DecoderInputTests(EngineTestCase):
    """The decoder is given every gene the samples listed, not only the first
    100 of each side: that is what the model card's reference does, and a cut
    list moves the decoded fold changes for the worse (docs/validation.md).

    A 400-gene panel, so that lists longer than 100 fit.
    """

    N = 400
    N_UP, N_DOWN = 150, 120

    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory(prefix="cellgemma_engine_test_")
        self.model_dir = make_model_dir(os.path.join(self.tmp.name, "model"), n_genes=self.N)
        self.eng = engine.CellGemmaEngine(self.model_dir, self.model_dir)

    def long_output(self) -> str:
        """Up: GENE000 to GENE149, down: GENE150 to GENE269, listed alternately."""
        return " ".join(
            f"+GENE{i:03d} -GENE{self.N_UP + i:03d}" if i < self.N_DOWN else f"+GENE{i:03d}"
            for i in range(self.N_UP)
        )

    def test_the_decoder_gets_every_listed_gene(self) -> None:
        up = [f"GENE{i:03d}" for i in range(self.N_UP)]
        down = [f"GENE{i:03d}" for i in range(self.N_UP, self.N_UP + self.N_DOWN)]
        with mock.patch.object(self.eng, "decoder_delta", wraps=self.eng.decoder_delta) as decoder:
            result, _ = self.predict(canonical_requests()["drug"], text=self.long_output())
        self.assertEqual(decoder.call_count, 1)
        self.assertEqual(tuple(decoder.call_args.args[2:]), (up, down))
        self.assertEqual((result["n_up"], result["n_down"]), (self.N_UP, self.N_DOWN))
        self.assertEqual(result["decoder_input"], "full_ranking")

    def test_genes_listed_behind_the_hundredth_place_get_a_residual(self) -> None:
        result, _ = self.predict(canonical_requests()["drug"], text=self.long_output())
        profile = result["full_profile"]
        with_residual = {g for g, r in zip(profile["genes"], profile["residual"]) if r != 0.0}
        listed = {f"GENE{i:03d}" for i in range(self.N_UP + self.N_DOWN)}
        behind = [f"GENE{i:03d}" for i in (*range(100, self.N_UP), *range(self.N_UP + 100, self.N_UP + self.N_DOWN))]
        # The decoder may round to zero for a listed gene here and there. It must
        # not leave out the tail of a list, and it must not touch any other gene.
        self.assertGreaterEqual(len(with_residual & set(behind)), 0.9 * len(behind))
        self.assertLessEqual(with_residual, listed)

    def test_the_cached_sections_keep_their_size(self) -> None:
        result, _ = self.predict(canonical_requests()["drug"], text=self.long_output())
        self.assertEqual((len(result["top_up"]), len(result["top_down"])), (30, 30))
        self.assertEqual(len(result["scatter"]), 200)
        # What a replicate keeps, and the consensus preview, are cut as before;
        # they are not what the decoder is given.
        self.assertEqual(len(result["per_sample_tokens"][0]), 200)
        self.assertEqual(len(result["stage1_tokens"]), 100)


class SamplerHeartbeatTests(EngineTestCase):
    """3.2: a long sample reports real progress; the host fails after 180 s of silence."""

    def test_heartbeat_sampler_reports_progress_without_touching_sampling(self) -> None:
        clock = {"now": 0.0}
        forwarded: list = []
        progress: list = []

        def real_sampler(logits):
            forwarded.append(logits)
            return "token"

        with mock.patch.object(engine.time, "time", lambda: clock["now"]):
            sampler = engine._HeartbeatSampler(
                real_sampler, lambda s, m="": progress.append((s, m)), interval=10.0
            )
            self.assertEqual(sampler("l1"), "token")
            clock["now"] = 5.0
            sampler("l2")
            clock["now"] = 11.0
            sampler("l3")  # 11 s since start: first heartbeat, 2 tokens done
            clock["now"] = 12.0
            sampler("l4")
            clock["now"] = 25.0
            sampler("l5")  # 14 s since the previous heartbeat: second one, 4 tokens done

        self.assertEqual(forwarded, ["l1", "l2", "l3", "l4", "l5"])
        self.assertEqual([stage for stage, _ in progress], ["heartbeat", "heartbeat"])
        self.assertIn("2 tokens", progress[0][1])
        self.assertIn("4 tokens", progress[1][1])

    def test_predict_hands_the_wrapped_sampler_to_mlx_lm(self) -> None:
        _, fake = self.predict(canonical_requests()["drug"])
        self.assertEqual(len(fake.samplers), 1)
        self.assertIsInstance(fake.samplers[0], engine._HeartbeatSampler)
        # make_sampler still receives exactly the documented sampling parameters.
        self.assertEqual(fake.sampler_params, [{"temp": 0.7, "top_p": 0.95, "top_k": 64}])


if __name__ == "__main__":
    unittest.main()
