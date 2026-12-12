"""Data preparation sidecar of the resident engine.

``engine.py --serve --prepare --model <dir>`` starts this instead of the
prediction engine. The language model is never loaded: the model directory is
read only for the gene panels. Requests arrive as JSON lines and every reply
carries the request id::

    {"id": 1, "type": "inspect", "path": "<file>", "lang": "en"}
    {"id": 2, "type": "convert", "params": {...}, "lang": "en"}

What is said to the user (a refusal, a warning, a line of progress) is said
in the language of the request: ``lang`` is ``"en"`` for English and anything
else, or nothing, is Chinese.

A conversion follows the CellGemma technical report (Section M.2.2 and Table
M.4). The raw counts of k cells of the same kind are summed into one
micro-pseudobulk, the pseudobulk is scaled to the dataset's target library
size S and log1p-transformed, and the baseline is the mean over every
pseudobulk. Every selected cell belongs to exactly one of them.

The report groups the cells by balanced k-means in PCA space. That needs the
whole matrix in memory, so here the cells are cut into runs of k in file
order, within the group the user splits by. A file often holds several
samples, a treated one among them, and the report forms pseudobulks within an
experimental condition; so one table is written per group (a sample, a cell
type: whichever column is chosen) and nothing is averaged across groups.

TISCH2 comes as normalised by its source database (Table M.4 gives it no k
and no S): every cell scaled to 10,000 and log1p-transformed, which is what
scanpy's normalize_total and log1p do. Raw counts are normalised that way
here, each cell over every gene of the file; values that already are so are
averaged.

Nothing is held in memory in proportion to the number of cells measured: the
matrix is read in bounded pieces along whichever axis is contiguous on disk
(cells for CSR, dense, 10x HDF5 and Matrix Market files; genes for CSC, which
takes two passes).
"""
from __future__ import annotations

import gzip
import json
import os
import re
import time
from collections import Counter
from dataclasses import dataclass
from typing import Callable, Iterator

import numpy as np

try:
    import h5py
except ImportError:  # a host that only ever reads Matrix Market folders
    h5py = None

# Table M.4 of the technical report: cells per pseudobulk (k) and the library
# size each pseudobulk is scaled to (S). LINCS L1000 is bulk RNA-seq, so it
# has neither. The TISCH2 cohorts were taken as normalised by the source
# database, which scales every cell to 10,000 and takes log1p (the file
# BLCA_GSE130001_expression.h5 sums to exactly that in every cell): that is
# cell_target, and no pseudobulk is formed.
_NADIG_REPLOGLE = {"k": 3, "target": 12142, "source": "Nadig & Replogle Perturb-seq"}
DATASETS: dict[str, dict] = {
    "tahoe": {"k": 20, "target": 1543, "source": "Tahoe-100M"},
    "emeraldbay": {"k": 20, "target": 1988, "source": "EmeraldBay"},
    "sciplex": {"k": 10, "target": 1063, "source": "SciPlex 3"},
    "norman": {"k": 3, "target": 12441, "source": "Norman Combinatorial CRISPRa"},
    "k562": dict(_NADIG_REPLOGLE),
    "rpe1": dict(_NADIG_REPLOGLE),
    "hepg2": dict(_NADIG_REPLOGLE),
    "jurkat": dict(_NADIG_REPLOGLE),
    "vcc": {"k": 3, "target": 52343, "source": "Virtual Cell Challenge"},
    "parse": {"k": 3, "target": 52998, "source": "Parse 10M PBMC"},
    "dong": {"k": 3, "target": 2856, "source": "Dong PBMC"},
    "l1000": {"k": None, "target": None, "source": "LINCS L1000", "bulk": True},
    "tisch": {"k": None, "target": None, "cell_target": 10000, "source": "TISCH2 Cohorts"},
}

# Bounded pieces. A piece holds at most MAX_BLOCK_NNZ stored values and at
# most MAX_GROUPS_PER_BLOCK pseudobulks, so the dense (groups x panel) slab
# built from one stays around 15 MB. One million values keep the peak
# footprint of a conversion around 150 MB whatever the file size (two million
# took 240 MB and were no faster; measured on a 177 MB h5ad with vmmap).
MAX_BLOCK_NNZ = 1_000_000
MAX_GROUPS_PER_BLOCK = 96
# One conversion writes at most this many tables: one per group of the column
# the cells are split by.
MAX_GROUPS = 40
# Whole cells looked at to tell what scale a matrix's values are on, and how
# far from one another the totals of a normalised matrix may stray.
INSPECT_SAMPLE_CELLS = 200
SCALE_TOLERANCE = 0.02
# What a value of one annotation column goes with in the others is read over
# this many cells, among the columns with this many values at most.
FACT_SAMPLE_CELLS = 100_000
FACT_MAX_COLUMNS = 24
FACT_MAX_VALUES = 60
# Fewer cells than this make a noisy baseline when every cell counts as one.
MIN_QUIET_CELLS = 50
# The column of sample names read off barcodes written `sample@ACGT...`, the
# way TISCH writes them.
BARCODE_SAMPLE = "@sample"
ASIS_CELLS_PER_BLOCK = 2048
DENSE_BLOCK_CELLS = 128
MTX_CHUNK_BYTES = 32 * 1024 * 1024
INSPECT_SAMPLE_NNZ = 200_000
STRING_PREVIEW_ROWS = 200_000
TOP_VALUES = 200
MIN_MATCHED_GENES = 200

GENE_COLUMN_CANDIDATES = (
    "feature_name",
    "feature_names",
    "gene_symbol",
    "gene_symbols",
    "symbol",
    "gene",
    "genes",
    "gene_name",
    "gene_names",
    "genenames",
)
_ID_PREFIXES = (
    "ENSG",
    "ENSMUSG",
    "ENSRNOG",
    "ENSDARG",
    "ENSFMAT",
    "ENSLACG",
    "ENSPURG",
    "ENSONIG",
    "FBgn",
    "WBGene",
)
_SYMBOL_RE = re.compile(r"^[A-Za-z][A-Za-z0-9.\-]*$")

ProgressFn = Callable[[str, str, float | None], None]


# ------------------------------------------------------------------ language

# What is said to the user, in English. The key is the Chinese it is said in,
# with ``{names}`` standing for what it tells of the file. ``tests`` see to it
# that every Chinese line of this module is here and that both say the same
# names.
ENGLISH: dict[str, str] = {
    # The file
    "没有选择文件": "No file is chosen",
    "找不到文件: {path}": "File not found: {path}",
    "暂不支持 loom 文件，请先导出为 h5ad": "loom files are not supported yet; export the file as h5ad first",
    "打不开这个文件，它可能不是 HDF5 格式: {error}": "This file cannot be opened; it may not be in HDF5 format: {error}",
    "暂不支持这种文件，请选择 .h5ad、10x 导出的 .h5，或 MTX 文件夹里的 matrix.mtx": (
        "This kind of file is not supported; choose an .h5ad file, an .h5 file exported by 10x, "
        "or the matrix.mtx of an MTX folder"
    ),
    "这个引擎没有 HDF5 支持，读不了 h5ad 和 h5 文件": (
        "This engine was built without HDF5 support and cannot read h5ad and h5 files"
    ),
    "这个文件用了这里没有的压缩方式（hdf5plugin 一类插件写入的文件），请先另存为不带压缩的 h5ad": (
        "This file is compressed in a way that is not available here (a file written by a plugin "
        "such as hdf5plugin); save it again as an h5ad without compression"
    ),
    "打不开这个 HDF5 文件，它可能已损坏，或不是 HDF5 格式: {error}": (
        "This HDF5 file cannot be opened; it may be damaged, or not in HDF5 format: {error}"
    ),
    "这个文件里没有找到可以用的表达矩阵": "No expression matrix that can be used was found in this file",
    "{source} 的细胞数（{found}）和文件的 obs（{observed}）对不上": (
        "Cell counts differ: {source} has {found}, the obs of the file has {observed}"
    ),
    # What is stored in the file
    "这一列的存法这里不认识": "This column is stored in a way that is not known here",
    "这个稀疏矩阵没有记录它的形状": "This sparse matrix does not record its shape",
    "这个稀疏矩阵的存法这里不认识": "This sparse matrix is stored in a way that is not known here",
    "表达矩阵不是二维的": "The expression matrix is not two-dimensional",
    "选中的计数来源里有小数、负数或缺失值，它不是原始计数。请改选 raw/X 或 layers 里的计数，或者改用「按文件原值」。": (
        "The counts chosen hold decimals, negative values or missing ones, so they are not raw counts. "
        'Choose the counts in raw/X or in a layer, or use "The stored values" instead.'
    ),
    # Matrix Market
    "这个文件夹里没有 matrix.mtx 或 matrix.mtx.gz": "This folder has no matrix.mtx or matrix.mtx.gz",
    "只支持 coordinate 形式的 Matrix Market 文件（10x Cell Ranger 导出的那种）": (
        "Only Matrix Market files in coordinate form are supported (the kind 10x Cell Ranger exports)"
    ),
    "带对称信息的 Matrix Market 文件不支持，请导出为 general 形式": (
        "Matrix Market files marked as symmetric are not supported; export the file in general form"
    ),
    "matrix.mtx 在尺寸行之前就结束了": "matrix.mtx ends before its size line",
    "matrix.mtx 的尺寸行看不懂: {error}": "The size line of matrix.mtx cannot be read: {error}",
    "MTX 文件夹里需要有 matrix.mtx 和 features.tsv（或 genes.tsv）": (
        "An MTX folder needs matrix.mtx and features.tsv (or genes.tsv)"
    ),
    "matrix.mtx 的尺寸和 features.tsv、barcodes.tsv 的行数对不上，这些文件可能不是同一次导出的": (
        "The size of matrix.mtx does not match the rows of features.tsv and barcodes.tsv; "
        "these files may not come from the same export"
    ),
    "matrix.mtx 里有异常长的行": "matrix.mtx has a line that is far too long",
    "matrix.mtx 的内容不是每行三个数，文件可能不完整": (
        "The lines of matrix.mtx do not each hold three numbers; the file may be incomplete"
    ),
    "matrix.mtx 比它声明的条目数少，文件可能不完整": (
        "matrix.mtx has fewer entries than it declares; the file may be incomplete"
    ),
    "这个 matrix.mtx 不是按细胞排列的，需要 10x Cell Ranger 导出的格式": (
        "This matrix.mtx is not arranged by cells; it has to be in the format 10x Cell Ranger exports"
    ),
    "matrix.mtx 的下标超出了 features.tsv 或 barcodes.tsv 的行数": (
        "An index in matrix.mtx is beyond the rows of features.tsv or barcodes.tsv"
    ),
    # What is read, and from where
    "找不到基因符号列，请选写着基因符号（如 ACTB、GAPDH）的那一列": (
        "No column of gene symbols was found; choose the column that holds gene symbols (ACTB, GAPDH)"
    ),
    "文件里没有 obs 列 {name!r}": 'The file has no obs column "{name}"',
    "这个 10x 文件里没有基因名称，也没有基因编号": "This 10x file has neither gene names nor gene ids",
    "这个 10x 文件里基因表的行数和矩阵的基因数对不上": (
        "In this 10x file the rows of the gene table do not match the genes of the matrix"
    ),
    "这个 10x 文件里没有 obs 列 {name!r}：它不带细胞注释，只有条形码": (
        'This 10x file has no obs column "{name}": it carries barcodes only, and no annotation of its cells'
    ),
    "features.tsv 的行数和 matrix.mtx 的基因数对不上，读不了基因符号": (
        "The rows of features.tsv do not match the genes of matrix.mtx, so the gene symbols cannot be read"
    ),
    "Matrix Market 文件夹里没有 obs 列 {name!r}：它不带细胞注释": (
        'The Matrix Market folder has no obs column "{name}": it carries no annotation of its cells'
    ),
    "文件里没有 {where}，读不了基因符号": "The file has no {where}, so the gene symbols cannot be read",
    "计数来源 {source} 有 {expected} 个基因，而 {column} 有 {rows} 行，对不上。请换一个计数来源，或改选 raw/var 下面的基因符号列。": (
        "The counts {source} and the column {column} do not match: {expected} genes against {rows} rows. "
        "Choose other counts, or the column of gene symbols under raw/var."
    ),
    "第 {n} 列": "Column {n}",
    # Choosing the cells
    "这一列是数值，不能用来筛选细胞，请换一个带类别的列": (
        "This column holds numbers, so cells cannot be chosen by it; choose a column with categories"
    ),
    "分组列 {column!r} 没有取值，分不出组": 'The split column "{column}" has no values, so there is nothing to split',
    "分组列 {column!r} 里没有取值 {value!r}": 'The split column "{column}" has no value "{value}"',
    "一次最多为 {most} 组各生成一条基线，现在选了 {chosen} 组，请少选一些": (
        "At most {most} groups can each have a baseline made at a time, and {chosen} are chosen; choose fewer"
    ),
    "选中的细胞分成了 {n} 组，一次最多为 {most} 组各生成一条基线，请少选一些取值": (
        "The cells chosen fall into {n} groups, and at most {most} can each have a baseline made at a time; "
        "choose fewer values"
    ),
    "按这些条件没有选中任何细胞，请放宽筛选": "No cell is chosen under these conditions; loosen the filters",
    # The model
    "没有名为 {decoder!r} 的模型": 'There is no model called "{decoder}"',
    "l1000 对应的是 bulk 测序数据，不能用单细胞文件生成基线": (
        "l1000 is for bulk sequencing data; a baseline cannot be made for it from a single-cell file"
    ),
    "不认识的处理方式 {mode!r}": 'The way of processing "{mode}" is not known',
    "模型文件夹里没有 {decoder} 的基因面板，请先选择完整的模型文件夹": (
        "The model folder has no gene panel for {decoder}; choose the complete model folder first"
    ),
    "没有指定输出位置": "Nowhere to write was given",
    "这个模型没有对应的拟Bulk参数，只能用「按文件原值」": (
        'This model has no pseudobulk settings of its own; only "The stored values" can be used'
    ),
    "这个模型不是按细胞归一化的，不能用「每个细胞各自归一化」": (
        'This model is not normalized cell by cell; "Each cell on its own" cannot be used'
    ),
    "不认识的请求类型: {kind}": "The request is of a kind that is not known: {kind}",
    # What comes of it
    "文件里的基因符号只匹配到 {matched} 个面板基因（面板共 {panel} 个）。请确认选的是写着基因符号的那一列；只有 Ensembl 编号（ENSG 开头）的文件需要先补上符号列。": (
        "Genes of the panel matched by the gene symbols in the file: {matched} of {panel}. "
        "Make sure the column chosen is the one with gene symbols; a file with Ensembl ids only "
        "(ENSG...) needs a symbol column added first."
    ),
    "这一组只有 {n} 个细胞{how}，基线会有噪声": "Cells in this group: only {n}{how}, so the baseline will be noisy",
    "（每份拟Bulk由 {k} 个细胞组成）": " ({k} cells to a pseudobulk)",
    "这一组有 {n} 份拟Bulk里没有任何面板基因的计数，没有计入平均": (
        "Pseudobulks of this group left out of the average for holding no count of any panel gene: {n}"
    ),
    "面板里有 {missing} 个基因在文件里没有找到，它们在基线里记为 0": (
        "Genes of the panel not found in the file, 0 in the baseline: {missing}"
    ),
    "文件里的基因符号多数不是全大写（像是小鼠的写法），已按同名的人类基因匹配；模型是用人类数据训练的，结果仅供参考": (
        "Most gene symbols in the file are not all uppercase (the mouse way of writing them) and were "
        "matched to the human genes of the same name; the model was trained on human data, so take "
        "the result as a guide only"
    ),
    "按文件原值取平均，没有重新归一化。请确认文件的归一化方式与所选模型一致，否则数值尺度会对不上": (
        "The values are averaged as stored, with nothing normalized again. Make sure the file is "
        "normalized the way the model chosen expects, or the scale will not match."
    ),
    "有 {n} 个细胞检测到的基因少于 {min} 个，没有用上": "Cells not used for detecting too few genes (fewer than {min}): {n}",
    "文件的取值不是 TISCH 的归一化方式（每个细胞缩放到 {target:,} 后取自然对数），按原值取平均后数值尺度可能对不上{how}": (
        "The values are not normalized the TISCH way (every cell scaled to {target:,}, then the natural "
        "log taken); averaged as stored, the scale may not match{how}"
    ),
    "；这个文件是每个细胞缩放到 {total:g} 后{logged}": (
        "; in this file every cell was scaled to {total:g} and then {logged}"
    ),
    "取了自然对数": "the natural log was taken",
    "取了以 2 为底的对数": "a log to base 2 was taken",
    "；这个文件是每个细胞缩放到 {total:g}，没有取对数": (
        "; in this file every cell was scaled to {total:g}, without a log"
    ),
    # Progress
    "{done:,} / {total:,} 个基因": "{done:,} / {total:,} genes",
    "{done:,} / {total:,} 个细胞": "{done:,} / {total:,} cells",
}

