"""Unit tests for prepare.py, the data-preparation sidecar.

Run from the ``engine`` directory::

    python -m unittest discover -s tests -v

The fixtures are tiny synthetic single-cell files written into a temp dir: an
h5ad in each of its three storage layouts, a 10x HDF5 file and a Matrix
Market folder. What a conversion must produce is worked out again here by a
plain reference (dense arrays and loops). The tests that need HDF5 are
skipped on a host without h5py, and the one that reads the shipped control
cells is skipped when the model folder is absent.
"""
from __future__ import annotations

import ast
import gzip
import io
import json
import os
import re
import shutil
import string
import sys
import tempfile
import unittest
from unittest import mock

HERE = os.path.dirname(os.path.abspath(__file__))
ENGINE_DIR = os.path.dirname(HERE)
if ENGINE_DIR not in sys.path:
    sys.path.insert(0, ENGINE_DIR)

import numpy as np

import engine
import prepare

N_PANEL = 260
PANEL = [f"GENE{i:04d}" for i in range(N_PANEL)]
N_CELLS = 50
N_MATCHED = 248  # the last twelve panel genes are not in the file
N_GENES = 300
# Two datasets of Table M.4: many cells per pseudobulk, and few.
MANY = "tahoe"  # k = 20, S = 1,543
FEW = "dong"  # k = 3, S = 2,856
# Panel genes first, then others; one panel gene appears twice (GENE0005-1).
SYMBOLS = PANEL[:N_MATCHED] + [f"OTHER{i:03d}" for i in range(N_GENES - N_MATCHED - 1)] + ["GENE0005-1"]