# The language of the interface the user reads, told with each request.
_language = "zh"


def set_language(lang: str | None) -> None:
    """The language of what the user is told: ``"en"`` for English; anything else, Chinese."""
    global _language
    _language = lang if lang == "en" else "zh"


def say(text: str, **stands) -> str:
    """``text``, written in Chinese, in the user's language.

    What stands in it (``{names}``) comes from ``stands``. A text that has no
    line in ``ENGLISH`` is said as it is written."""
    template = ENGLISH.get(text, text) if _language == "en" else text
    return template.format(**stands)


class PrepareError(ValueError):
    """A refusal the user can act on. The message is shown as it is.

    The text is written in Chinese, with ``{names}`` where it tells of the
    file, and is said in the user's language (``say``)."""

    def __init__(self, text: str, **stands):
        super().__init__(say(text, **stands))


def friendly_error(exc: BaseException) -> str:
    """The message the host shows for a failure."""
    if isinstance(exc, PrepareError):
        return str(exc)
    return f"{type(exc).__name__}: {exc}"


# ---------------------------------------------------------------- datasets


def load_panel(path: str) -> list[str]:
    """The gene panel: the keys of a decoder's mean_delta_global.json."""
    with open(path, "r", encoding="utf-8") as f:
        raw = json.load(f)
    panel: list[str] = []
    seen: set[str] = set()
    for key in raw:
        gene = str(key).strip().upper()
        if gene and gene not in seen:
            seen.add(gene)
            panel.append(gene)
    return panel


def _panel_path(model_dir: str, decoder: str) -> str:
    return os.path.join(model_dir, "decoders", decoder, "mean_delta_global.json")


def dataset_list(model_dir: str) -> list[dict]:
    """The datasets with their k and S, and the panel size when installed."""
    out = []
    for name, spec in DATASETS.items():
        size = None
        if os.path.isfile(_panel_path(model_dir, name)):
            try:
                size = len(load_panel(_panel_path(model_dir, name)))
            except Exception:
                size = None
        out.append(
            {
                "id": name,
                "k": spec["k"],
                "target": spec["target"],
                "source": spec["source"],
                "bulk": bool(spec.get("bulk")),
                "cell_target": spec.get("cell_target"),
                "n_genes": size,
            }
        )
    return out


# ---------------------------------------------------------------- files


def classify(path: str) -> str:
    """h5ad, h5 (10x HDF5) or mtx (a Matrix Market folder); raises otherwise."""
    if not path:
        raise PrepareError("没有选择文件")
    if not os.path.exists(path):
        raise PrepareError("找不到文件: {path}", path=path)
    if os.path.isdir(path):
        if _mtx_matrix_path(path) is None:
            raise PrepareError("这个文件夹里没有 matrix.mtx 或 matrix.mtx.gz")
        return "mtx"
    ext = os.path.splitext(path)[1].lower()
    base = os.path.basename(path).lower()
    if base in ("matrix.mtx", "matrix.mtx.gz"):
        return "mtx"
    if ext == ".loom":
        raise PrepareError("暂不支持 loom 文件，请先导出为 h5ad")
    if ext == ".h5ad":
        return "h5ad"
    if ext in (".h5", ".hdf5"):
        _need_h5py()
        try:
            with _open_h5(path) as f:
                return "h5" if ("matrix" in f and "indptr" in f["matrix"]) else "h5ad"
        except PrepareError:
            raise
        except Exception as exc:
            raise PrepareError("打不开这个文件，它可能不是 HDF5 格式: {error}", error=exc) from exc
    raise PrepareError(
        "暂不支持这种文件，请选择 .h5ad、10x 导出的 .h5，或 MTX 文件夹里的 matrix.mtx"
    )


def _need_h5py() -> None:
    if h5py is None:
        raise PrepareError("这个引擎没有 HDF5 支持，读不了 h5ad 和 h5 文件")


def _open_h5(path: str):
    _need_h5py()
    try:
        return h5py.File(path, "r")
    except OSError as exc:
        text = str(exc)
        if "filter" in text.lower():
            raise PrepareError(
                "这个文件用了这里没有的压缩方式（hdf5plugin 一类插件写入的文件），"
                "请先另存为不带压缩的 h5ad"
            ) from exc
        raise PrepareError("打不开这个 HDF5 文件，它可能已损坏，或不是 HDF5 格式: {error}", error=text) from exc


def _file_info(path: str) -> dict:
    if os.path.isdir(path):
        return {
            "path": path,
            "name": os.path.basename(os.path.normpath(path)),
            "size": _dir_size(path),
            "dir": True,
        }
    return {
        "path": path,
        "name": os.path.basename(path),
        "size": os.path.getsize(path),
        "dir": False,
    }


def _dir_size(path: str) -> int:
    total = 0
    for root, _dirs, files in os.walk(path):
        for name in files:
            total += os.path.getsize(os.path.join(root, name))
    return total


# ------------------------------------------------------------ HDF5 helpers


def _text(value) -> str:
    if isinstance(value, bytes):
        return value.decode("utf-8", "replace")
    return str(value)


def _attr(node, name: str, default=None):
    try:
        value = node.attrs.get(name)
    except Exception:
        return default
    if value is None:
        return default
    if isinstance(value, np.ndarray):
        return [_text(v) for v in value.tolist()]
    if isinstance(value, np.generic):
        value = value.item()
    return _text(value) if isinstance(value, bytes) else value


def _strings(ds, start: int | None = None, stop: int | None = None) -> list[str]:
    """A string dataset as Python strings, whatever its encoding."""
    sl = slice(start, stop)
    if h5py.check_string_dtype(ds.dtype):
        return [s if isinstance(s, str) else s.decode("utf-8", "replace") for s in ds.asstr()[sl].tolist()]
    return [_text(v) for v in np.asarray(ds[sl]).tolist()]


def _column_kind(node) -> str:
    """categorical, string, boolean, integer, float, nullable-<kind> or unknown."""
    if isinstance(node, h5py.Dataset):
        dtype = node.dtype
        if h5py.check_string_dtype(dtype):
            return "string"
        if dtype.kind == "b":
            return "boolean"
        if dtype.kind in "iu":
            return "integer"
        if dtype.kind == "f":
            return "float"
        return "unknown"
    if "categories" in node and "codes" in node:
        return "categorical"
    if "values" in node and "mask" in node:
        return "nullable-" + _column_kind(node["values"])
    return "unknown"


def _read_categorical(node, limit: int | None = None) -> tuple[list[str], np.ndarray, int]:
    categories = _strings(node["categories"])
    codes = np.asarray(node["codes"][()] if limit is None else node["codes"][:limit])
    return categories, codes, int((codes < 0).sum())


def _column_values(node, limit: int | None = None) -> list[str]:
    """Any column as one string per row; missing values come out empty."""
    kind = _column_kind(node)
    if kind == "categorical":
        categories, codes, _ = _read_categorical(node, limit)
        return [categories[c] if c >= 0 else "" for c in codes.tolist()]
    if kind == "string":
        return _strings(node, None, limit)
    if kind.startswith("nullable-"):
        values = _column_values(node["values"], limit)
        mask = np.asarray(node["mask"][()] if limit is None else node["mask"][:limit], dtype=bool)
        return ["" if m else v for v, m in zip(values, mask.tolist())]
    if kind in ("boolean", "integer", "float"):
        arr = np.asarray(node[()] if limit is None else node[:limit])
        return [_text(v) for v in arr.tolist()]
    raise PrepareError("这一列的存法这里不认识")


def _looks_like_symbols(values: list[str]) -> bool:
    """True when most of the sample reads as gene symbols, not feature ids."""
    checked = [v for v in values if v]
    if not checked:
        return False
    good = 0
    for v in checked:
        if not _SYMBOL_RE.match(v):
            continue
        if v.upper().startswith(_ID_PREFIXES):
            continue
        good += 1
    return good >= 0.8 * len(checked)


def _is_count_like(values: np.ndarray) -> bool:
    """Non-negative whole numbers: what pseudobulking needs."""
    values = np.asarray(values, dtype=np.float64)
    if values.size == 0:
        return True
    return bool(
        np.all(np.isfinite(values)) and np.all(values >= 0) and np.all(values == np.floor(values))
    )


def _require_counts(values: np.ndarray) -> None:
    """Refuse anything that is not a raw count before it is pseudobulked."""
    if values.size == 0:
        return
    if not np.all(np.isfinite(values)) or np.any(values < 0) or not np.all(values == np.floor(values)):
        raise PrepareError(
            "选中的计数来源里有小数、负数或缺失值，它不是原始计数。"
            "请改选 raw/X 或 layers 里的计数，或者改用「按文件原值」。"
        )