def make_counts(n_cells: int = N_CELLS, n_genes: int = N_GENES, seed: int = 7) -> np.ndarray:
    """Whole counts for two kinds of cells that express different genes."""
    rng = np.random.default_rng(seed)
    kind = (np.arange(n_cells) % 2) == 0
    lam = np.full((n_cells, n_genes), 0.9)
    lam[:, : N_MATCHED // 2] += 1.5 * kind[:, None]
    lam[:, N_MATCHED // 2 : N_MATCHED] += 1.5 * (~kind)[:, None]
    counts = rng.poisson(lam).astype(np.int64)
    # One empty cell: it must not make an empty profile.
    counts[1] = 0
    return counts


def cell_types(n_cells: int = N_CELLS) -> list[str]:
    return ["A" if i % 2 == 0 else "B" for i in range(n_cells)]


# ---------------------------------------------------------- file writers


def to_csr(dense: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    cells, genes = np.nonzero(dense)
    order = np.lexsort((genes, cells))
    cells, genes = cells[order], genes[order]
    indptr = np.concatenate(([0], np.cumsum(np.bincount(cells, minlength=dense.shape[0]))))
    return dense[cells, genes].astype(np.float32), genes.astype(np.int32), indptr.astype(np.int64)


def to_csc(dense: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Column by column: the indptr runs over the columns."""
    columns, rows = np.nonzero(dense.T)  # already in column-major order
    indptr = np.concatenate(([0], np.cumsum(np.bincount(columns, minlength=dense.shape[1]))))
    return dense[rows, columns].astype(np.float32), rows.astype(np.int32), indptr.astype(np.int64)


def _strings(grp, name: str, values: list[str], **kwargs):
    return grp.create_dataset(name, data=np.array(values, dtype=object), dtype=prepare.h5py.string_dtype(encoding="utf-8"), **kwargs)


def _categorical(grp, name: str, values: list[str]) -> None:
    categories = sorted(set(values))
    index = {c: i for i, c in enumerate(categories)}
    group = grp.create_group(name)
    group.attrs["encoding-type"] = "categorical"
    group.attrs["encoding-version"] = "0.2.0"
    group.attrs["ordered"] = False
    _strings(group, "categories", categories)
    # Anndata uses the smallest integer type that fits the categories.
    dtype = np.int8 if len(categories) < 128 else np.int32
    group.create_dataset("codes", data=np.array([index[v] for v in values], dtype=dtype))


def _sparse(parent, name: str, layout: str, matrix: np.ndarray, compressed: bool) -> None:
    data, indices, indptr = to_csr(matrix) if layout == "csr" else to_csc(matrix)
    group = parent.create_group(name)
    group.attrs["encoding-type"] = f"{layout}_matrix"
    group.attrs["encoding-version"] = "0.1.0"
    group.attrs["shape"] = np.array(matrix.shape, dtype=np.int64)
    packed = {"compression": "gzip", "chunks": True} if compressed else {}
    group.create_dataset("data", data=data, **packed)
    group.create_dataset("indices", data=indices, **packed)
    group.create_dataset("indptr", data=indptr)


def _var_frame(parent, name: str, symbols: list[str], categorical_symbols: bool) -> None:
    frame = parent.create_group(name)
    frame.attrs["_index"] = "gene_ids"
    frame.attrs["encoding-type"] = "dict"
    frame.attrs["column-order"] = ["gene_symbols"]
    _strings(frame, "gene_ids", [f"ENSG{i:011d}" for i in range(len(symbols))])
    if categorical_symbols:
        _categorical(frame, "gene_symbols", symbols)
    else:
        _strings(frame, "gene_symbols", symbols)


def write_h5ad(
    path: str,
    matrix: np.ndarray,
    layout: str = "csr",
    symbols: list[str] | None = SYMBOLS,
    obs: dict[str, list[str]] | None = None,
    compressed: bool = False,
    raw: np.ndarray | None = None,
    layers: dict[str, np.ndarray] | None = None,
    categorical_symbols: bool = False,
) -> str:
    """A small AnnData file; `raw` and `layers` hold extra (cells x genes) matrices."""
    n_cells = matrix.shape[0]
    with prepare.h5py.File(path, "w") as f:
        f.attrs["encoding-type"] = "anndata"
        f.attrs["encoding-version"] = "0.1.0"
        if layout == "dense":
            f.create_dataset("X", data=matrix.astype(np.float32), **({"compression": "gzip"} if compressed else {}))
        elif matrix is not None:
            _sparse(f, "X", layout, matrix, compressed)
        cells = f.create_group("obs")
        cells.attrs["_index"] = "obs_ids"
        cells.attrs["encoding-type"] = "dict"
        cells.attrs["column-order"] = list((obs or {}).keys())
        _strings(cells, "obs_ids", [f"cell{i}" for i in range(n_cells)])
        for name, values in (obs or {}).items():
            _categorical(cells, name, values)
        if symbols is not None:
            _var_frame(f, "var", symbols, categorical_symbols)
        if raw is not None:
            raw_group = f.create_group("raw")
            raw_group.attrs["encoding-type"] = "raw"
            _sparse(raw_group, "X", "csr", raw, False)
            _var_frame(raw_group, "var", symbols or [], False)
        if layers:
            layer_group = f.create_group("layers")
            layer_group.attrs["encoding-type"] = "dict"
            layer_group.attrs["encoding-version"] = "0.1.0"
            for name, extra in layers.items():
                _sparse(layer_group, name, "csc" if layout == "csc" else "csr", extra, False)
    return path


def write_10x(path: str, matrix: np.ndarray, v3: bool = True, barcodes: list[str] | None = None, types: list[str] | None = None) -> str:
    """A 10x HDF5 file: the matrix is stored cell by cell."""
    n_cells, n_genes = matrix.shape
    # Compressed by column over the transposed matrix: the indptr runs over
    # the cells, which is how Cell Ranger lays it out.
    data, indices, indptr = to_csc(matrix.T)
    with prepare.h5py.File(path, "w") as f:
        m = f.create_group("matrix")
        m.attrs["encoding-type"] = "csc_matrix"
        m.attrs["encoding-version"] = "0.1.0"
        m.attrs["shape"] = np.array([n_genes, n_cells], dtype=np.int64)
        m.create_dataset("data", data=data)
        m.create_dataset("indices", data=indices)
        m.create_dataset("indptr", data=indptr)
        _strings(m, "barcodes", barcodes or [f"AA{i:04d}-1" for i in range(n_cells)])
        if v3:
            features = m.create_group("features")
            _strings(features, "id", [f"ENSG{i:011d}" for i in range(n_genes)])
            _strings(features, "name", SYMBOLS[:n_genes])
            _strings(features, "feature_type", types or ["Gene Expression"] * n_genes)
        else:
            genes = m.create_group("genes")
            _strings(genes, "gene_ids", [f"ENSG{i:011d}" for i in range(n_genes)])
            _strings(genes, "genes", SYMBOLS[:n_genes])
    return path


def write_mtx(directory: str, matrix: np.ndarray, gz: bool = False, by_gene: bool = False) -> str:
    """A 10x Matrix Market folder: features, barcodes and the triplets."""
    os.makedirs(directory)
    n_cells, n_genes = matrix.shape
    first, second = np.nonzero(matrix.T) if by_gene else np.nonzero(matrix)
    # (gene, cell) either way: cells are the columns, as 10x writes them.
    genes, cells = (first, second) if by_gene else (second, first)
    real = matrix.dtype.kind == "f"
    lines = [
        f"%%MatrixMarket matrix coordinate {'real' if real else 'integer'} general",
        "% a comment line",
        f"{n_genes} {n_cells} {len(cells)}",
    ]
    shown = (lambda v: f"{v:.9g}") if real else (lambda v: str(int(v)))
    lines += [f"{g + 1} {c + 1} {shown(matrix[c, g])}" for g, c in zip(genes.tolist(), cells.tolist())]
    name = "matrix.mtx.gz" if gz else "matrix.mtx"
    opener = gzip.open if gz else open
    with opener(os.path.join(directory, name), "wt") as f:
        f.write("\n".join(lines) + "\n")
    with open(os.path.join(directory, "features.tsv"), "w", encoding="utf-8") as f:
        for i in range(n_genes):
            f.write(f"ENSG{i:011d}\t{SYMBOLS[i]}\tGene Expression\n")
    with open(os.path.join(directory, "barcodes.tsv"), "w", encoding="utf-8") as f:
        for i in range(n_cells):
            f.write(f"AA{i:04d}-1\n")
    return os.path.join(directory, name)


def read_table(path: str) -> tuple[list[str], np.ndarray]:
    genes, values = [], []
    with open(path, encoding="utf-8") as f:
        assert next(f).strip() == "gene,expression"
        for line in f:
            gene, value = line.rstrip("\n").split(",")
            genes.append(gene)
            values.append(float(value))
    return genes, np.array(values, dtype=np.float64)


# ------------------------------------------------------------ reference


def reference_mean(
    matrix: np.ndarray,
    k: int,
    target: int,
    selected: np.ndarray | None = None,
    strata: list[str] | None = None,
    symbols: list[str] = SYMBOLS,
) -> tuple[np.ndarray, int]:
    """The baseline the technical report describes, worked out directly.

    Panel genes only; the selected cells of each stratum, in file order, get
    floor(n/k) groups and are spread evenly over them; each is scaled to the
    target and log1p-transformed, then the non-empty ones are averaged.
    """
    position = {gene: i for i, gene in enumerate(PANEL)}
    reduced = np.zeros((matrix.shape[0], len(PANEL)))
    for column, symbol in enumerate(symbols):
        upper = symbol.upper()
        if upper not in position and upper.endswith("-1") and any(s.upper() == upper[:-2] for s in symbols):
            upper = upper[:-2]
        if upper in position:
            reduced[:, position[upper]] += matrix[:, column]
    if selected is not None:
        strata = [s for s, keep in zip(strata, selected) if keep] if strata is not None else None
        reduced = reduced[selected]
    labels = [""] * reduced.shape[0] if strata is None else list(strata)
    profiles = []
    for label in dict.fromkeys(labels):  # each stratum, in order of first appearance
        rows = [i for i, value in enumerate(labels) if value == label]
        count = max(1, len(rows) // k)
        base, extra = divmod(len(rows), count)
        offset = 0
        for group in range(count):
            size = base + (1 if group < extra else 0)
            acc = reduced[rows[offset : offset + size]].sum(axis=0)
            total = acc.sum()
            if total > 0:
                profiles.append(np.log1p(acc * (target / total)))
            offset += size
    return np.vstack(profiles).mean(axis=0), len(profiles)


class PrepareTestCase(unittest.TestCase):
    """A temp dir with a model folder that holds two gene panels."""

    def setUp(self) -> None:
        self.tmp = tempfile.mkdtemp(prefix="cellgemma_prepare_test_")
        self.model = os.path.join(self.tmp, "model")
        for name in (MANY, FEW, "tisch"):
            os.makedirs(os.path.join(self.model, "decoders", name))
            self._write_panel(name)

    def tearDown(self) -> None:
        shutil.rmtree(self.tmp, ignore_errors=True)

    def _write_panel(self, name: str) -> None:
        path = os.path.join(self.model, "decoders", name, "mean_delta_global.json")
        with open(path, "w", encoding="utf-8") as f:
            json.dump({gene: 0.01 for gene in PANEL}, f)

    def convert(self, path: str, decoder: str = FEW, **params):
        """Run a conversion; its first table with a flat summary.

        A file gives one table per group of cells. The file's own fields and
        those of its first group are read side by side here, as one table was
        described before a file could give several; `groups` still holds them
        all. With more than one, read `result["groups"]` instead.
        """
        base = {"path": path, "decoder": decoder, "out_dir": os.path.join(self.tmp, "out")}
        base.update(params)
        return self.view(prepare.convert(base, self.model, None))

    @staticmethod
    def view(result: dict):
        group = result["groups"][0]
        genes, values = read_table(group["csv_path"])
        flat = dict(result)
        flat.update(group)
        flat["warnings"] = result["warnings"] + group["warnings"]
        return flat, genes, values

    def assertMatchesReference(self, result: dict, genes: list[str], values: np.ndarray, expected: np.ndarray, **params) -> None:
        self.assertEqual(genes, PANEL[:N_MATCHED])
        self.assertEqual(result["n_genes_matched"], N_MATCHED)
        self.assertEqual(result["n_genes_merged"], 1)
        wanted = expected[[i for i, gene in enumerate(PANEL) if gene in set(genes)]]
        np.testing.assert_allclose(values, wanted, rtol=1e-7, atol=1e-9)
        for key, value in params.items():
            self.assertEqual(result[key], value, key)


# A Chinese character: what prepare.py says unless it is said in English.
CJK = re.compile(r"[\u4e00-\u9fff]")


def _prepare_tree() -> ast.Module:
    with open(os.path.join(ENGINE_DIR, "prepare.py"), encoding="utf-8") as f:
        return ast.parse(f.read())


def _english() -> tuple[dict[str, str], set[str]]:
    """The English lines by the Chinese they say, and the Chinese lines that have none."""
    tree = _prepare_tree()
    table = next(
        node
        for node in ast.walk(tree)
        if isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name) and node.target.id == "ENGLISH"
    )
    english = {key.value: value.value for key, value in zip(table.value.keys, table.value.values)}
    said = {
        node.value
        for node in ast.walk(tree)
        if isinstance(node, ast.Constant) and isinstance(node.value, str) and CJK.search(node.value)
    }
    return english, said - set(english)


def _names(template: str) -> list[str]:
    """The placeholders of a line: what it tells of the file. How each is written
    (a name in quotes, a number with its commas) is the language's own."""
    return sorted(field for _, field, _, _ in string.Formatter().parse(template) if field is not None)


class LanguageTests(unittest.TestCase):
    """What the user is told follows the language of the request."""

    def test_every_chinese_line_has_an_english_line_that_tells_of_the_same_things(self):
        english, unsaid = _english()
        self.assertEqual(unsaid, set(), "Chinese lines that have no English")
        self.assertGreater(len(english), 60)
        for chinese, line in english.items():
            with self.subTest(chinese=chinese):
                self.assertFalse(CJK.search(line), line)
                self.assertEqual(_names(chinese), _names(line))

    def test_no_chinese_is_put_together_before_it_is_said(self):
        """An f-string is Chinese by the time `say` would see it, so it could have no English line."""
        put_together = [
            "".join(str(part.value) for part in node.values if isinstance(part, ast.Constant))
            for node in ast.walk(_prepare_tree())
            if isinstance(node, ast.JoinedStr)
        ]
        self.assertEqual([text for text in put_together if CJK.search(text)], [])

    def test_what_is_said_follows_the_language_and_nothing_else_carries_over(self):
        try:
            prepare.set_language("en")
            self.assertEqual(
                prepare.say("按这些条件没有选中任何细胞，请放宽筛选"),
                "No cell is chosen under these conditions; loosen the filters",
            )
            self.assertEqual(prepare.say("找不到文件: {path}", path="/a b.h5ad"), "File not found: /a b.h5ad")
            self.assertEqual(
                str(prepare.PrepareError("分组列 {column!r} 里没有取值 {value!r}", column="Sample ID", value="none")),
                'The split column "Sample ID" has no value "none"',
            )
            self.assertEqual(prepare.say("{done:,} / {total:,} 个基因", done=1000, total=22000), "1,000 / 22,000 genes")
            self.assertEqual(prepare.say("a line with no English"), "a line with no English")
            # A language that is not English is not English.
            prepare.set_language("fr")
            self.assertEqual(prepare.say("没有选择文件"), "没有选择文件")
            prepare.set_language(None)
            self.assertEqual(str(prepare.PrepareError("没有选择文件")), "没有选择文件")
        finally:
            prepare.set_language(None)


class DatasetTableTests(unittest.TestCase):
    def test_the_table_is_the_one_of_the_technical_report(self):
        # Table M.4: k cells to a pseudobulk, S the library size it is scaled to.
        self.assertEqual(
            {name: (spec["k"], spec["target"]) for name, spec in prepare.DATASETS.items()},
            {
                "tahoe": (20, 1543),
                "emeraldbay": (20, 1988),
                "sciplex": (10, 1063),
                "norman": (3, 12441),
                "k562": (3, 12142),
                "rpe1": (3, 12142),
                "hepg2": (3, 12142),
                "jurkat": (3, 12142),
                "vcc": (3, 52343),
                "parse": (3, 52998),
                "dong": (3, 2856),
                "l1000": (None, None),
                "tisch": (None, None),
            },
        )
        # Bulk RNA-seq: no k and no S. TISCH2: no pseudobulk either; every
        # cell is scaled to 10,000 and log1p-transformed by the source.
        self.assertTrue(prepare.DATASETS["l1000"]["bulk"])
        self.assertEqual(prepare.DATASETS["tisch"]["cell_target"], 10000)
        listed = {row["id"]: row for row in prepare.dataset_list(os.path.join(ENGINE_DIR, "no_such_dir"))}
        self.assertEqual((listed["tisch"]["cell_target"], listed["tahoe"]["cell_target"]), (10000, None))

    def test_every_decoder_of_the_app_has_a_row(self):
        self.assertEqual(set(prepare.DATASETS), set(engine.DECODER_ORDER))

    def test_the_list_says_which_panels_are_installed(self):
        listed = prepare.dataset_list(os.path.join(ENGINE_DIR, "no_such_dir"))
        self.assertTrue(all(row["n_genes"] is None for row in listed))
        with tempfile.TemporaryDirectory() as tmp:
            for name in ("tahoe", "dong"):
                os.makedirs(os.path.join(tmp, "decoders", name))
                with open(os.path.join(tmp, "decoders", name, "mean_delta_global.json"), "w") as f:
                    json.dump({"A": 0.0, "B": 0.0, "A": 0.0}, f)
            sizes = {row["id"]: row["n_genes"] for row in prepare.dataset_list(tmp)}
        self.assertEqual((sizes["tahoe"], sizes["dong"], sizes["k562"]), (2, 2, None))

    def test_groups_use_every_cell_and_none_is_smaller_than_k(self):
        mask = np.ones(10, dtype=bool)
        groups, sizes, origin = prepare.assign_groups(mask, None, 3)
        self.assertEqual(sizes.tolist(), [4, 3, 3])
        self.assertEqual(groups.tolist(), [0, 0, 0, 0, 1, 1, 1, 2, 2, 2])
        # With nothing to split by, every pseudobulk is cut from the one group.
        self.assertEqual(origin.tolist(), [0, 0, 0])
        # Exactly a multiple, a single cell, and fewer cells than k.
        groups, sizes, _origin = prepare.assign_groups(np.ones(6, dtype=bool), None, 3)
        self.assertEqual((sizes.tolist(), np.bincount(groups).tolist()), ([3, 3], [3, 3]))
        groups, sizes, _origin = prepare.assign_groups(np.array([0, 1, 1], dtype=bool), None, 3)
        self.assertEqual((sizes.tolist(), groups.tolist()), ([2], [-1, 0, 0]))
        # Cells that are not selected belong to no group, and do not split a run.
        mask = np.array([1, 0, 1, 1, 1, 0, 0, 1, 1, 1], dtype=bool)
        groups, sizes, _origin = prepare.assign_groups(mask, None, 3)
        self.assertEqual((sizes.tolist(), groups.tolist()), ([4, 3], [0, -1, 0, 0, 0, -1, -1, 1, 1, 1]))
        self.assertEqual(prepare.assign_groups(np.zeros(3, dtype=bool), None, 3)[1].tolist(), [])

    def test_groups_stay_inside_their_stratum(self):
        strata = np.array([0, 0, 0, 0, 0, 1, 1, 1])
        groups, sizes, origin = prepare.assign_groups(np.ones(8, dtype=bool), strata, 3)
        # Five cells of one kind make one pseudobulk of five, not three and two.
        self.assertEqual((sizes.tolist(), groups.tolist()), ([5, 3], [0, 0, 0, 0, 0, 1, 1, 1]))
        # Each pseudobulk knows the group it was cut from.
        self.assertEqual(origin.tolist(), [0, 1])
        # Interleaved kinds: a group's cells are gathered wherever they are,
        # in file order, so a pseudobulk still holds about k of them.
        strata = np.array([0, 1, 0, 1, 0, 1, 0, 1, 0, 1])
        groups, sizes, origin = prepare.assign_groups(np.ones(10, dtype=bool), strata, 2)
        self.assertEqual(sizes.tolist(), [3, 2, 3, 2])
        self.assertEqual(groups.tolist(), [0, 2, 0, 2, 0, 2, 1, 3, 1, 3])
        self.assertEqual(origin.tolist(), [0, 0, 1, 1])
        # A caller can cap how many groups there may be.
        with self.assertRaises(prepare.PrepareError):
            prepare.assign_groups(np.ones(4, dtype=bool), np.array([0, 1, 2, 3]), 3, max_strata=2)
        _groups, sizes, _origin = prepare.assign_groups(np.ones(4, dtype=bool), np.array([0, 1, 2, 3]), 3, max_strata=4)
        self.assertEqual(sizes.tolist(), [1, 1, 1, 1])

    def test_symbols_are_matched_however_they_are_written(self):
        symbols = ["gapdh", "ACTB-1", "actb", "ENSG000001", "TP53 ", "TBCE-2", "NKX2-1", "IGHV3-30-2", "IGHV3-30", "CD4-1"]
        panel = ["GAPDH", "ACTB", "TP53", "TBCE", "NKX2-1", "IGHV3-30", "CD4", "UNK"]
        gene_map = prepare.map_genes(symbols, panel)
        # Case ignored; a de-duplicated ACTB-1 traced back to the ACTB row;
        # ids left out; NKX2-1 is a gene of its own; IGHV3-30-2 is not
        # IGHV3-30 even though both are rows; CD4-1 merges nothing, because
        # the file has no row called CD4.
        self.assertEqual(gene_map.lookup.tolist(), [0, 1, 1, -1, 2, -1, 4, -1, 5, -1])
        self.assertEqual((gene_map.matched, gene_map.merged, gene_map.case_folded), (5, 1, 2))
        self.assertEqual(gene_map.matched_positions.tolist(), [0, 1, 2, 4, 5])
        self.assertEqual(prepare.map_genes([], panel).matched, 0)
        # The repeat may come before or after the row that kept the name.
        self.assertEqual(prepare.map_genes(["ACTB-1", "ACTB"], panel).merged, 1)
        self.assertEqual(prepare.map_genes(["ACTB", "ACTB-1"], panel).merged, 1)


@unittest.skipUnless(prepare.h5py is not None, "h5py is not installed")
class ConversionTests(PrepareTestCase):
    def test_every_storage_layout_gives_the_reference(self):
        counts = make_counts()
        for layout in ("csr", "csc", "dense"):
            for compressed in (False, True):
                path = os.path.join(self.tmp, f"{layout}{int(compressed)}.h5ad")
                write_h5ad(path, counts, layout=layout, compressed=compressed)
                for decoder in (FEW, MANY):
                    spec = prepare.DATASETS[decoder]
                    with self.subTest(layout=layout, compressed=compressed, decoder=decoder):
                        expected, n_profiles = reference_mean(counts, spec["k"], spec["target"])
                        result, genes, values = self.convert(path, decoder=decoder, out_dir=os.path.join(self.tmp, "o" + path[-9:-5] + decoder))
                        self.assertMatchesReference(
                            result, genes, values, expected, n_cells_total=N_CELLS, n_cells_selected=N_CELLS, n_profiles=n_profiles
                        )
                        self.assertEqual(result["count_source"], "X")
                        self.assertEqual(result["gene_column"], "var/gene_symbols")
                        self.assertLess(result["max"], np.log1p(spec["target"]))
                        self.assertGreater(result["q99"], result["q90"])

    def test_the_10x_and_matrix_market_files_give_what_the_h5ad_gives(self):
        counts = make_counts()
        expected, n_profiles = reference_mean(counts, 3, prepare.DATASETS[FEW]["target"])
        files = {
            "10x v3": write_10x(os.path.join(self.tmp, "v3.h5"), counts),
            "10x v2": write_10x(os.path.join(self.tmp, "v2.h5"), counts, v3=False),
            "mtx": write_mtx(os.path.join(self.tmp, "mtx"), counts),
            "mtx.gz": write_mtx(os.path.join(self.tmp, "mtxgz"), counts, gz=True),
        }
        for label, path in files.items():
            with self.subTest(file=label):
                result, genes, values = self.convert(path, out_dir=os.path.join(self.tmp, "o" + label))
                self.assertMatchesReference(result, genes, values, expected, n_cells_selected=N_CELLS, n_profiles=n_profiles)
                self.assertEqual(result["count_source"], "matrix")

    def test_all_the_cells_are_used_however_many_they_are(self):
        # Fifty cells: two pseudobulks of 25 with k = 20, sixteen with k = 3.
        path = write_h5ad(os.path.join(self.tmp, "a.h5ad"), make_counts())
        result, _genes, _values = self.convert(path, decoder=MANY, out_dir=os.path.join(self.tmp, "many"))
        self.assertEqual(
            (result["n_cells_total"], result["n_cells_selected"], result["n_groups"], result["n_profiles"]),
            (N_CELLS, N_CELLS, 2, 2),
        )
        result, _genes, _values = self.convert(path, decoder=FEW, out_dir=os.path.join(self.tmp, "few"))
        self.assertEqual((result["n_cells_selected"], result["n_groups"], result["n_profiles"]), (N_CELLS, 16, 16))
        self.assertEqual(result["k"], 3)

    def test_conditions_choose_the_cells_and_a_column_keeps_kinds_apart(self):
        counts = make_counts()
        types = cell_types()
        samples = ["s1"] * 30 + ["s2"] * 20
        path = write_h5ad(os.path.join(self.tmp, "a.h5ad"), counts, layout="csc", obs={"cell_type": types, "sample": samples})
        target = prepare.DATASETS[FEW]["target"]
        selected = np.array([t == "A" for t in types])
        expected, n_profiles = reference_mean(counts, 3, target, selected, types)
        result, genes, values = self.convert(
            path, conditions=[{"column": "cell_type", "values": ["A"]}], group_column="cell_type", out_dir=os.path.join(self.tmp, "one")
        )
        self.assertMatchesReference(
            result, genes, values, expected, n_cells_selected=25, n_profiles=n_profiles, group_column="cell_type"
        )
        # Only kind A was selected, so the split by kind gives that one table.
        self.assertEqual([(g["label"], g["csv_path"].rsplit("/", 1)[-1]) for g in result["groups"]], [("A", "expression.csv")])
        # Split by sample instead, with kind A picked: one table per sample.
        result = self.convert(
            path,
            conditions=[{"column": "cell_type", "values": ["A"]}],
            group_column="sample",
            out_dir=os.path.join(self.tmp, "bysample"),
        )[0]
        self.assertEqual([g["label"] for g in result["groups"]], ["s1", "s2"])
        for group, sample in zip(result["groups"], ("s1", "s2")):
            rows = selected & np.array([s == sample for s in samples])
            expected, n_profiles = reference_mean(counts, 3, target, rows)
            self.assertMatchesReference(*self.view({**result, "groups": [group]}), expected, n_profiles=n_profiles)
        # A filter that leaves none of the chosen groups is a file with no cell.
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path, group_column="sample", group_values=["s1"], conditions=[{"column": "sample", "values": ["s2"]}], out_dir=os.path.join(self.tmp, "none"))
        self.assertIn("没有选中任何细胞", str(ctx.exception))
        self.assertEqual(result["conditions"], [{"column": "cell_type", "values": ["A"]}])
        # Two conditions are joined with and.
        both = selected & np.array([s == "s1" for s in samples])
        expected, n_profiles = reference_mean(counts, 3, target, both)
        result, genes, values = self.convert(
            path,
            conditions=[{"column": "cell_type", "values": ["A"]}, {"column": "sample", "values": ["s1"]}],
            out_dir=os.path.join(self.tmp, "two"),
        )
        self.assertMatchesReference(result, genes, values, expected, n_cells_selected=15, n_profiles=n_profiles)
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path, conditions=[{"column": "cell_type", "values": ["nobody"]}])
        self.assertIn("没有选中任何细胞", str(ctx.exception))
        with self.assertRaises(prepare.PrepareError):
            self.convert(path, conditions=[{"column": "no_such_column", "values": ["A"]}])

    def test_a_column_gives_one_table_per_value_wherever_its_cells_are(self):
        # The kinds alternate cell by cell, as they do in many a file: every
        # layout still makes pseudobulks of about k cells of one kind, and
        # each kind gets a table of its own; the two are never averaged.
        counts = make_counts()
        types = cell_types()
        target = prepare.DATASETS[FEW]["target"]
        wanted = [reference_mean(counts, 3, target, np.array([t == kind for t in types])) for kind in ("A", "B")]
        files = {
            "csr": lambda p: write_h5ad(p, counts, obs={"cell_type": types}),
            "csc": lambda p: write_h5ad(p, counts, layout="csc", obs={"cell_type": types}),
            "dense": lambda p: write_h5ad(p, counts, layout="dense", obs={"cell_type": types}),
        }
        for label, write in files.items():
            with self.subTest(file=label):
                path = write(os.path.join(self.tmp, f"{label}.h5ad"))
                result = prepare.convert(
                    {"path": path, "decoder": FEW, "out_dir": os.path.join(self.tmp, "s" + label), "group_column": "cell_type"},
                    self.model,
                )
                self.assertEqual((result["n_cells_selected"], result["group_column"], result["group_values"]), (N_CELLS, "cell_type", ["A", "B"]))
                self.assertEqual([(g["label"], g["n_cells_selected"], g["n_groups"]) for g in result["groups"]], [("A", 25, 8), ("B", 25, 8)])
                self.assertEqual([os.path.basename(g["csv_path"]) for g in result["groups"]], ["group_0.csv", "group_1.csv"])
                for group, (expected, n_profiles) in zip(result["groups"], wanted):
                    self.assertMatchesReference(*self.view({**result, "groups": [group]}), expected, n_profiles=n_profiles)
                    self.assertEqual(group["n_profiles"], n_profiles)
        # The values to make can be chosen, and come back in the order asked.
        path = files["csr"](os.path.join(self.tmp, "chosen.h5ad"))
        result = self.convert(path, group_column="cell_type", group_values=["B"], out_dir=os.path.join(self.tmp, "chosen"))[0]
        self.assertEqual([(g["label"], g["n_cells_selected"]) for g in result["groups"]], [("B", 25)])
        self.assertEqual(result["group_values"], ["B"])
        self.assertTrue(os.path.isfile(os.path.join(self.tmp, "chosen", "expression.csv")), "one group: one expression.csv")
        # A group with no cell left after the filters is not made.
        result = self.convert(
            path, group_column="cell_type", conditions=[{"column": "cell_type", "values": ["A"]}], out_dir=os.path.join(self.tmp, "left")
        )[0]
        self.assertEqual([g["label"] for g in result["groups"]], ["A"])
        # More groups than one conversion makes is refused before anything is read.
        many = [f"c{i}" for i in range(N_CELLS)]
        path = write_h5ad(os.path.join(self.tmp, "many.h5ad"), counts, obs={"cell": many})
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path, group_column="cell")
        self.assertIn("40 组", str(ctx.exception))
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path, group_column="cell", group_values=[f"c{i}" for i in range(41)])
        self.assertIn("少选", str(ctx.exception))
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path, group_column="cell", group_values=["c0", "nobody"])
        self.assertIn("nobody", str(ctx.exception))
        # A column of numbers cannot split; a missing value is in no group.
        path = os.path.join(self.tmp, "num.h5ad")
        write_h5ad(path, counts)
        with prepare.h5py.File(path, "a") as f:
            f["obs"].create_dataset("n_genes", data=np.arange(N_CELLS) % 3)
            f["obs"].attrs["column-order"] = ["n_genes"]
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path, group_column="n_genes")
        self.assertIn("数值", str(ctx.exception))
        # A value that is missing (the code -1 of a categorical) is in no group.
        path = write_h5ad(os.path.join(self.tmp, "na.h5ad"), counts, obs={"sample": ["s1"] * 10 + ["s2"] * 10 + ["s1"] * 30})
        with prepare.h5py.File(path, "a") as f:
            f["obs"]["sample/codes"][20:] = -1
        result = self.convert(path, group_column="sample", out_dir=os.path.join(self.tmp, "na"))[0]
        self.assertEqual([(g["label"], g["n_cells_selected"]) for g in result["groups"]], [("s1", 10), ("s2", 10)])
        self.assertEqual(result["n_cells_total"], N_CELLS)

    def test_cells_with_few_genes_are_left_out_when_asked(self):
        counts = make_counts()
        counts[3] = 0
        counts[5] = 0
        detected = (counts != 0).sum(axis=1)
        min_genes = int(detected[detected > 0].min())
        selected = detected >= min_genes
        expected, n_profiles = reference_mean(counts, 3, prepare.DATASETS[FEW]["target"], selected)
        paths = {
            "csr": write_h5ad(os.path.join(self.tmp, "a.h5ad"), counts),
            "csc": write_h5ad(os.path.join(self.tmp, "b.h5ad"), counts, layout="csc"),
            "dense": write_h5ad(os.path.join(self.tmp, "c.h5ad"), counts, layout="dense"),
            "mtx": write_mtx(os.path.join(self.tmp, "mtx"), counts),
        }
        for label, path in paths.items():
            with self.subTest(file=label):
                result, genes, values = self.convert(path, min_genes=min_genes, out_dir=os.path.join(self.tmp, "g" + label))
                self.assertMatchesReference(result, genes, values, expected, n_cells_selected=47, n_profiles=n_profiles)
                self.assertEqual(result["min_genes"], min_genes)
                self.assertTrue(any("没有用上" in warning for warning in result["warnings"]), result["warnings"])

    def test_the_stored_values_can_be_averaged_as_they_are(self):
        counts = make_counts()
        normalized = np.log1p(counts / np.maximum(1, counts.sum(axis=1, keepdims=True)) * 1e4)
        path = write_h5ad(os.path.join(self.tmp, "n.h5ad"), normalized)
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path)
        self.assertIn("原始计数", str(ctx.exception))
        result, genes, values = self.convert(path, mode="asis", out_dir=os.path.join(self.tmp, "asis"))
        position = {gene: i for i, gene in enumerate(PANEL)}
        expected = np.zeros(N_PANEL)
        for column, symbol in enumerate(SYMBOLS):
            name = symbol[:-2] if symbol.endswith("-1") else symbol
            if name in position:
                expected[position[name]] += normalized[:, column].mean()
        self.assertMatchesReference(result, genes, values, expected, mode="asis", n_profiles=N_CELLS)
        self.assertTrue(any("按文件原值" in warning for warning in result["warnings"]))

    def test_counts_are_found_in_the_raw_frame_or_a_layer(self):
        counts = make_counts()
        normalized = np.log1p(counts.astype(np.float64))
        normalized[1] = 0
        path = write_h5ad(os.path.join(self.tmp, "r.h5ad"), normalized, raw=counts, layers={"counts": counts})
        info = prepare.inspect(path)
        self.assertEqual([s["id"] for s in info["count_sources"]], ["X", "raw/X", "layers/counts"])
        self.assertEqual([s["integer"] for s in info["count_sources"]], [False, True, True])
        self.assertEqual(info["count_source"], "raw/X")
        guessed = self.convert(path, out_dir=os.path.join(self.tmp, "guess"))[0]
        chosen = self.convert(path, count_source="layers/counts", out_dir=os.path.join(self.tmp, "layer"))[0]
        self.assertEqual((guessed["count_source"], chosen["count_source"]), ("raw/X", "layers/counts"))
        expected, n_profiles = reference_mean(counts, 3, prepare.DATASETS[FEW]["target"])
        self.assertMatchesReference(chosen, *read_table(chosen["csv_path"]), expected, n_profiles=n_profiles)
        with self.assertRaises(prepare.PrepareError):
            self.convert(path, count_source="X")

    def test_symbols_stored_as_categories_are_read(self):
        # The files of the lab are written this way.
        path = write_h5ad(os.path.join(self.tmp, "cat.h5ad"), make_counts(), layout="csc", categorical_symbols=True)
        self.assertEqual(prepare.inspect(path)["gene_column"], "var/gene_symbols")
        expected, n_profiles = reference_mean(make_counts(), 3, prepare.DATASETS[FEW]["target"])
        self.assertMatchesReference(*self.convert(path), expected, n_profiles=n_profiles)


    def test_a_pseudobulk_is_scaled_to_the_table_before_the_log(self):
        # A file whose genes are exactly the panel and whose cells fill one
        # group: the one profile sums to S once the log is undone. (Their mean
        # over several groups would not: the log is taken per group.)
        counts = np.random.default_rng(3).poisson(2.0, size=(20, N_PANEL)).astype(np.int64)
        path = write_h5ad(os.path.join(self.tmp, "panel.h5ad"), counts, symbols=list(PANEL))
        spec = prepare.DATASETS[MANY]
        result, genes, values = self.convert(path, decoder=MANY)
        self.assertEqual((genes, result["n_groups"], result["n_profiles"], result["n_genes_matched"]), (PANEL, 1, 1, N_PANEL))
        self.assertAlmostEqual(float(np.expm1(values).sum()), spec["target"], places=3)
        self.assertFalse(any("没有计入平均" in warning for warning in result["warnings"]))

    def test_a_file_of_ensembl_ids_only_is_refused_with_a_hint(self):
        path = write_h5ad(os.path.join(self.tmp, "ids.h5ad"), make_counts(), symbols=None)
        self.assertIsNone(prepare.inspect(path)["gene_column"])
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path)
        self.assertIn("基因符号", str(ctx.exception))

    def test_too_few_panel_genes_is_refused(self):
        others = [f"OTHER{i:03d}" for i in range(N_GENES)]
        path = write_h5ad(os.path.join(self.tmp, "other.h5ad"), make_counts(), symbols=others)
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path)
        self.assertIn("只匹配到", str(ctx.exception))

    def test_decoders_without_a_pseudobulk_size(self):
        path = write_h5ad(os.path.join(self.tmp, "a.h5ad"), make_counts())
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path, decoder="l1000")
        self.assertIn("bulk", str(ctx.exception))
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path, decoder="tisch", mode="pseudobulk")
        self.assertIn("按文件原值", str(ctx.exception))
        # A model with a pseudobulk size is not normalised cell by cell.
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path, mode="cellnorm")
        self.assertIn("按细胞归一化", str(ctx.exception))
        with self.assertRaises(prepare.PrepareError):
            self.convert(path, decoder="no_such_decoder")
        # TISCH's way is the one pipeline of tisch: counts are scaled cell by
        # cell, and nothing is left to warn about.
        result = self.convert(path, decoder="tisch", out_dir=os.path.join(self.tmp, "tisch"))[0]
        self.assertEqual((result["mode"], result["k"], result["target"], result["cell_target"]), ("cellnorm", None, None, 10000))
        self.assertFalse(any("TISCH" in warning for warning in result["warnings"]), result["warnings"])

    def test_counts_are_normalised_cell_by_cell_for_tisch(self):
        # Every cell is scaled to 10,000 over every gene of the file, then
        # log1p-transformed, as scanpy's normalize_total and log1p do (and
        # TISCH itself: its files sum to exactly that in every cell).
        counts = make_counts()
        panel = {gene: i for i, gene in enumerate(PANEL)}

        def reduced(matrix: np.ndarray) -> np.ndarray:
            out = np.zeros((matrix.shape[0], N_PANEL))
            for column, symbol in enumerate(SYMBOLS):
                name = symbol[:-2] if symbol.endswith("-1") else symbol
                if name in panel:
                    out[:, panel[name]] += matrix[:, column]
            return out

        # The file holds genes outside the panel: they count towards a cell's size.
        totals = counts.sum(axis=1, keepdims=True)
        normalized = np.zeros_like(counts, dtype=np.float64)
        np.divide(counts * 1e4, totals, out=normalized, where=totals > 0)
        normalized = np.log1p(normalized)
        expected = reduced(normalized).sum(axis=0) / N_CELLS
        files = {
            "csr": lambda d, p: write_h5ad(p, counts, obs={"cell_type": cell_types()}),
            "csc": lambda d, p: write_h5ad(p, counts, layout="csc", obs={"cell_type": cell_types()}),
            "dense": lambda d, p: write_h5ad(p, counts, layout="dense", obs={"cell_type": cell_types()}),
            "10x": lambda d, p: write_10x(p, counts),
            "mtx": lambda d, p: write_mtx(os.path.join(d, "mtx"), counts),
        }
        for label, write in files.items():
            with self.subTest(file=label):
                folder = os.path.join(self.tmp, f"cn_{label}")
                os.makedirs(folder)
                path = write(folder, os.path.join(folder, "cells." + ("h5" if label == "10x" else "h5ad")))
                result, genes, values = self.convert(path, decoder="tisch", out_dir=os.path.join(folder, "out"))
                self.assertEqual(genes, PANEL[:N_MATCHED])
                np.testing.assert_allclose(values, expected[[i for i, gene in enumerate(PANEL) if gene in set(genes)]], rtol=1e-7, atol=1e-9)
                self.assertEqual((result["mode"], result["n_profiles"], result["n_groups"]), ("cellnorm", N_CELLS, N_CELLS))
                # Split by kind of cell, the same pipeline runs per kind.
                split = self.convert(
                    path, decoder="tisch", group_column="cell_type", out_dir=os.path.join(folder, "split")
                )[0] if label != "mtx" and label != "10x" else None
                if split is not None:
                    for group, kind in zip(split["groups"], ("A", "B")):
                        rows = np.array([t == kind for t in cell_types()])
                        _g, table = read_table(group["csv_path"])
                        self.assertEqual(group["label"], kind)
                        np.testing.assert_allclose(
                            table, (reduced(normalized)[rows].sum(axis=0) / rows.sum())[[i for i, gene in enumerate(PANEL) if gene in set(genes)]],
                            rtol=1e-7, atol=1e-9,
                        )
        # Values that already are so are averaged as they are, to the same end;
        # the window need not say which way: the values do.
        path = write_h5ad(os.path.join(self.tmp, "ready.h5ad"), normalized)
        stored = self.convert(path, decoder="tisch", out_dir=os.path.join(self.tmp, "ready"))[0]
        self.assertEqual(stored["mode"], "asis")
        np.testing.assert_allclose(read_table(stored["groups"][0]["csv_path"])[1], values, rtol=1e-6, atol=1e-9)
        self.assertFalse(any("TISCH" in warning for warning in stored["warnings"]), stored["warnings"])
        # The way there is told: the slot is described.
        source = prepare.inspect(path)["count_sources"][0]
        self.assertEqual((source["integer"], source["kind"], source["scale"]["base"]), (False, "lognorm", "e"))
        self.assertAlmostEqual(source["scale"]["total"], 10000.0, places=1)
        self.assertEqual(source["cells_checked"], N_CELLS - 1)  # the empty cell is not one
        # Counts are judged on their values alone: no cell is read whole.
        plain = prepare.inspect(write_h5ad(os.path.join(self.tmp, "c.h5ad"), counts))["count_sources"][0]
        self.assertEqual((plain["integer"], plain["cells_checked"], plain["kind"], plain["values_checked"] > 0), (True, 0, "counts", True))
        # Values on another scale are averaged too, but it is said.
        other = write_h5ad(os.path.join(self.tmp, "other.h5ad"), normalized * 2.0)
        averaged = self.convert(other, decoder="tisch", mode="asis", out_dir=os.path.join(self.tmp, "other"))[0]
        self.assertTrue(any("不是 TISCH 的归一化方式" in warning for warning in averaged["warnings"]), averaged["warnings"])
        # Counts are what the pipeline needs.
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path, decoder="tisch", mode="cellnorm", out_dir=os.path.join(self.tmp, "notcounts"))
        self.assertIn("原始计数", str(ctx.exception))

    def test_the_table_is_read_by_the_engine_as_it_is(self):
        path = write_h5ad(os.path.join(self.tmp, "a.h5ad"), make_counts())
        result, genes, values = self.convert(path)
        expression, matched, total = engine.CellGemmaEngine(self.model, self.model).load_expression(
            result["csv_path"], {"genes": PANEL, "control_mean": np.zeros(N_PANEL)}
        )
        self.assertEqual((matched, total), (N_MATCHED, N_MATCHED))
        np.testing.assert_allclose(expression[[PANEL.index(g) for g in genes]], values, rtol=1e-7, atol=1e-12)
        # The rest of the panel is left at zero, as for any uploaded table.
        self.assertEqual(expression[N_MATCHED:].tolist(), [0.0] * (N_PANEL - N_MATCHED))

    def test_a_matrix_market_file_sorted_by_gene_is_refused(self):
        path = write_mtx(os.path.join(self.tmp, "bygene"), make_counts(), by_gene=True)
        with self.assertRaises(prepare.PrepareError) as ctx:
            self.convert(path)
        self.assertIn("按细胞排列", str(ctx.exception))

    def test_missing_and_unsupported_files(self):
        with self.assertRaises(prepare.PrepareError) as ctx:
            prepare.convert({"path": os.path.join(self.tmp, "nope.h5ad"), "decoder": FEW, "out_dir": self.tmp}, self.model)
        self.assertIn("找不到文件", str(ctx.exception))
        junk = os.path.join(self.tmp, "junk.h5ad")
        with open(junk, "wb") as f:
            f.write(b"this is not an HDF5 file")
        with self.assertRaises(prepare.PrepareError) as ctx:
            prepare.inspect(junk)
        self.assertIn("HDF5", str(ctx.exception))
        other = os.path.join(self.tmp, "cells.zip")
        open(other, "wb").close()
        with self.assertRaises(prepare.PrepareError) as ctx:
            prepare.inspect(other)
        self.assertIn("暂不支持", str(ctx.exception))
        empty = os.path.join(self.tmp, "empty")
        os.makedirs(empty)
        with self.assertRaises(prepare.PrepareError):
            prepare.inspect(empty)
        self.assertEqual(prepare.friendly_error(prepare.PrepareError("x")), "x")
        self.assertTrue(prepare.friendly_error(OSError("disk")).startswith("OSError: "))


@unittest.skipUnless(prepare.h5py is not None, "h5py is not installed")
class InspectTests(PrepareTestCase):
    def test_an_h5ad_is_described(self):
        path = write_h5ad(
            os.path.join(self.tmp, "a.h5ad"), make_counts(), layout="csc", obs={"cell_type": cell_types()}, compressed=True
        )
        info = prepare.inspect(path)
        self.assertEqual((info["kind"], info["n_cells"], info["n_genes"], info["layout"]), ("h5ad", N_CELLS, N_GENES, "csc"))
        self.assertEqual((info["count_sources"][0]["integer"], info["count_sources"][0]["compressed"]), (True, True))
        self.assertEqual((info["count_source"], info["gene_column"], info["name"]), ("X", "var/gene_symbols", "a.h5ad"))
        self.assertGreater(info["size"], 0)
        column = info["obs_columns"][0]
        self.assertEqual((column["name"], column["kind"], column["n_values"]), ("cell_type", "categorical", 2))
        self.assertEqual([(v["value"], v["count"]) for v in column["values"]], [("A", 25), ("B", 25)])

    def test_a_10x_file_is_described_under_both_namings(self):
        for v3, column in ((True, "features/name"), (False, "genes/genes")):
            info = prepare.inspect(write_10x(os.path.join(self.tmp, f"{v3}.h5"), make_counts(), v3=v3))
            with self.subTest(v3=v3):
                self.assertEqual((info["kind"], info["n_cells"], info["n_genes"]), ("h5", N_CELLS, N_GENES))
                self.assertEqual(info["gene_column"], column)
                self.assertTrue(info["count_sources"][0]["integer"])
                self.assertEqual(info["obs_columns"], [])

    def test_a_matrix_market_folder_is_described(self):
        matrix = write_mtx(os.path.join(self.tmp, "mtx"), make_counts(), gz=True)
        nonzeros = int((make_counts() != 0).sum())
        for path in (matrix, os.path.join(self.tmp, "mtx")):
            info = prepare.inspect(path)
            with self.subTest(path=path):
                self.assertEqual((info["kind"], info["n_cells"], info["n_genes"], info["nnz"]), ("mtx", N_CELLS, N_GENES, nonzeros))
                self.assertEqual(info["gene_column"], "features/2")  # the second column holds the symbols
                self.assertTrue(info["compressed"])
                self.assertTrue(info["count_sources"][0]["integer"])