def _index_dataset(grp) -> "h5py.Dataset":
    name = _attr(grp, "_index", "_index")
    if isinstance(name, list):
        name = name[0] if name else "_index"
    return grp[name]


def _column_names(grp) -> list[str]:
    """The columns of a frame in the file's own order, the index left out."""
    index_name = _index_dataset(grp).name.rsplit("/", 1)[-1]
    names: list[str] = []
    order = _attr(grp, "column-order")
    if isinstance(order, list):
        names = [n for n in order if n in grp and n != index_name]
    for name in grp.keys():
        if name != index_name and name not in names:
            names.append(name)
    return names


# ------------------------------------------------------ matrix description


def _shape(node) -> tuple[int, int]:
    shape = _attr(node, "shape")
    if isinstance(shape, list) and len(shape) == 2:
        return int(shape[0]), int(shape[1])
    if isinstance(node, h5py.Dataset):
        return int(node.shape[0]), int(node.shape[1])
    raise PrepareError("这个稀疏矩阵没有记录它的形状")


def _sparse_layout(node) -> str | None:
    """csr or csc for a sparse group, by its encoding attribute or its indptr."""
    enc = _attr(node, "encoding-type")
    if enc in ("csr_matrix", "csr_array"):
        return "csr"
    if enc in ("csc_matrix", "csc_array"):
        return "csc"
    try:
        if all(key in node for key in ("data", "indices", "indptr")):
            return "csr" if len(node["indptr"]) == _shape(node)[0] + 1 else "csc"
    except Exception:
        return None
    return None


@dataclass
class Matrix:
    """An expression matrix stored in an HDF5 file."""

    node: object
    layout: str  # csr, csc or dense
    shape: tuple[int, int]  # (cells, genes)
    dtype: str
    nnz: int | None
    compressed: bool

    @property
    def n_cells(self) -> int:
        return self.shape[0]

    @property
    def n_genes(self) -> int:
        return self.shape[1]


def _describe(node) -> Matrix:
    if isinstance(node, h5py.Group):
        layout = _sparse_layout(node)
        if layout is None:
            raise PrepareError("这个稀疏矩阵的存法这里不认识")
        # The shape attribute is (cells, genes) whichever way it is stored.
        shape = _shape(node)
        data = node["data"]
        return Matrix(
            node,
            layout,
            shape,
            str(data.dtype),
            int(data.shape[0]),
            bool(data.compression or data.chunks),
        )
    if node.ndim != 2:
        raise PrepareError("表达矩阵不是二维的")
    return Matrix(
        node,
        "dense",
        (int(node.shape[0]), int(node.shape[1])),
        str(node.dtype),
        None,
        bool(node.compression or node.chunks),
    )


def _sampled_values(mat: Matrix) -> np.ndarray:
    node = mat.node
    if mat.layout == "dense":
        return np.asarray(node[: min(mat.n_cells, 32)]).ravel()
    n = mat.nnz or 0
    if n == 0:
        return np.zeros(0)
    take = min(n, INSPECT_SAMPLE_NNZ)
    head = np.asarray(node["data"][:take]).ravel()
    if n <= 2 * take:
        return head
    mid_start = n // 2 - take // 2
    return np.concatenate([head, np.asarray(node["data"][mid_start : mid_start + take]).ravel()])


def _sampled_cells(n: int) -> np.ndarray:
    """Up to INSPECT_SAMPLE_CELLS cell numbers, spread from the first to the last."""
    if n <= 0:
        return np.zeros(0, dtype=np.int64)
    return np.unique(np.linspace(0, n - 1, min(n, INSPECT_SAMPLE_CELLS)).astype(np.int64))


def _empty_sums(n: int = 0) -> dict:
    return {"sum": np.zeros(n), "expm1": np.zeros(n), "exp2": np.zeros(n), "nonzero": 0, "negative": 0}


def _cell_sums(cells: np.ndarray, values: np.ndarray, n_cells: int) -> dict:
    """Per cell, over the values given: their sum, and with their log undone.

    A normalisation that scales every cell to one total before the log leaves
    every cell the same sum once the log is undone, whichever base it used,
    so both are summed: expm1 for the natural log and 2^x - 1 for log2.
    """
    finite = np.isfinite(values)
    safe = np.where(finite, values, 0.0)
    negative = safe < 0
    out = _empty_sums(n_cells)
    out["sum"] = np.bincount(cells, weights=safe, minlength=n_cells)
    out["nonzero"] = int((safe != 0).sum())
    out["negative"] = int(negative.sum() + (~finite).sum())
    kept = ~(negative | ~finite)
    with np.errstate(over="ignore"):
        out["expm1"] = np.bincount(cells[kept], weights=np.expm1(safe[kept]), minlength=n_cells)
        out["exp2"] = np.bincount(cells[kept], weights=np.exp2(safe[kept]) - 1.0, minlength=n_cells)
    return out


def _sums_of_rows(indptr: np.ndarray, data, rows: np.ndarray) -> dict:
    """What some rows of a compressed matrix add up to, a row being a cell."""
    parts: list[tuple[np.ndarray, np.ndarray]] = []
    for at, row in enumerate(rows.tolist()):
        block = np.asarray(data[indptr[row] : indptr[row + 1]], dtype=np.float64).ravel()
        if block.size:
            parts.append((np.full(block.size, at, dtype=np.int64), block))
    if not parts:
        return _empty_sums(rows.size)
    return _cell_sums(np.concatenate([p[0] for p in parts]), np.concatenate([p[1] for p in parts]), rows.size)


def _sums_of_all_cells(indptr: np.ndarray, indices, data, n_cells: int) -> dict:
    """What every cell adds up to in a matrix stored gene by gene: one pass.

    The genes are the rows there, so no cell can be read on its own; the whole
    matrix goes by once, in bounded pieces, into four flat arrays.
    """
    out = _empty_sums(n_cells)
    for _first, _last, low, high in _row_pieces(indptr, None, len(indptr) - 1):
        part = _cell_sums(
            np.asarray(indices[low:high], dtype=np.int64).ravel(),
            np.asarray(data[low:high], dtype=np.float64).ravel(),
            n_cells,
        )
        for key in ("sum", "expm1", "exp2"):
            out[key] += part[key]
        out["nonzero"] += part["nonzero"]
        out["negative"] += part["negative"]
    return out


def _value_info(sampled: np.ndarray, sums: dict | None) -> dict:
    """What the values of a matrix are: counts, a normalisation, or neither.

    Counts are known from a sample of the values. Anything else is judged by
    what whole cells add up to (`sums`, None when no cell could be read): a
    per-cell normalisation scales every cell to one total, so the sums are all
    one number once the log is undone. `scale` is that number and the base.
    """
    finite = sampled[np.isfinite(sampled)]
    info = {
        "integer": _is_count_like(sampled),
        # The largest of the values met, and how many were: the count of a
        # matrix is judged on a sample, never on all of it.
        "max_value": float(finite.max()) if finite.size else 0.0,
        "values_checked": int(sampled.size),
        "kind": "counts",
        "scale": None,
        "cells_checked": 0,
    }
    if info["integer"]:
        return info
    info["kind"] = "other"
    if sums is None:
        return info
    empty = sums["sum"] == 0
    checked = int((~empty).sum())
    info["cells_checked"] = checked
    if checked == 0 or sums["negative"] or bool((finite < 0).any()):
        return info
    if not np.all(np.isfinite(sums["sum"][~empty])):
        return info
    for kind, key, base in (("lognorm", "expm1", "e"), ("lognorm", "exp2", "2"), ("scaled", "sum", None)):
        totals = sums[key][~empty]
        if not np.all(np.isfinite(totals)):
            continue
        middle = float(np.median(totals))
        if middle > 0 and np.all(np.abs(totals / middle - 1.0) <= SCALE_TOLERANCE):
            info["kind"] = kind
            info["scale"] = {"base": base, "total": middle} if base else {"total": middle}
            break
    return info


def _cell_sums_of(mat: Matrix, integer: bool) -> dict | None:
    """What whole cells of an h5ad matrix add up to; None for counts."""
    if integer:
        return None
    node = mat.node
    rows = _sampled_cells(mat.n_cells)
    if mat.layout == "dense":
        blocks = [np.asarray(node[row], dtype=np.float64).ravel() for row in rows.tolist()]
        if not blocks:
            return _empty_sums()
        return _cell_sums(
            np.concatenate([np.full(b.size, at, dtype=np.int64) for at, b in enumerate(blocks)]),
            np.concatenate(blocks),
            rows.size,
        )
    indptr = np.asarray(node["indptr"][()], dtype=np.int64)
    if mat.layout == "csr":
        return _sums_of_rows(indptr, node["data"], rows)
    sums = _sums_of_all_cells(indptr, node["indices"], node["data"], mat.n_cells)
    return {key: (value[rows] if isinstance(value, np.ndarray) else value) for key, value in sums.items()}


def _matrix_info(mat: Matrix) -> dict:
    sampled = _sampled_values(mat)
    info = _value_info(sampled, _cell_sums_of(mat, _is_count_like(sampled)))
    return {"layout": mat.layout, "dtype": mat.dtype, "nnz": mat.nnz, "compressed": mat.compressed, **info}


def _10x_matrix_info(m) -> dict:
    """The one matrix of a 10x HDF5 file, stored cell by cell."""
    data = m["data"]
    sampled = np.asarray(data[: min(data.shape[0], INSPECT_SAMPLE_NNZ)]).ravel().astype(np.float64)
    integer = _is_count_like(sampled)
    sums = None
    if not integer:
        indptr = np.asarray(m["indptr"][()], dtype=np.int64)
        sums = _sums_of_rows(indptr, data, _sampled_cells(int(indptr.shape[0]) - 1))
    return _value_info(sampled, sums)