@unittest.skipUnless(prepare.h5py is not None, "h5py is not installed")
class ServeTests(PrepareTestCase):
    def _serve(self, requests: list[str]) -> list[dict]:
        """The replies of the resident loop to the request lines given, the model never loaded."""
        args = engine.build_arg_parser().parse_args(["--serve", "--prepare", "--model", self.model])
        captured = io.StringIO()
        real_out, real_in = sys.stdout, sys.stdin
        sys.stdin = io.StringIO("\n".join(requests) + "\n")
        sys.stdout = captured
        try:
            with mock.patch.object(engine, "_load_mlx_lm", side_effect=AssertionError("the model must not be loaded")):
                code = engine.run_prepare_serve(args)
        finally:
            sys.stdout, sys.stdin = real_out, real_in
            engine.PROTOCOL_OUT = real_out
        self.assertEqual(code, 0)
        return [json.loads(line) for line in captured.getvalue().splitlines()]

    def test_the_loop_answers_over_the_resident_protocol_and_never_loads_the_model(self):
        path = write_10x(os.path.join(self.tmp, "m.h5"), make_counts())
        out_dir = os.path.join(self.tmp, "out")
        replies = self._serve([
            json.dumps({"id": 1, "type": "inspect", "path": path}),
            json.dumps({"id": 2, "type": "convert", "params": {"path": path, "decoder": FEW, "out_dir": out_dir}}),
            json.dumps({"id": 3, "type": "nonsense"}),
            "this is not json",
            json.dumps({"id": 9, "type": "inspect", "path": os.path.join(self.tmp, "missing.h5ad")}),
            json.dumps({"type": "shutdown"}),
            json.dumps({"id": 4, "type": "inspect", "path": path}),  # never read
        ])
        self.assertEqual(replies[0]["type"], "ready")
        self.assertTrue(replies[0]["prepare"])
        self.assertEqual({row["id"] for row in replies[0]["datasets"]}, set(engine.DECODER_ORDER))
        events = [reply for reply in replies[1:] if reply["type"] != "progress"]
        self.assertEqual(
            [(reply["type"], reply["id"]) for reply in events],
            [("result", 1), ("result", 2), ("error", 3), ("error", None), ("error", 9)],
        )
        self.assertEqual(events[0]["data"]["kind"], "h5")
        self.assertEqual(events[1]["data"]["n_cells_selected"], N_CELLS)
        self.assertIn("nonsense", events[2]["message"])
        self.assertIn("bad json", events[3]["message"])
        self.assertIn("找不到文件", events[4]["message"])
        progress = [reply for reply in replies if reply["type"] == "progress"]
        self.assertEqual({reply["id"] for reply in progress}, {2})
        self.assertEqual(progress[-1]["fraction"], 1.0)
        self.assertEqual(progress[-1]["message"], f"{N_CELLS} / {N_CELLS} 个细胞")

    def test_each_request_is_answered_in_its_own_language(self):
        path = write_10x(os.path.join(self.tmp, "m.h5"), make_counts())
        missing = os.path.join(self.tmp, "missing.h5ad")
        english = {"path": path, "decoder": FEW, "out_dir": os.path.join(self.tmp, "out-en"), "min_genes": 1}
        replies = self._serve([
            json.dumps({"id": 1, "type": "inspect", "path": missing}),
            json.dumps({"id": 2, "type": "inspect", "path": missing, "lang": "en"}),
            json.dumps({"id": 3, "type": "convert", "lang": "en", "params": english}),
            json.dumps({"id": 4, "type": "inspect", "path": missing}),  # the language of the one before does not carry over
            json.dumps({"id": 5, "type": "nonsense", "lang": "en"}),
            json.dumps({"type": "shutdown"}),
        ])
        said = {reply["id"]: reply for reply in replies if reply["type"] in ("result", "error")}
        self.assertEqual(said[1]["message"], f"找不到文件: {missing}")
        self.assertEqual(said[2]["message"], f"File not found: {missing}")
        self.assertEqual(said[4]["message"], f"找不到文件: {missing}")
        self.assertIn("of a kind that is not known: nonsense", said[5]["message"])
        # The empty cell of the file was left out, and that is said in English too.
        self.assertEqual(
            said[3]["data"]["warnings"],
            ["Cells not used for detecting too few genes (fewer than 1): 1"],
        )
        lines = [reply["message"] for reply in replies if reply["type"] == "progress" and reply["id"] == 3]
        self.assertTrue(lines, "a conversion reports progress")
        self.assertEqual(lines[-1], f"{N_CELLS} / {N_CELLS} cells")
        self.assertEqual([line for line in lines if CJK.search(line)], [])