def _mtx_matrix_info(folder: "MtxFolder") -> dict:
    """The one matrix of a Matrix Market folder, from the cells its head holds.

    10x writes the triplets cell by cell, so the first ones in the file are
    whole cells but the last, which may be cut by the bytes read.
    """
    cells = np.zeros(0, dtype=np.int64)
    values = np.zeros(0)
    with _open_binary(folder.matrix) as fh:
        _mtx_header(fh)
        head = fh.read(1 << 18)
    cut = head.rfind(b"\n")
    if cut > 0:
        triplets = np.fromstring(head[:cut].decode("ascii", "replace"), dtype=np.float64, sep=" ")
        if triplets.size >= 3:
            table = triplets[: (triplets.size // 3) * 3].reshape(-1, 3)
            order = np.argsort(table[:, folder.cells_axis], kind="stable")
            table = table[order]
            who = table[:, folder.cells_axis].astype(np.int64)
            # The last cell in the head may be cut off: its entries are dropped.
            whole = who != who[-1]
            _unique, codes = np.unique(who[whole], return_inverse=True)
            cells = np.asarray(codes).reshape(-1)
            values = table[whole, 2]
    sums = _cell_sums(cells, values, int(cells.max()) + 1) if cells.size else _empty_sums()
    return _value_info(values, sums)


# ------------------------------------------------------------------ inspect


def inspect(path: str) -> dict:
    kind = classify(path)
    if kind == "h5ad":
        return _inspect_h5ad(path)
    if kind == "h5":
        return _inspect_10x(path)
    return _inspect_mtx(path)


def _gene_columns(f, where: str) -> list[dict]:
    """Columns of a gene frame that could hold symbols, the index included."""
    if where not in f:
        return []
    grp = f[where]
    out = []
    index = _index_dataset(grp)
    for name, node in [("_index", index)] + [(n, grp[n]) for n in _column_names(grp)]:
        kind = _column_kind(node)
        if kind not in ("string", "categorical", "nullable-string"):
            continue
        try:
            values = _column_values(node)
        except Exception:
            continue
        step = max(1, len(values) // 40)
        sample = values[::step][:5]
        out.append(
            {
                "id": f"{where}/{name}",
                "label": index.name.rsplit("/", 1)[-1] if name == "_index" else name,
                "sample": sample,
                "looks_like_symbols": _looks_like_symbols(values[::step][:40]),
            }
        )
    return out


def _guess_gene_column(columns: list[dict]) -> str | None:
    named = {c["label"].lower(): c for c in columns}
    for want in GENE_COLUMN_CANDIDATES:
        hit = named.get(want)
        if hit and hit["looks_like_symbols"]:
            return hit["id"]
    for c in columns:
        if c["looks_like_symbols"] and not c["id"].endswith("/_index"):
            return c["id"]
    index = next((c for c in columns if c["id"].endswith("/_index")), None)
    if index and index["looks_like_symbols"]:
        return index["id"]
    return None


def _top(values: list[tuple[str, int]]) -> list[dict]:
    return [{"value": v, "count": int(n)} for v, n in values[:TOP_VALUES]]


def _obs_summary(f, n_cells: int) -> list[dict]:
    if "obs" not in f:
        return []
    obs = f["obs"]
    out = []
    # The columns with a handful of values, to compare with one another.
    low: list[tuple[int, str, list[str], np.ndarray]] = []
    for name in _column_names(obs):
        node = obs[name]
        kind = _column_kind(node)
        entry: dict = {"name": name, "n_missing": 0}
        names: list[str] = []
        codes = None
        if kind == "categorical":
            names, codes, missing = _read_categorical(node)
            codes = codes.astype(np.int64)
            valid = codes >= 0
            counts = np.bincount(codes[valid], minlength=len(names))
            counted = [(c, int(n)) for c, n in zip(names, counts.tolist()) if n > 0]
            counted.sort(key=lambda item: -item[1])
            entry.update(kind="categorical", n_values=len(counted), values=_top(counted), n_missing=missing)
        elif kind in ("string", "boolean", "nullable-string", "nullable-boolean"):
            limit = STRING_PREVIEW_ROWS if kind.endswith("string") and n_cells > STRING_PREVIEW_ROWS else None
            values = _column_values(node, limit)
            counted = Counter(v for v in values if v != "")
            pairs = counted.most_common()
            entry.update(
                kind="categorical" if "boolean" in kind else "string",
                n_values=len(pairs),
                values=_top(pairs),
                n_missing=sum(1 for v in values if v == ""),
                truncated=limit is not None,
            )
            names = [value for value, _count in pairs]
            if limit is None and len(names) <= FACT_MAX_VALUES:
                place = {value: at for at, value in enumerate(names)}
                codes = np.fromiter((place.get(v, -1) for v in values), dtype=np.int64, count=len(values))
        else:
            entry.update(kind="numeric", n_values=0, values=[])
        if codes is not None and 2 <= len(names) <= FACT_MAX_VALUES:
            low.append((len(out), name, names, codes))
        out.append(entry)
    for index, rows in _column_facts(low, n_cells):
        out[index]["facts"] = rows
    return out


def _column_facts(columns: list[tuple[int, str, list[str], np.ndarray]], n_cells: int) -> list[tuple[int, list[dict]]]:
    """What each value of a column goes with in the other columns.

    A sample often comes with one sampling time and one treatment: the pair
    is read off the cells. Only the columns that tell the values apart are
    kept (one that is the same for all of them says nothing), and at most
    FACT_SAMPLE_CELLS cells are looked at. A blank is not a fact: a sample
    without a treatment has an empty cell there.
    """
    if n_cells <= 0 or not columns:
        return []
    step = max(1, -(-n_cells // FACT_SAMPLE_CELLS))
    picked = [
        (index, name, names, codes[::step])
        for index, name, names, codes in sorted(columns, key=lambda item: len(item[2]))[:FACT_MAX_COLUMNS]
    ]
    out = []
    for index, name, names, mine in picked:
        found: list[list[tuple[str, str]]] = [[] for _ in names]
        for _other, other_name, other_names, theirs in picked:
            if other_name == name or len(other_names) < 2:
                continue
            both = (mine >= 0) & (theirs >= 0)
            joint = np.bincount(
                mine[both] * len(other_names) + theirs[both], minlength=len(names) * len(other_names)
            ).reshape(len(names), len(other_names))
            with_cells = joint.sum(axis=1) > 0
            single = with_cells & ((joint > 0).sum(axis=1) == 1)
            if not single.any():
                continue
            hits = joint[single].argmax(axis=1)
            if len(set(hits.tolist())) < 2:
                continue
            for at, hit in zip(np.flatnonzero(single).tolist(), hits.tolist()):
                if other_names[hit].strip():
                    found[at].append((other_name, other_names[hit]))
        rows = [{"value": names[at], "facts": facts} for at, facts in enumerate(found) if facts]
        if rows:
            out.append((index, rows))
    return out


def _count_sources(f) -> tuple[list[dict], list[str]]:
    """Every matrix in the file that could be the counts, X first."""
    out: list[dict] = []
    warnings: list[str] = []
    candidates: list[tuple[str, object]] = []
    if "X" in f:
        candidates.append(("X", f["X"]))
    if "raw" in f and "X" in f["raw"]:
        candidates.append(("raw/X", f["raw"]["X"]))
    if "layers" in f:
        for name in f["layers"].keys():
            candidates.append((f"layers/{name}", f["layers"][name]))
    for source_id, node in candidates:
        try:
            mat = _describe(node)
        except PrepareError as exc:
            warnings.append(f"{source_id}: {exc}")
            continue
        out.append({"id": source_id, "label": source_id, **_matrix_info(mat)})
    return out, warnings


_COUNT_SOURCE_PRIORITY = ("raw/X", "layers/counts", "layers/count", "layers/raw", "X")


def _guess_count_source(sources: list[dict]) -> str | None:
    integer = [s for s in sources if s["integer"]]
    for want in _COUNT_SOURCE_PRIORITY:
        hit = next((s for s in integer if s["id"] == want), None)
        if hit:
            return hit["id"]
    return integer[0]["id"] if integer else None


def _inspect_h5ad(path: str) -> dict:
    with _open_h5(path) as f:
        n_cells = int(_index_dataset(f["obs"]).shape[0]) if "obs" in f else None
        n_genes = int(_index_dataset(f["var"]).shape[0]) if "var" in f else None
        sources, warnings = _count_sources(f)
        if n_cells is None or n_genes is None:
            # A file without an obs or a var frame: take the dimensions from X.
            if "X" in f:
                try:
                    mat = _describe(f["X"])
                except PrepareError as exc:
                    warnings.append(f"X: {exc}")
                else:
                    n_cells = mat.n_cells if n_cells is None else n_cells
                    n_genes = mat.n_genes if n_genes is None else n_genes
        gene_columns = _gene_columns(f, "var")
        if "raw" in f and "var" in f["raw"]:
            gene_columns += _gene_columns(f, "raw/var")
        x_source = next((s for s in sources if s["id"] == "X"), None)
        return {
            "kind": "h5ad",
            **_file_info(path),
            "n_cells": n_cells,
            "n_genes": n_genes,
            "layout": x_source["layout"] if x_source else None,
            "count_sources": sources,
            "count_source": _guess_count_source(sources),
            "gene_columns": gene_columns,
            "gene_column": _guess_gene_column(gene_columns),
            "obs_columns": _obs_summary(f, n_cells or 0),
            "warnings": warnings,
        }


def _is_gene(feature_type: str) -> bool:
    """Whether a 10x feature is a gene.

    Cell Ranger writes "Gene Expression"; TISCH's files, made with other
    tools, write "Gene". Antibody capture and CRISPR guides are not genes.
    """
    return feature_type.strip().lower() in ("gene expression", "gene")


def _10x_features(m) -> dict:
    """The feature table of a 10x HDF5 file under either naming scheme."""
    if "features" in m:
        prefix, name_key, id_key = "features", "name", "id"
    else:
        prefix, name_key, id_key = "genes", "genes", "gene_ids"
    grp = m[prefix]
    return {
        "prefix": prefix,
        "name_key": name_key,
        "id_key": id_key,
        "names": _strings(grp[name_key]) if name_key in grp else [],
        "ids": _strings(grp[id_key]) if id_key in grp else [],
        "types": _strings(grp["feature_type"]) if "feature_type" in grp else None,
    }


def _inspect_10x(path: str) -> dict:
    with _open_h5(path) as f:
        m = f["matrix"]
        data = m["data"]
        features = _10x_features(m)
        shape = _attr(m, "shape")
        if isinstance(shape, list) and len(shape) == 2:
            n_genes, n_cells = int(shape[0]), int(shape[1])
        else:
            n_genes = max(len(features["names"]), len(features["ids"]))
            n_cells = int(m["indptr"].shape[0]) - 1
        columns = []
        for key, label in (("names", features["name_key"]), ("ids", features["id_key"])):
            values = features[key]
            if not values:
                continue
            step = max(1, len(values) // 40)
            sample = values[::step]
            columns.append(
                {
                    "id": f"{features['prefix']}/{label}",
                    "label": label,
                    "sample": sample[:5],
                    "looks_like_symbols": _looks_like_symbols(sample[:40]),
                }
            )
        non_genes = 0
        if features["types"]:
            non_genes = sum(1 for t in features["types"] if not _is_gene(t))
        # The only annotation a 10x file carries is the sample its barcodes
        # were written with, when they were.
        annotation = []
        prefixes = _barcode_samples(_strings(m["barcodes"])) if "barcodes" in m else []
        if prefixes:
            annotation.append(
                {
                    "name": BARCODE_SAMPLE,
                    "kind": "categorical",
                    "n_values": len(set(prefixes)),
                    "values": _top(Counter(prefixes).most_common()),
                    "n_missing": 0,
                    "derived": "barcode",
                }
            )
        return {
            "kind": "h5",
            **_file_info(path),
            "n_cells": n_cells,
            "n_genes": n_genes,
            "layout": "cells",
            "dtype": str(data.dtype),
            "nnz": int(data.shape[0]),
            "compressed": bool(data.compression or data.chunks),
            "count_sources": [{"id": "matrix", "label": "matrix", **_10x_matrix_info(m)}],
            "count_source": "matrix",
            "gene_columns": columns,
            "gene_column": _guess_gene_column(columns),
            "obs_columns": annotation,
            "non_gene_features": non_genes,
            "warnings": [],
        }


def _open_binary(path: str):
    """A file, transparently decompressed when its name ends in .gz."""
    if path.lower().endswith(".gz"):
        return gzip.open(path, "rb")
    return open(path, "rb")


def _read_tsv(path: str | None) -> list[list[str]]:
    if not path:
        return []
    with _open_binary(path) as f:
        return [line.decode("utf-8", "replace").rstrip("\r\n").split("\t") for line in f if line.strip()]


def _sibling(directory: str, stems: tuple[str, ...]) -> str | None:
    for stem in stems:
        for suffix in ("", ".gz"):
            candidate = os.path.join(directory, stem + suffix)
            if os.path.isfile(candidate):
                return candidate
    return None


def _mtx_matrix_path(directory: str) -> str | None:
    return _sibling(directory, ("matrix.mtx",))


@dataclass
class MtxFolder:
    """A 10x Matrix Market export: a matrix, its features and its barcodes."""

    directory: str
    matrix: str
    features: str
    barcodes: str | None
    n_rows: int
    n_cols: int
    nnz: int
    cells_axis: int  # 1 when the cells are the columns, as 10x writes them
    field: str  # integer or real


def _mtx_header(fh) -> tuple[int, int, int, str]:
    """Read the banner and the size line; the file is left at the first triplet."""
    banner = fh.readline().decode("ascii", "replace").strip()
    parts = banner.split()
    if (
        len(parts) < 4
        or parts[0] != "%%MatrixMarket"
        or parts[1].lower() != "matrix"
        or parts[2].lower() != "coordinate"
    ):
        raise PrepareError("只支持 coordinate 形式的 Matrix Market 文件（10x Cell Ranger 导出的那种）")
    if len(parts) >= 6 and parts[5].lower() != "general":
        raise PrepareError("带对称信息的 Matrix Market 文件不支持，请导出为 general 形式")
    while True:
        line = fh.readline()
        if not line:
            raise PrepareError("matrix.mtx 在尺寸行之前就结束了")
        text = line.decode("ascii", "replace").strip()
        if not text or text.startswith("%"):
            continue
        fields = text.split()
        if len(fields) != 3:
            raise PrepareError("matrix.mtx 的尺寸行看不懂: {error}", error=text)
        return int(fields[0]), int(fields[1]), int(fields[2]), parts[3].lower()


def _mtx_locate(path: str) -> MtxFolder:
    directory = path if os.path.isdir(path) else os.path.dirname(os.path.abspath(path))
    matrix = _mtx_matrix_path(directory)
    features = _sibling(directory, ("features.tsv", "genes.tsv"))
    if matrix is None or features is None:
        raise PrepareError("MTX 文件夹里需要有 matrix.mtx 和 features.tsv（或 genes.tsv）")
    barcodes = _sibling(directory, ("barcodes.tsv",))
    with _open_binary(matrix) as fh:
        n_rows, n_cols, nnz, field = _mtx_header(fh)
    n_features = len(_read_tsv(features))
    n_barcodes = len(_read_tsv(barcodes)) if barcodes else None
    if n_rows == n_features and n_barcodes in (None, n_cols):
        cells_axis = 1
    elif n_barcodes is not None and n_rows == n_barcodes and n_cols == n_features:
        cells_axis = 0
    else:
        raise PrepareError(
            "matrix.mtx 的尺寸和 features.tsv、barcodes.tsv 的行数对不上，这些文件可能不是同一次导出的"
        )
    return MtxFolder(directory, matrix, features, barcodes, n_rows, n_cols, nnz, cells_axis, field)


def _feature_columns(path: str) -> list[list[str]]:
    """The feature table column by column."""
    rows = _read_tsv(path)
    width = max((len(r) for r in rows), default=0)
    return [[(r[i] if i < len(r) else "") for r in rows] for i in range(width)]


def _mtx_gene_columns(features: str) -> list[dict]:
    columns = []
    for i, values in enumerate(_feature_columns(features)):
        step = max(1, len(values) // 40)
        sample = values[::step]
        columns.append(
            {
                "id": f"features/{i + 1}",
                "label": say("第 {n} 列", n=i + 1),
                "sample": sample[:5],
                "looks_like_symbols": _looks_like_symbols(sample[:40]),
            }
        )
    return columns


def _inspect_mtx(path: str) -> dict:
    folder = _mtx_locate(path)
    cells_first = folder.cells_axis == 0
    columns = _mtx_gene_columns(folder.features)
    return {
        "kind": "mtx",
        **_file_info(folder.directory),
        "matrix": folder.matrix,
        "n_cells": folder.n_rows if cells_first else folder.n_cols,
        "n_genes": folder.n_cols if cells_first else folder.n_rows,
        "layout": "cells",
        "nnz": folder.nnz,
        "compressed": folder.matrix.lower().endswith(".gz"),
        "count_sources": [{"id": "matrix", "label": "matrix", **_mtx_matrix_info(folder)}],
        "count_source": "matrix",
        "gene_columns": columns,
        "gene_column": _guess_gene_column(columns),
        "obs_columns": [],
        "warnings": [],
    }


def _mtx_entries(fh, nnz: int) -> Iterator[np.ndarray]:
    """The triplets of the body as (n, 3) float arrays, one per text chunk."""
    buffer = b""
    remaining = nnz
    while remaining > 0:
        more = fh.read(MTX_CHUNK_BYTES)
        chunk = buffer + more
        cut = chunk.rfind(b"\n")
        at_end = len(more) == 0
        if cut < 0 and not at_end:
            if len(chunk) > 4 * MTX_CHUNK_BYTES:
                raise PrepareError("matrix.mtx 里有异常长的行")
            buffer = chunk
            continue
        body, buffer = (chunk, b"") if cut < 0 else (chunk[: cut + 1], chunk[cut + 1 :])
        values = np.fromstring(body.decode("ascii", "replace"), dtype=np.float64, sep=" ")
        if values.size % 3:
            raise PrepareError("matrix.mtx 的内容不是每行三个数，文件可能不完整")
        values = values[: remaining * 3].reshape(-1, 3)
        remaining -= values.shape[0]
        if values.shape[0]:
            yield values
        if at_end and remaining > 0 and cut < 0:
            raise PrepareError("matrix.mtx 比它声明的条目数少，文件可能不完整")


# ---------------------------------------------------------- cell annotation

_SELECTABLE = ("categorical", "string", "boolean", "nullable-string", "nullable-boolean")


def _factorized(values: list[str]) -> tuple[list[str], np.ndarray]:
    """The names among some strings and the code of each; "" is missing (-1).

    The names are numbered in the order they first come, and a column read
    this way is filtered and split exactly like a categorical one.
    """
    index: dict[str, int] = {}
    codes = np.fromiter(
        (index.setdefault(value, len(index)) if value != "" else -1 for value in values),
        dtype=np.int64,
        count=len(values),
    )
    return list(index), codes


def _column_codes(node) -> tuple[list[str], np.ndarray]:
    """A selectable column as (names, codes); a missing value is -1."""
    kind = _column_kind(node)
    if kind == "categorical":
        categories, codes, _ = _read_categorical(node)
        return categories, codes.astype(np.int64)
    if kind not in _SELECTABLE:
        raise PrepareError("这一列是数值，不能用来筛选细胞，请换一个带类别的列")
    return _factorized(_column_values(node))


def _kept_mask(names: list[str], codes: np.ndarray, wanted: list[str]) -> np.ndarray:
    """True for the cells whose value is one of `wanted`."""
    if not names:
        return np.zeros(codes.shape[0], dtype=bool)
    position = {name: at for at, name in enumerate(names)}
    keep = np.zeros(len(names), dtype=np.bool_)
    for value in wanted:
        if value in position:
            keep[position[value]] = True
    return (codes >= 0) & keep[np.clip(codes, 0, None)]


def _conditions(params: dict) -> list[tuple[str, list[str]]]:
    """The cell filters as (column, values); one without values filters nothing."""
    out = []
    for cond in params.get("conditions") or []:
        if not isinstance(cond, dict):
            continue
        name = str(cond.get("column") or "")
        values = [str(v) for v in (cond.get("values") or []) if str(v) != ""]
        if name and values:
            out.append((name, values))
    return out


def _selection(
    lookup, n_cells: int, conditions: list[tuple[str, list[str]]], group_column: str | None, group_values
) -> tuple[np.ndarray, np.ndarray, list[str]]:
    """Which cells the conditions keep, and the group every cell is in.

    `lookup(column)` gives the names and codes of an annotation column. A
    cell's group is its place in the labels returned, -1 for a cell that is
    left out or whose value was not chosen; with no column to split by there
    is one group and every selected cell is in it. One baseline is made per
    group, so the cells of two samples are never averaged together.
    """
    mask = np.ones(n_cells, dtype=bool)
    for name, values in conditions:
        mask &= _kept_mask(*lookup(name), values)
    if not group_column:
        return mask, np.zeros(n_cells, dtype=np.int64), [""]
    names, codes = lookup(group_column)
    wanted = [str(value) for value in (group_values or names)]
    if not wanted:
        raise PrepareError("分组列 {column!r} 没有取值，分不出组", column=group_column)
    missing = [value for value in wanted if value not in set(names)]
    if missing:
        raise PrepareError("分组列 {column!r} 里没有取值 {value!r}", column=group_column, value=missing[0])
    if len(wanted) > MAX_GROUPS:
        raise PrepareError(
            "一次最多为 {most} 组各生成一条基线，现在选了 {chosen} 组，请少选一些",
            most=MAX_GROUPS,
            chosen=len(wanted),
        )
    place = {value: at for at, value in enumerate(wanted)}
    order = np.full(len(names), -1, dtype=np.int64)
    for at, name in enumerate(names):
        order[at] = place.get(name, -1)
    group = np.where(codes >= 0, order[np.clip(codes, 0, None)], -1)
    return mask & (group >= 0), group, wanted


def _barcode_samples(barcodes: list[str]) -> list[str]:
    """The sample a barcode was written with: the part before its last "@".

    TISCH writes `sample1@ACGT…-1`. An empty string when the barcodes do not
    carry a sample (fewer than 95% of them have an "@").
    """
    with_sample = [barcode.rsplit("@", 1)[0] if "@" in barcode else "" for barcode in barcodes]
    if not barcodes or sum(1 for prefix in with_sample if prefix) < 0.95 * len(barcodes):
        return []
    return with_sample


def assign_groups(
    mask: np.ndarray, strata: np.ndarray | None, k: int, max_strata: int | None = None
) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Cut the selected cells into pseudobulks of k, group by group.

    The selected cells of each group (the stratum), in file order, get
    floor(n/k) pseudobulks and are spread over them as evenly as possible, so
    a pseudobulk holds between k and 2k - 1 cells (a group with fewer than k
    cells is a single pseudobulk) and every selected cell belongs to exactly
    one. The cells of a pseudobulk need not be neighbours in the file.
    Returns the pseudobulk of every cell, -1 when it is not selected, how
    many cells each pseudobulk has, and the group each pseudobulk was cut
    from.
    """
    selected = np.flatnonzero(mask)
    if selected.size == 0:
        empty = np.zeros(0, dtype=np.int64)
        return np.full(mask.shape[0], -1, dtype=np.int64), empty, empty
    labels = strata[selected] if strata is not None else np.zeros(selected.size, dtype=np.int64)
    order = np.argsort(labels, kind="stable")  # group by group, file order within
    ordered = labels[order]
    change = np.flatnonzero(np.diff(ordered)) + 1
    starts = np.concatenate(([0], change)).tolist()
    ends = np.concatenate((change, [selected.size])).tolist()
    if max_strata is not None and len(starts) > max_strata:
        raise PrepareError(
            "选中的细胞分成了 {n} 组，一次最多为 {most} 组各生成一条基线，请少选一些取值",
            n=len(starts),
            most=max_strata,
        )
    sizes: list[np.ndarray] = []
    for a, b in zip(starts, ends):
        n = b - a
        count = max(1, n // k)
        base, extra = divmod(n, count)
        part = np.full(count, base, dtype=np.int64)
        if extra:
            part[:extra] += 1
        sizes.append(part)
    group_sizes = np.concatenate(sizes)
    group_of_cell = np.full(mask.shape[0], -1, dtype=np.int64)
    group_of_cell[selected[order]] = np.repeat(np.arange(group_sizes.size), group_sizes)
    # The group of the first cell of each pseudobulk: they were cut in runs.
    first_of_group = np.concatenate(([0], np.cumsum(group_sizes)[:-1]))
    return group_of_cell, group_sizes, ordered[first_of_group]


@dataclass
class GeneMap:
    """How the stored genes line up with the panel."""

    lookup: np.ndarray  # per stored gene: its place in the panel, or -1
    present: np.ndarray  # per panel gene: whether the file has it
    merged: int  # stored rows that share a panel gene with an earlier row
    case_folded: int  # symbols that only matched once upper-cased

    @property
    def matched(self) -> int:
        return int(self.present.sum())

    @property
    def matched_positions(self) -> np.ndarray:
        return np.flatnonzero(self.present)


def map_genes(symbols: list[str], panel: list[str]) -> GeneMap:
    """Match the stored symbols to the panel, case ignored.

    var_names_make_unique renames a repeated symbol GENE-1 and leaves the
    first row its name, so a row is such a repeat only when its stem is a row
    of the same file; the two are then one gene and their counts add up.
    Any other name ending in a number (IGHV3-30-2, NKX2-1) is a gene of its
    own and is matched as it is written or not at all.
    """
    position = {gene: i for i, gene in enumerate(panel)}
    written = {symbol.strip().upper() for symbol in symbols}
    lookup = np.full(len(symbols), -1, dtype=np.int32)
    present = np.zeros(len(panel), dtype=bool)
    merged = case_folded = 0
    for row, symbol in enumerate(symbols):
        trimmed = symbol.strip()
        upper = trimmed.upper()
        if not upper:
            continue
        hit = position.get(upper)
        if hit is None and upper.endswith("-1") and upper[:-2] in written:
            hit = position.get(upper[:-2])
        if hit is None:
            continue
        lookup[row] = hit
        merged += 1 if present[hit] else 0
        present[hit] = True
        case_folded += 1 if trimmed != upper else 0
    return GeneMap(lookup, present, merged, case_folded)


# The line of progress, with what has been done and what there is to do.
_GENES_DONE = "{done:,} / {total:,} 个基因"
_CELLS_DONE = "{done:,} / {total:,} 个细胞"


class _Reporter:
    """Calls the progress callback at most twice a second.

    ``text`` is the line said, with ``{done}`` and ``{total}`` standing for the counts."""

    def __init__(self, progress: ProgressFn | None, stage: str, text: str, total: int):
        self._progress = progress
        self._stage = stage
        self._text = text
        self.total = int(total)
        self.done = 0
        self._last = time.time()

    def step(self, n: int) -> None:
        self.done += int(n)
        if self._progress is not None and time.time() - self._last >= 0.5:
            self.flush()

    def flush(self) -> None:
        self._last = time.time()
        if self._progress is None:
            return
        fraction = min(1.0, self.done / self.total) if self.total else None
        self._progress(self._stage, say(self._text, done=self.done, total=self.total), fraction)

    def finish(self) -> None:
        self.done = self.total
        self.flush()


class Sums:
    """Running sums of panel-sized vectors, kept apart by group."""

    def __init__(self, n_groups: int, panel_size: int):
        self.means = np.zeros((n_groups, panel_size), dtype=np.float64)

    def add(self, groups: np.ndarray, positions: np.ndarray, values: np.ndarray) -> None:
        """Add values to (group, gene) pairs, a pair repeating included."""
        flat = np.asarray(groups, dtype=np.int64) * self.means.shape[1] + np.asarray(positions, dtype=np.int64)
        self.means += np.bincount(flat, weights=values, minlength=self.means.size).reshape(self.means.shape)

    def add_gene(self, position: int, groups: np.ndarray, values: np.ndarray) -> None:
        """Add the values of one gene, each to its group."""
        self.means[:, position] += np.bincount(groups, weights=values, minlength=self.means.shape[0])


@dataclass
class Aggregated:
    """Per group: the running sums over its profiles, and how many went in."""

    sums: np.ndarray  # (groups, panel)
    n_cells: np.ndarray  # the selected cells
    n_groups: np.ndarray  # the pseudobulks; the cells themselves when there are none
    n_profiles: np.ndarray  # the pseudobulks that were not empty

    def means(self) -> np.ndarray:
        """The mean profile of every group."""
        return self.sums / np.where(self.n_profiles > 0, self.n_profiles, 1)[:, None]


class ProfileMean:
    """The pseudobulk profiles of the groups, fed the summed counts of cells.

    The cells of a pseudobulk need not be neighbours in the file, so the
    pseudobulks that are still filling up are kept apart until they have all
    their cells (at most one per group is open at a time, which keeps this
    small). A pseudobulk that is complete is scaled to the target,
    log1p-transformed and added to the sum of its group.
    """

    def __init__(
        self, panel_size: int, target: int, group_sizes: np.ndarray, group_split: np.ndarray, n_splits: int
    ):
        self.target = target
        self.group_sizes = np.asarray(group_sizes, dtype=np.int64)
        self.sum = Sums(n_splits, panel_size)
        self.n_groups = np.bincount(group_split, minlength=n_splits).astype(np.int64)
        self.n_cells = np.bincount(group_split, weights=self.group_sizes, minlength=n_splits).astype(np.int64)
        self.n_profiles = np.zeros(n_splits, dtype=np.int64)
        self._panel_size = panel_size
        self._split = np.asarray(group_split, dtype=np.int64)
        self._open: dict[int, tuple[int, np.ndarray]] = {}

    def add(self, group_id: int, counts: np.ndarray, n_cells: int = 1) -> None:
        """Add the counts of some cells of one pseudobulk."""
        seen, summed = self._open.get(group_id, (0, np.zeros(self._panel_size, dtype=np.float64)))
        seen += n_cells
        summed = summed + counts
        if seen >= int(self.group_sizes[group_id]):
            self._close(group_id, summed)
            self._open.pop(group_id, None)
        else:
            self._open[group_id] = (seen, summed)

    def _close(self, group_id: int, summed: np.ndarray) -> None:
        total = float(summed.sum())
        if total > 0:
            self.sum.means[self._split[group_id]] += np.log1p(summed * (self.target / total))
            self.n_profiles[self._split[group_id]] += 1

    def close(self) -> None:
        """Finish the pseudobulks still open (the end of the matrix)."""
        for group_id in sorted(self._open):
            self._close(group_id, self._open[group_id][1])
        self._open = {}

    def aggregate(self) -> Aggregated:
        return Aggregated(self.sum.means, self.n_cells, self.n_groups, self.n_profiles)


def _cells_cap(k: int) -> int:
    """How many cells a piece may hold: so many pseudobulks, k cells each."""
    return max(1, MAX_GROUPS_PER_BLOCK * max(1, k))


def _row_pieces(
    indptr: np.ndarray, mask: np.ndarray | None, rows_cap: int
) -> Iterator[tuple[int, int, int, int]]:
    """Cut a compressed matrix into runs of contiguous rows, within the budget.

    Yields (first_row, last_row_exclusive, data_start, data_stop). With a
    mask only the selected rows are covered, and a run stops where the
    selection does.
    """
    if mask is None:
        runs = [(0, len(indptr) - 1)]
    else:
        edges = np.flatnonzero(np.diff(np.concatenate(([False], mask, [False])).astype(np.int8)))
        runs = list(zip(edges[0::2].tolist(), edges[1::2].tolist()))
    for begin, stop in runs:
        start = begin
        while start < stop:
            low = int(indptr[start])
            by_nnz = int(np.searchsorted(indptr, low + MAX_BLOCK_NNZ, side="right")) - 1
            end = max(start + 1, min(stop, start + rows_cap, by_nnz))
            yield start, end, low, int(indptr[end])
            start = end


def _entry_pieces(cells: np.ndarray, cells_cap: int) -> Iterator[slice]:
    """Cut entries sorted by cell into pieces, at a cell boundary where possible."""
    n = cells.shape[0]
    start = 0
    while start < n:
        by_cells = int(np.searchsorted(cells, int(cells[start]) + cells_cap, side="right"))
        end = min(n, start + MAX_BLOCK_NNZ, by_cells)
        if end < n and end > start + 1 and int(cells[end - 1]) == int(cells[end]):
            end = int(np.searchsorted(cells, int(cells[end - 1]), side="left"))
        yield slice(start, end)
        start = end


def _cells_cap_for(mode: str, spec: dict) -> int:
    return _cells_cap(int(spec["k"] or 1)) if mode == "pseudobulk" else ASIS_CELLS_PER_BLOCK


def _pseudobulk_cell_major(
    pieces: Iterator[tuple[np.ndarray, np.ndarray, np.ndarray]],
    gene_map: GeneMap,
    group_of_cell: np.ndarray,
    group_sizes: np.ndarray,
    group_split: np.ndarray,
    n_splits: int,
    panel_size: int,
    target: int,
    reporter: _Reporter,
) -> Aggregated:
    """Aggregate entries grouped by cell, in file order, into the profiles.

    Each piece is (cells, genes, values) with the cells in increasing order.
    """
    lookup = gene_map.lookup
    profiles = ProfileMean(panel_size, target, group_sizes, group_split, n_splits)
    carried = -1  # a cell cut in two by the block budget, already counted
    for cells, genes, data in pieces:
        if cells.size == 0:
            continue
        reporter.step(int(cells[-1]) - int(cells[0]) + 1)
        # The distinct cells of the piece, in order, and their entry counts.
        bounds = np.concatenate(([0], np.flatnonzero(np.diff(cells)) + 1, [cells.size]))
        present = cells[bounds[:-1]]
        lengths = np.diff(bounds)
        if int(present[0]) == carried:
            present, lengths = present[1:], lengths[1:]
        carried = int(cells[-1])
        if present.size == 0:
            continue
        # The pseudobulks met in the piece, in order of their first cell: as
        # many rows as that, however far apart their numbers are.
        groups, index_of_cell = np.unique(group_of_cell[present], return_inverse=True)
        panel_pos = lookup[genes]
        keep = panel_pos >= 0
        values = np.asarray(data, dtype=np.float64)[keep]
        _require_counts(values)
        entry_cell = np.repeat(np.arange(present.size), lengths)[keep]
        flat = np.asarray(index_of_cell).reshape(-1)[entry_cell].astype(np.int64) * panel_size + panel_pos[keep]
        slab = np.bincount(flat, weights=values, minlength=groups.size * panel_size)
        cells_per_row = np.bincount(index_of_cell, minlength=groups.size)
        for row, group in enumerate(groups.tolist()):
            profiles.add(group, slab[row * panel_size : (row + 1) * panel_size], int(cells_per_row[row]))
    profiles.close()
    return profiles.aggregate()


def _cells_cell_major(
    pieces: Iterator[tuple[np.ndarray, np.ndarray, np.ndarray]],
    gene_map: GeneMap,
    split: np.ndarray,
    n_splits: int,
    cell_target: int | None,
    reporter: _Reporter,
) -> Sums:
    """The values of the selected cells summed group by group.

    As they are stored when `cell_target` is None. Otherwise a cell's counts
    are first scaled, all the genes of the file together, to that total and
    log1p-transformed: the way TISCH2 was normalised, and scanpy's
    normalize_total and log1p. A cell may be cut in two by the block budget,
    so the last cell of a piece waits for the next piece before it is taken.
    """
    lookup = gene_map.lookup
    sums = Sums(n_splits, gene_map.present.shape[0])

    def take(cells: np.ndarray, genes: np.ndarray, values: np.ndarray) -> None:
        """Add whole cells, in file order."""
        if cell_target is None:
            finite = np.isfinite(values)
            positions = lookup[genes[finite]]
            on = positions >= 0
            sums.add(split[cells[finite][on]], positions[on], values[finite][on])
            return
        _require_counts(values)
        _local, inverse = np.unique(cells, return_inverse=True)
        inverse = np.asarray(inverse).reshape(-1)
        totals = np.bincount(inverse, weights=values, minlength=_local.size)
        sized = totals[inverse] > 0
        logged = np.log1p(values[sized] * (cell_target / totals[inverse][sized]))
        positions = lookup[genes[sized]]
        on = positions >= 0
        sums.add(split[cells[sized][on]], positions[on], logged[on])

    waiting = None  # (cell, cells, genes, values): the last cell of a piece
    for cells, genes, data in pieces:
        if cells.size == 0:
            continue
        reporter.step(int(cells[-1]) - int(cells[0]) + 1)
        values = np.asarray(data, dtype=np.float64)
        if cell_target is None:
            take(cells, genes, values)
            continue
        if waiting is not None:
            if int(cells[0]) == waiting[0]:
                # The file goes on with the waiting cell inside this piece.
                cells = np.concatenate((np.full(waiting[1].size, waiting[0], dtype=np.int64), cells))
                genes = np.concatenate((waiting[2], genes))
                values = np.concatenate((waiting[3], values))
            else:
                take(waiting[1], waiting[2], waiting[3])
            waiting = None
        last = int(np.searchsorted(cells, cells[-1], side="left"))
        if last > 0:
            take(cells[:last], genes[:last], values[:last])
        waiting = (int(cells[-1]), cells[last:], genes[last:], values[last:])
    if waiting is not None:
        take(waiting[1], waiting[2], waiting[3])
    return sums


def _gene_major(
    mat: Matrix,
    gene_map: GeneMap,
    mask: np.ndarray,
    split: np.ndarray,
    n_splits: int,
    panel_size: int,
    mode: str,
    spec: dict,
    min_genes: int,
    progress: ProgressFn | None,
) -> Aggregated:
    """A CSC matrix is contiguous along its genes, so it is read along them.

    The first pass sizes every cell (and so every pseudobulk); the second
    turns each gene's counts into its values across the groups and adds them
    to the sums. Nothing grows with the number of cells but four flat arrays.
    """
    lookup = gene_map.lookup
    node = mat.node
    n_cells, n_genes = mat.n_cells, mat.n_genes
    indptr = np.asarray(node["indptr"][()], dtype=np.int64)
    indices, data = node["indices"], node["data"]
    cell_total = np.zeros(n_cells, dtype=np.float64)
    cell_all = np.zeros(n_cells, dtype=np.float64)
    cell_genes = np.zeros(n_cells, dtype=np.int64)
    pseudobulk = mode == "pseudobulk"
    cellnorm = mode == "cellnorm"

    if pseudobulk or cellnorm or min_genes > 0:
        reporter = _Reporter(progress, "scan", _GENES_DONE, n_genes)
        for first, last, low, high in _row_pieces(indptr, None, n_genes):
            cells = np.asarray(indices[low:high], dtype=np.int64)
            kept = mask[cells]
            if not kept.any():
                reporter.step(last - first)
                continue
            lengths = np.diff(indptr[first : last + 1])
            genes_of = np.repeat(np.arange(first, last, dtype=np.int64), lengths)[kept]
            values = np.asarray(data[low:high], dtype=np.float64)[kept]
            if pseudobulk or cellnorm:
                _require_counts(values)
            in_panel = lookup[genes_of] >= 0
            cells = cells[kept]
            cell_genes += np.bincount(cells, minlength=n_cells)
            # A pseudobulk is scaled to S over the panel, as the report does
            # after subsetting to protein-coding genes; a cell to its whole
            # size, as normalize_total does.
            if pseudobulk:
                cell_total += np.bincount(cells[in_panel], weights=values[in_panel], minlength=n_cells)
            if cellnorm:
                cell_all += np.bincount(cells, weights=values, minlength=n_cells)
            reporter.step(last - first)
        reporter.finish()

    selected = mask if min_genes <= 0 else (mask & (cell_genes >= min_genes))
    n_selected = int(selected.sum())
    if n_selected == 0:
        raise PrepareError("按这些条件没有选中任何细胞，请放宽筛选")
    split = np.where(selected, split, -1)
    n_cells_of = np.bincount(split[split >= 0], minlength=n_splits)
    sums = Sums(n_splits, panel_size)

    if mode in ("asis", "cellnorm"):
        reporter = _Reporter(progress, "group", _GENES_DONE, n_genes)
        for first, last, low, high in _row_pieces(indptr, None, n_genes):
            piece_cells = np.asarray(indices[low:high], dtype=np.int64)
            piece_values = np.asarray(data[low:high], dtype=np.float64)
            for gene in np.flatnonzero(lookup[first:last] >= 0) + first:
                a, b = int(indptr[gene] - low), int(indptr[gene + 1] - low)
                cells = piece_cells[a:b]
                kept = selected[cells]
                if not kept.any():
                    continue
                values = piece_values[a:b][kept]
                cells = cells[kept]
                if cellnorm:
                    sized = cell_all[cells] > 0
                    values, cells = values[sized], cells[sized]
                    if not sized.any():
                        continue
                    values = np.log1p(values * (int(spec["cell_target"]) / cell_all[cells]))
                else:
                    finite = np.isfinite(values)
                    values, cells = values[finite], cells[finite]
                # Several stored rows can be one panel gene: their values add up.
                sums.add_gene(int(lookup[gene]), split[cells], values)
            reporter.step(last - first)
        reporter.finish()
        return Aggregated(sums.means, n_cells_of, n_cells_of, n_cells_of)

    group_of_cell, group_sizes, group_split = assign_groups(selected, split, int(spec["k"]), MAX_GROUPS)
    n_groups = int(group_sizes.size)
    target = int(spec["target"])
    positions = np.flatnonzero(selected)
    group_total = np.bincount(group_of_cell[positions], weights=cell_total[positions], minlength=n_groups)
    # A pseudobulk with a count in a panel gene gives a profile; an empty one
    # gives none.
    n_profiles = np.bincount(group_split[group_total > 0], minlength=n_splits).astype(np.int64)
    # Several stored rows can be one panel gene (a de-duplicated symbol).
    # Their counts add up inside a pseudobulk, so a row's sums wait for the
    # last row of its panel gene before the log is taken.
    last_row_of = {int(lookup[row]): row for row in np.flatnonzero(lookup >= 0).tolist()}
    waiting: dict[int, np.ndarray] = {}
    reporter = _Reporter(progress, "group", _GENES_DONE, n_genes)
    for first, last, low, high in _row_pieces(indptr, None, n_genes):
        piece_cells = np.asarray(indices[low:high], dtype=np.int64)
        piece_values = np.asarray(data[low:high], dtype=np.float64)
        for gene in np.flatnonzero(lookup[first:last] >= 0) + first:
            a, b = int(indptr[gene] - low), int(indptr[gene + 1] - low)
            cells = piece_cells[a:b]
            kept = selected[cells]
            counts = np.bincount(group_of_cell[cells[kept]], weights=piece_values[a:b][kept], minlength=n_groups)
            position = int(lookup[gene])
            counts += waiting.pop(position, 0)
            if gene == last_row_of[position]:
                nonzero = counts > 0
                if nonzero.any():
                    on = np.flatnonzero(nonzero)
                    logged = np.log1p(counts[on] * (target / group_total[on]))
                    sums.add_gene(position, group_split[on], logged)
            else:
                waiting[position] = counts
        reporter.step(last - first)
    reporter.finish()
    group_count = np.bincount(group_split, minlength=n_splits).astype(np.int64)
    group_cells = np.bincount(group_split, weights=group_sizes, minlength=n_splits).astype(np.int64)
    return Aggregated(sums.means, group_cells, group_count, n_profiles)


def _dense_major(
    mat: Matrix,
    gene_map: GeneMap,
    mask: np.ndarray,
    split: np.ndarray,
    n_splits: int,
    panel_size: int,
    mode: str,
    spec: dict,
    min_genes: int,
    progress: ProgressFn | None,
) -> Aggregated:
    """A dense matrix: one row per cell, read a block of rows at a time."""
    node = mat.node
    lookup = gene_map.lookup
    panel_cols = np.flatnonzero(lookup >= 0)
    panel_pos = lookup[panel_cols].astype(np.int64)
    n_cells = mat.n_cells
    selected = mask.copy()
    if min_genes > 0:
        for first in range(0, n_cells, DENSE_BLOCK_CELLS):
            block = np.asarray(node[first : first + DENSE_BLOCK_CELLS])
            detected = (block != 0).sum(axis=1)
            selected[first : first + block.shape[0]] &= detected >= min_genes
    n_selected = int(selected.sum())
    if n_selected == 0:
        raise PrepareError("按这些条件没有选中任何细胞，请放宽筛选")
    split = np.where(selected, split, -1)
    n_cells_of = np.bincount(split[split >= 0], minlength=n_splits)
    sums = Sums(n_splits, panel_size)
    reporter = _Reporter(progress, "group", _CELLS_DONE, n_cells)

    if mode in ("asis", "cellnorm"):
        for first in range(0, n_cells, DENSE_BLOCK_CELLS):
            rows = np.flatnonzero(selected[first : first + DENSE_BLOCK_CELLS])
            if rows.size:
                cells = first + rows
                block = np.asarray(node[cells], dtype=np.float64)
                if mode == "cellnorm":
                    # The size of a cell is taken over every gene of the file.
                    _require_counts(block)
                    totals = block.sum(axis=1)
                    sized = totals > 0
                    cells = cells[sized]
                    logged = np.log1p(block[sized][:, panel_cols] * (int(spec["cell_target"]) / totals[sized])[:, None])
                else:
                    logged = np.where(np.isfinite(block[:, panel_cols]), block[:, panel_cols], 0.0)
                sums.add(
                    np.repeat(split[cells], panel_pos.size), np.tile(panel_pos, cells.size), logged.ravel()
                )
            reporter.step(min(DENSE_BLOCK_CELLS, n_cells - first))
        return Aggregated(sums.means, n_cells_of, n_cells_of, n_cells_of)

    group_of_cell, group_sizes, group_split = assign_groups(selected, split, int(spec["k"]), MAX_GROUPS)
    profiles = ProfileMean(panel_size, int(spec["target"]), group_sizes, group_split, n_splits)
    for first in range(0, n_cells, DENSE_BLOCK_CELLS):
        rows = np.flatnonzero(selected[first : first + DENSE_BLOCK_CELLS])
        if rows.size:
            block = np.asarray(node[first + rows], dtype=np.float64)[:, panel_cols]
            _require_counts(block)
            for offset, cell in enumerate((first + rows).tolist()):
                counts = np.bincount(panel_pos, weights=block[offset], minlength=panel_size)
                profiles.add(int(group_of_cell[cell]), counts)
        reporter.step(min(DENSE_BLOCK_CELLS, n_cells - first))
    profiles.close()
    reporter.finish()
    return profiles.aggregate()


def _run_cell_major(pieces, gene_map, mask, split, n_splits, panel, mode, spec, progress, n_cells) -> Aggregated:
    """Aggregate entries that come grouped by cell, in file order."""
    n_selected = int(mask.sum())
    if n_selected == 0:
        raise PrepareError("按这些条件没有选中任何细胞，请放宽筛选")
    kept_split = np.where(mask, split, -1)
    n_cells_of = np.bincount(split[mask], minlength=n_splits)
    reporter = _Reporter(progress, "group", _CELLS_DONE, n_cells)
    if mode == "pseudobulk":
        group_of_cell, group_sizes, group_split = assign_groups(mask, kept_split, int(spec["k"]), MAX_GROUPS)
        aggregate = _pseudobulk_cell_major(
            pieces, gene_map, group_of_cell, group_sizes, group_split, n_splits, len(panel), int(spec["target"]), reporter
        )
    else:
        sums = _cells_cell_major(
            pieces, gene_map, kept_split, n_splits, int(spec["cell_target"]) if mode == "cellnorm" else None, reporter
        )
        aggregate = Aggregated(sums.means, n_cells_of, n_cells_of, n_cells_of)
    reporter.finish()
    return aggregate


def convert(params: dict, model_dir: str, progress: ProgressFn | None = None) -> dict:
    """Turn one single-cell file into a baseline table per group of cells."""
    started = time.time()
    params = params if isinstance(params, dict) else {}
    decoder = str(params.get("decoder") or "")
    spec = DATASETS.get(decoder)
    if spec is None:
        raise PrepareError("没有名为 {decoder!r} 的模型", decoder=decoder)
    if spec.get("bulk"):
        raise PrepareError("l1000 对应的是 bulk 测序数据，不能用单细胞文件生成基线")
    mode = str(params.get("mode") or "") or None
    if mode is not None and mode not in ("pseudobulk", "asis", "cellnorm"):
        raise PrepareError("不认识的处理方式 {mode!r}", mode=mode)
    panel_path = _panel_path(model_dir, decoder)
    if not os.path.isfile(panel_path):
        raise PrepareError("模型文件夹里没有 {decoder} 的基因面板，请先选择完整的模型文件夹", decoder=decoder)
    panel = load_panel(panel_path)
    path = str(params.get("path") or "")
    out_dir = str(params.get("out_dir") or "")
    if not out_dir:
        raise PrepareError("没有指定输出位置")
    kind = classify(path)
    if kind == "h5ad":
        gene_map, described = _convert_h5ad(path, params, panel, mode, spec, progress)
    elif kind == "h5":
        gene_map, described = _convert_10x(path, params, panel, mode, spec, progress)
    else:
        gene_map, described = _convert_mtx(path, params, panel, mode, spec, progress)
    return _finish(kind, path, out_dir, panel, gene_map, described, params, spec, started)


def _mode_for(mode: str | None, spec: dict, integer: bool) -> str:
    """The way the baseline is made, when the window has not said.

    A model normalised cell by cell (TISCH's) has the one pipeline: counts
    are normalised here, and values that are not counts are taken as they
    are. The other models pseudobulk raw counts.
    """
    if mode is None:
        mode = (("cellnorm" if integer else "asis") if spec.get("cell_target") else "pseudobulk")
    if mode == "pseudobulk" and not spec.get("k"):
        raise PrepareError("这个模型没有对应的拟Bulk参数，只能用「按文件原值」")
    if mode == "cellnorm" and not spec.get("cell_target"):
        raise PrepareError("这个模型不是按细胞归一化的，不能用「每个细胞各自归一化」")
    return mode


def _read_symbols(f, gene_column: str, n_expected: int, source_id: str) -> list[str]:
    """One symbol per stored gene, from the column the user chose."""
    where, _, name = gene_column.partition("/")
    if where not in f:
        raise PrepareError("文件里没有 {where}，读不了基因符号", where=where)
    grp = f[where]
    node = _index_dataset(grp) if name == "_index" else grp[name]
    symbols = _column_values(node)
    if len(symbols) != n_expected:
        raise PrepareError(
            "计数来源 {source} 有 {expected} 个基因，而 {column} 有 {rows} 行，对不上。"
            "请换一个计数来源，或改选 raw/var 下面的基因符号列。",
            source=source_id,
            expected=n_expected,
            column=gene_column,
            rows=len(symbols),
        )
    return symbols


def _cell_pieces(indptr, indices, data, mask, cells_cap: int):
    """Entries grouped by cell for a matrix whose cells are the rows."""
    for first, last, low, high in _row_pieces(indptr, mask, cells_cap):
        cells = np.repeat(np.arange(first, last, dtype=np.int64), np.diff(indptr[first : last + 1]))
        yield cells, np.asarray(indices[low:high]), np.asarray(data[low:high])


def _selection_of(params: dict, lookup, n_cells: int) -> tuple[np.ndarray, np.ndarray, list[str]]:
    return _selection(
        lookup,
        n_cells,
        _conditions(params),
        params.get("group_column") or None,
        params.get("group_values"),
    )


def _stored_scale_note(info: dict, cell_target: int) -> str | None:
    """What is wrong with values averaged as stored for a cell-normalised model."""
    scale = info.get("scale") or {}
    on_scale = abs(scale.get("total", 0.0) / cell_target - 1.0) <= SCALE_TOLERANCE
    if info.get("kind") == "lognorm" and scale.get("base") == "e" and on_scale:
        return None
    total = scale.get("total", 0.0)
    if info.get("kind") == "lognorm":
        logged = say("取了自然对数") if scale.get("base") == "e" else say("取了以 2 为底的对数")
        how = say("；这个文件是每个细胞缩放到 {total:g} 后{logged}", total=total, logged=logged)
    elif info.get("kind") == "scaled":
        how = say("；这个文件是每个细胞缩放到 {total:g}，没有取对数", total=total)
    else:
        how = ""
    return say(
        "文件的取值不是 TISCH 的归一化方式（每个细胞缩放到 {target:,} 后取自然对数），按原值取平均后数值尺度可能对不上{how}",
        target=cell_target,
        how=how,
    )


def _convert_h5ad(path, params, panel, mode, spec, progress) -> tuple[GeneMap, dict]:
    with _open_h5(path) as f:
        sources, _warnings = _count_sources(f)
        # The counts where they are; with nothing that looks like counts, X,
        # and what is wrong with it is reported where it is used.
        source_id = str(params.get("count_source") or "") or _guess_count_source(sources)
        if not source_id:
            source_id = sources[0]["id"] if sources else ""
        if source_id not in [s["id"] for s in sources]:
            raise PrepareError("这个文件里没有找到可以用的表达矩阵")
        chosen = next(s for s in sources if s["id"] == source_id)
        mode = _mode_for(mode, spec, chosen["integer"])
        mat = _describe(f[source_id])
        n_cells = int(_index_dataset(f["obs"]).shape[0]) if "obs" in f else mat.n_cells
        if mat.n_cells != n_cells:
            raise PrepareError(
                "{source} 的细胞数（{found}）和文件的 obs（{observed}）对不上",
                source=source_id,
                found=mat.n_cells,
                observed=n_cells,
            )
        gene_column = str(params.get("gene_column") or "")
        if not gene_column:
            columns = _gene_columns(f, "var")
            if "raw" in f and "var" in f["raw"]:
                columns += _gene_columns(f, "raw/var")
            gene_column = _guess_gene_column(columns) or ""
        if not gene_column:
            raise PrepareError("找不到基因符号列，请选写着基因符号（如 ACTB、GAPDH）的那一列")
        gene_map = map_genes(_read_symbols(f, gene_column, mat.n_genes, source_id), panel)
        obs = f["obs"] if "obs" in f else None

        def lookup(name: str):
            if obs is None or name not in obs:
                raise PrepareError("文件里没有 obs 列 {name!r}", name=name)
            return _column_codes(obs[name])

        mask, split, labels = _selection_of(params, lookup, n_cells)
        min_genes = int(params.get("min_genes") or 0)
        before = int(mask.sum())
        if mat.layout == "csr":
            node = f[source_id]
            indptr = np.asarray(node["indptr"][()], dtype=np.int64)
            if min_genes > 0:
                mask = mask & (np.diff(indptr) >= min_genes)
            pieces = _cell_pieces(indptr, node["indices"], node["data"], mask, _cells_cap_for(mode, spec))
            aggregate = _run_cell_major(pieces, gene_map, mask, split, len(labels), panel, mode, spec, progress, n_cells)
        elif mat.layout == "dense":
            aggregate = _dense_major(mat, gene_map, mask, split, len(labels), len(panel), mode, spec, min_genes, progress)
        else:
            aggregate = _gene_major(mat, gene_map, mask, split, len(labels), len(panel), mode, spec, min_genes, progress)
        # A model normalised cell by cell takes the file's values as they are
        # when they are not counts; whether they are on its scale is said.
        return gene_map, _described(aggregate, n_cells, before, source_id, gene_column, labels, mode, chosen)


def _convert_10x(path, params, panel, mode, spec, progress) -> tuple[GeneMap, dict]:
    with _open_h5(path) as f:
        m = f["matrix"]
        features = _10x_features(m)
        id_column = f"{features['prefix']}/{features['id_key']}"
        use_ids = str(params.get("gene_column") or "") == id_column or not features["names"]
        symbols = features["ids"] if use_ids else features["names"]
        if not symbols:
            raise PrepareError("这个 10x 文件里没有基因名称，也没有基因编号")
        shape = _attr(m, "shape")
        if isinstance(shape, list) and len(shape) == 2 and int(shape[0]) != len(symbols):
            raise PrepareError("这个 10x 文件里基因表的行数和矩阵的基因数对不上")
        if features["types"]:
            # A v3 file can hold features that are not genes; they are left out.
            symbols = [s if _is_gene(t) else "" for s, t in zip(symbols, features["types"])]
        gene_map = map_genes(symbols, panel)
        indptr = np.asarray(m["indptr"][()], dtype=np.int64)
        n_cells = int(indptr.shape[0] - 1)
        info = _10x_matrix_info(m)
        mode = _mode_for(mode, spec, info["integer"])
        # The only annotation a 10x file carries is the sample its barcodes
        # were written with, when they were.
        prefixes = _barcode_samples(_strings(m["barcodes"])) if "barcodes" in m else []

        def lookup(name: str):
            if name == BARCODE_SAMPLE and prefixes:
                return _factorized(prefixes)
            raise PrepareError("这个 10x 文件里没有 obs 列 {name!r}：它不带细胞注释，只有条形码", name=name)

        mask, split, labels = _selection_of(params, lookup, n_cells)
        min_genes = int(params.get("min_genes") or 0)
        before = int(mask.sum())
        if min_genes > 0:
            mask = np.diff(indptr) >= min_genes
        # The matrix is stored column by column, and a column is a cell.
        pieces = _cell_pieces(indptr, m["indices"], m["data"], mask, _cells_cap_for(mode, spec))
        aggregate = _run_cell_major(pieces, gene_map, mask, split, len(labels), panel, mode, spec, progress, n_cells)
        return gene_map, _described(
            aggregate,
            n_cells,
            before,
            "matrix",
            id_column if use_ids else f"{features['prefix']}/{features['name_key']}",
            labels,
            mode,
            info,
        )


def _convert_mtx(path, params, panel, mode, spec, progress) -> tuple[GeneMap, dict]:
    folder = _mtx_locate(path)
    columns = _feature_columns(folder.features)
    symbols = None
    gene_column = str(params.get("gene_column") or "")
    if gene_column.startswith("features/"):
        try:
            index = int(gene_column.split("/", 1)[1]) - 1
        except ValueError:
            index = -1
        if 0 <= index < len(columns):
            symbols = columns[index]
    if symbols is None:
        symbols = next((c for c in columns if _looks_like_symbols(c[:200])), columns[-1] if columns else [])
    cells_first = folder.cells_axis == 0
    n_cells = folder.n_rows if cells_first else folder.n_cols
    n_genes = folder.n_cols if cells_first else folder.n_rows
    if not symbols or len(symbols) != n_genes:
        raise PrepareError("features.tsv 的行数和 matrix.mtx 的基因数对不上，读不了基因符号")
    gene_map = map_genes(symbols, panel)
    gene_column = f"features/{columns.index(symbols) + 1}"
    info = _mtx_matrix_info(folder)
    mode = _mode_for(mode, spec, info["integer"])

    def lookup(name: str):
        raise PrepareError("Matrix Market 文件夹里没有 obs 列 {name!r}：它不带细胞注释", name=name)

    mask, split, labels = _selection_of(params, lookup, n_cells)
    min_genes = int(params.get("min_genes") or 0)
    before = int(mask.sum())
    if min_genes > 0:
        detected = np.zeros(n_cells, dtype=np.int64)
        with _open_binary(folder.matrix) as fh:
            _mtx_header(fh)
            for triplets in _mtx_entries(fh, folder.nnz):
                cells = triplets[:, folder.cells_axis].astype(np.int64) - 1
                detected += np.bincount(cells, minlength=n_cells)
        mask = detected >= min_genes

    def pieces():
        last_cell = -1
        with _open_binary(folder.matrix) as fh:
            _mtx_header(fh)
            for triplets in _mtx_entries(fh, folder.nnz):
                cells = triplets[:, folder.cells_axis].astype(np.int64) - 1
                genes = triplets[:, 1 - folder.cells_axis].astype(np.int64) - 1
                if cells.size == 0:
                    continue
                # 10x writes the triplets cell by cell; anything else is not
                # a file this reader was written for.
                if int(cells[0]) < last_cell or bool((np.diff(cells) < 0).any()):
                    raise PrepareError("这个 matrix.mtx 不是按细胞排列的，需要 10x Cell Ranger 导出的格式")
                last_cell = int(cells[-1])
                if int(cells.max()) >= n_cells or int(genes.min()) < 0 or int(genes.max()) >= n_genes:
                    raise PrepareError("matrix.mtx 的下标超出了 features.tsv 或 barcodes.tsv 的行数")
                kept = mask[cells]
                cells, genes, values = cells[kept], genes[kept], triplets[kept, 2]
                for piece in _entry_pieces(cells, _cells_cap_for(mode, spec)):
                    yield cells[piece], genes[piece], values[piece]

    aggregate = _run_cell_major(pieces(), gene_map, mask, split, len(labels), panel, mode, spec, progress, n_cells)
    return gene_map, _described(aggregate, n_cells, before, "matrix", gene_column, labels, mode, info)


def _described(
    aggregate: Aggregated,
    n_cells: int,
    before: int,
    source_id: str,
    gene_column: str,
    labels: list[str],
    mode: str,
    chosen: dict,
) -> dict:
    """The aggregation with what is the same for every group of the file."""
    return {
        "aggregate": aggregate,
        "labels": labels,
        "n_cells_total": int(n_cells),
        "removed_by_min_genes": before - int(aggregate.n_cells.sum()),
        "count_source": source_id,
        "gene_column": gene_column,
        "mode": mode,
        # What the chosen matrix's values are: a model normalised cell by
        # cell takes them as they are when they are not counts.
        "chosen": chosen,
    }


def _write_table(csv_path: str, panel: list[str], positions: np.ndarray, mean: np.ndarray) -> None:
    with open(csv_path, "w", encoding="utf-8", newline="") as f:
        f.write("gene,expression\n")
        for pos in positions.tolist():
            # Eight significant digits: the model ranks the genes of a baseline
            # by expression, and coarser values would create ties.
            f.write(f"{panel[pos]},{mean[pos]:.8g}\n")


def _finish(
    kind: str,
    path: str,
    out_dir: str,
    panel: list[str],
    gene_map: GeneMap,
    described: dict,
    params: dict,
    spec: dict,
    started: float,
) -> dict:
    """Check the result, write one table per group and describe what was done."""
    aggregate: Aggregated = described["aggregate"]
    labels: list[str] = described["labels"]
    mode = described["mode"]
    matched = gene_map.matched
    if matched < min(MIN_MATCHED_GENES, len(panel)):
        raise PrepareError(
            "文件里的基因符号只匹配到 {matched} 个面板基因（面板共 {panel} 个）。"
            "请确认选的是写着基因符号的那一列；只有 Ensembl 编号（ENSG 开头）的文件需要先补上符号列。",
            matched=matched,
            panel=len(panel),
        )
    positions = gene_map.matched_positions
    kept = np.flatnonzero(aggregate.n_cells > 0)
    if kept.size == 0:
        raise PrepareError("按这些条件没有选中任何细胞，请放宽筛选")
    means = aggregate.means()[kept]
    os.makedirs(out_dir, exist_ok=True)
    k = spec.get("k")
    groups: list[dict] = []
    for at, index in enumerate(kept.tolist()):
        values = means[at][positions]
        table = "expression.csv" if kept.size == 1 else f"group_{at}.csv"
        csv_path = os.path.join(out_dir, table)
        _write_table(csv_path, panel, positions, means[at])
        quantiles = np.quantile(values, (0.25, 0.5, 0.75, 0.9, 0.99)) if values.size else np.zeros(5)
        n_cells = int(aggregate.n_cells[index])
        warnings: list[str] = []
        few = 10 * int(k) if k else MIN_QUIET_CELLS
        if n_cells < few:
            how = say("（每份拟Bulk由 {k} 个细胞组成）", k=k) if k else ""
            warnings.append(say("这一组只有 {n} 个细胞{how}，基线会有噪声", n=n_cells, how=how))
        empty = int(aggregate.n_groups[index] - aggregate.n_profiles[index])
        if empty:
            warnings.append(say("这一组有 {n} 份拟Bulk里没有任何面板基因的计数，没有计入平均", n=empty))
        groups.append(
            {
                "label": labels[index] or None,
                "csv_path": csv_path,
                "n_cells_selected": n_cells,
                "n_groups": int(aggregate.n_groups[index]),
                "n_profiles": int(aggregate.n_profiles[index]),
                "n_genes_expressed": int((values > 0).sum()),
                "max": float(values.max()) if values.size else 0.0,
                "q25": float(quantiles[0]),
                "q50": float(quantiles[1]),
                "q75": float(quantiles[2]),
                "q90": float(quantiles[3]),
                "q99": float(quantiles[4]),
                "warnings": warnings,
            }
        )
    min_genes = int(params.get("min_genes") or 0)
    warnings = []
    if matched < 0.9 * len(panel):
        warnings.append(say("面板里有 {missing} 个基因在文件里没有找到，它们在基线里记为 0", missing=len(panel) - matched))
    if gene_map.case_folded > 0.3 * matched:
        warnings.append(
            say("文件里的基因符号多数不是全大写（像是小鼠的写法），已按同名的人类基因匹配；模型是用人类数据训练的，结果仅供参考")
        )
    if mode == "asis":
        if spec.get("cell_target"):
            note = _stored_scale_note(described["chosen"], int(spec["cell_target"]))
            if note:
                warnings.append(note)
        else:
            warnings.append(say("按文件原值取平均，没有重新归一化。请确认文件的归一化方式与所选模型一致，否则数值尺度会对不上"))
    if described["removed_by_min_genes"]:
        warnings.append(
            say(
                "有 {n} 个细胞检测到的基因少于 {min} 个，没有用上",
                n=described["removed_by_min_genes"],
                min=min_genes,
            )
        )
    return {
        "kind": kind,
        "source": _file_info(path),
        "decoder": params.get("decoder"),
        "mode": mode,
        "k": k,
        "target": spec.get("target"),
        "cell_target": spec.get("cell_target"),
        "n_cells_total": described["n_cells_total"],
        "n_cells_selected": int(aggregate.n_cells.sum()),
        "n_genes_file": int(gene_map.lookup.shape[0]),
        "n_genes_panel": len(panel),
        "n_genes_matched": int(matched),
        "n_genes_merged": int(gene_map.merged),
        "count_source": described["count_source"] or params.get("count_source"),
        "gene_column": described["gene_column"] or params.get("gene_column"),
        "group_column": params.get("group_column") or None,
        "group_values": list(labels) if params.get("group_column") else None,
        "conditions": [{"column": c, "values": v} for c, v in _conditions(params)],
        "min_genes": min_genes,
        "elapsed_seconds": round(time.time() - started, 2),
        "warnings": warnings,
        "groups": groups,
    }