@unittest.skipUnless(prepare.h5py is not None, "h5py is not installed")
class ValueScaleTests(PrepareTestCase):
    """What inspect says about each place the counts could be read from."""

    def test_counts_and_the_common_normalisations_are_told_apart_in_every_layout(self):
        counts = make_counts()
        totals = counts.sum(axis=1, keepdims=True)
        share = np.divide(counts, totals, out=np.zeros(counts.shape), where=totals > 0)
        cases = (
            ("counts", counts.astype(np.float64), "counts", None),
            # scanpy's normalize_total and log1p, which is how TISCH ships.
            ("scanpy", np.log1p(share * 1e4), "lognorm", {"base": "e", "total": 1e4}),
            ("log2", np.log2(1.0 + share * 1e5), "lognorm", {"base": "2", "total": 1e5}),
            ("linear", share * 1e4, "scaled", {"total": 1e4}),
            # Scaled around zero, as regress_out or sc.pp.scale leaves them.
            ("zscore", (counts - counts.mean(axis=0)) / 3.0, "other", None),
        )
        for layout in ("csr", "csc", "dense"):
            for label, matrix, kind, scale in cases:
                with self.subTest(layout=layout, values=label):
                    path = write_h5ad(os.path.join(self.tmp, f"{layout}{label}.h5ad"), matrix, layout=layout)
                    source = prepare.inspect(path)["count_sources"][0]
                    self.assertEqual((source["integer"], source["kind"]), (kind == "counts", kind))
                    self.assertGreater(source["max_value"], 0)
                    self.assertGreater(source["values_checked"], 1000)
                    if scale is None:
                        self.assertIsNone(source["scale"])
                    else:
                        self.assertEqual(source["scale"].get("base"), scale.get("base"))
                        self.assertAlmostEqual(source["scale"]["total"] / scale["total"], 1.0, places=2)
                    # Only counts can be pseudobulked; the rest is said why.
                    if kind == "counts":
                        continue
                    with self.assertRaises(prepare.PrepareError) as ctx:
                        self.convert(path, out_dir=os.path.join(self.tmp, "o" + layout + label))
                    self.assertIn("原始计数", str(ctx.exception))

        # Stored cell by cell (10x) and as text (Matrix Market): the same.
        for label, matrix, kind, scale in cases[:3]:
            with self.subTest(file="10x", values=label):
                source = prepare.inspect(write_10x(os.path.join(self.tmp, f"10x{label}.h5"), matrix))["count_sources"][0]
                self.assertEqual((source["integer"], source["kind"]), (kind == "counts", kind))
                if scale:
                    self.assertEqual(source["scale"]["base"], scale["base"])
                    self.assertAlmostEqual(source["scale"]["total"] / scale["total"], 1.0, places=2)
            with self.subTest(file="mtx", values=label):
                folder = write_mtx(os.path.join(self.tmp, f"mtx{label}"), matrix)
                source = prepare.inspect(folder)["count_sources"][0]
                self.assertEqual((source["integer"], source["kind"]), (kind == "counts", kind))
                if scale:
                    self.assertEqual(source["scale"]["base"], scale["base"])
                    self.assertAlmostEqual(source["scale"]["total"] / scale["total"], 1.0, places=1)
        # The guess falls back to X, and says that it is not counts.
        self.assertEqual(prepare.inspect(write_10x(os.path.join(self.tmp, "z.h5"), cases[4][1]))["count_source"], "matrix")

    def test_a_feature_type_of_gene_is_a_gene_too(self):
        # TISCH's files name the type "Gene", not Cell Ranger's "Gene
        # Expression"; an antibody capture is not a gene either way.
        n = 20
        counts = make_counts(n)
        types = ["Gene"] * (N_GENES - 2) + ["Antibody Capture"] * 2
        path = write_10x(os.path.join(self.tmp, "tisch.h5"), counts, barcodes=[f"s{i % 2}@AA{i}-1" for i in range(n)], types=types)
        info = prepare.inspect(path)
        self.assertEqual((info["non_gene_features"], info["gene_column"]), (2, "features/name"))
        result = self.convert(path, decoder="tisch", out_dir=os.path.join(self.tmp, "tisch"))[0]
        self.assertEqual((result["mode"], result["n_genes_file"], result["n_genes_matched"]), ("cellnorm", N_GENES, N_MATCHED))
        # The last two rows are not genes, and one panel gene sits before them.
        self.assertEqual(result["groups"][0]["n_cells_selected"], n)

    def test_the_sample_a_barcode_was_written_with_is_a_column(self):
        # TISCH writes `sample1@ACGT…-1`: the part before the "@" is a sample.
        n = 40
        counts = make_counts(n)
        totals = counts.sum(axis=1, keepdims=True)
        normalized = np.log1p(np.divide(counts, totals, out=np.zeros(counts.shape), where=totals > 0) * 1e4)
        barcodes = [f"sample{i % 2 + 1}@AA{i:04d}-1" for i in range(n)]
        path = write_10x(os.path.join(self.tmp, "tisch.h5"), normalized, barcodes=barcodes)
        info = prepare.inspect(path)
        column = info["obs_columns"][0]
        self.assertEqual((column["name"], column["derived"], column["n_values"]), (prepare.BARCODE_SAMPLE, "barcode", 2))
        self.assertEqual([(v["value"], v["count"]) for v in column["values"]], [("sample1", 20), ("sample2", 20)])
        self.assertEqual(info["count_sources"][0]["kind"], "lognorm")
        result = prepare.convert(
            {
                "path": path,
                "decoder": "tisch",
                "out_dir": os.path.join(self.tmp, "out"),
                "mode": "asis",
                "group_column": prepare.BARCODE_SAMPLE,
                "group_values": ["sample2"],
            },
            self.model,
        )
        self.assertEqual([(g["label"], g["n_cells_selected"]) for g in result["groups"]], [("sample2", 20)])
        position = {gene: i for i, gene in enumerate(PANEL)}
        expected = np.zeros(N_PANEL)
        for at, symbol in enumerate(SYMBOLS):
            name = symbol[:-2] if symbol.endswith("-1") else symbol
            if name in position:
                expected[position[name]] += normalized[1::2, at].mean()
        _genes, values = read_table(result["groups"][0]["csv_path"])
        np.testing.assert_allclose(values, expected[[i for i, gene in enumerate(PANEL) if gene in set(_genes)]], rtol=1e-6, atol=1e-9)
        # Barcodes without a sample give no column.
        self.assertEqual(prepare.inspect(write_10x(os.path.join(self.tmp, "plain.h5"), normalized))["obs_columns"], [])
        self.assertEqual(prepare._barcode_samples(["a@x", "b@x"] + [f"plain{i}" for i in range(100)]), [])

    def test_what_a_value_goes_with_in_the_other_columns_is_read_off_the_cells(self):
        n = 60
        samples = ["base"] * 30 + ["treated"] * 30
        path = write_h5ad(
            os.path.join(self.tmp, "facts.h5ad"),
            make_counts(n),
            obs={
                "Sample ID": samples,
                "Sampling time": ["Baseline"] * 30 + ["On-treatment"] * 30,
                "Cell type": ["A", "B"] * (n // 2),
                "Tissue": ["blood"] * n,
                # Left blank where there was no treatment to name.
                "Drug": [""] * 30 + ["Nivolumab"] * 30,
            },
        )
        columns = {column["name"]: column for column in prepare.inspect(path)["obs_columns"]}
        facts = {row["value"]: row["facts"] for row in columns["Sample ID"]["facts"]}
        self.assertEqual(
            facts,
            {
                "base": [("Sampling time", "Baseline")],
                "treated": [("Sampling time", "On-treatment"), ("Drug", "Nivolumab")],
            },
        )
        self.assertEqual(columns["Sampling time"]["facts"][0], {"value": "Baseline", "facts": [("Sample ID", "base")]})
        # A kind of cell found in both samples, and a column that is the same
        # everywhere, say nothing about a sample.
        self.assertNotIn("facts", columns["Cell type"])
        self.assertNotIn("facts", columns["Tissue"])


CONTROLS = os.path.normpath(os.path.join(ENGINE_DIR, "..", "model", "controls_sample.json"))


@unittest.skipUnless(os.path.isfile(CONTROLS), "the model folder is not present")
class CalibrationTests(unittest.TestCase):
    def test_the_shipped_control_profiles_are_pseudobulks_scaled_to_the_table(self):
        """Table M.4 against the shipped data.

        Every bundled control profile, once its log is undone, sums to exactly
        the table's S and sits on one lattice of whole counts, which is what a
        pseudobulk of raw counts scaled to S and log1p-transformed looks like.
        """
        with open(CONTROLS, encoding="utf-8") as f:
            controls = json.load(f)
        for name in ("tahoe", "k562"):
            spec = prepare.DATASETS[name]
            self.assertEqual(len(controls[name]["cells"]), 100)
            for cell in controls[name]["cells"]:
                scaled = np.expm1(np.asarray(cell["expression"], dtype=np.float64))
                self.assertAlmostEqual(
                    float(scaled.sum()), spec["target"], delta=0.01 * spec["target"], msg=f"{name} {cell['cell_id']}"
                )
                stored = scaled[scaled > 1e-9]
                counts = stored / stored.min()
                self.assertLess(
                    np.abs(counts - np.round(counts)).max(), 0.1, msg=f"{name} {cell['cell_id']}"
                )
            # The panel a conversion matches against is the one the controls list.
            panel = prepare.load_panel(os.path.join(os.path.dirname(CONTROLS), "decoders", name, "mean_delta_global.json"))
            self.assertEqual(set(panel), {g.upper() for g in controls[name]["genes"]})


if __name__ == "__main__":
    unittest.main()
