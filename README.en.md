# ASTRA CellGemma (web edition)

**[中文](README.md)** · Virtual Cell Teaching Workbench for CellGemma · MLX 4-bit · by JLiu @ASTRA

This is the local web edition of ASTRA CellGemma: a small Python server runs on your own Apple Silicon Mac, the page opens in a browser, and CellGemma's virtual-cell perturbation predictions are computed on the machine. Pick a cellular context, add a drug, knock down or activate a gene, stimulate with a cytokine, or set a clinical treatment condition, and the model predicts the transcriptional response, so the RT-qPCR and RNA-seq validation list can be narrowed before anyone goes into the cell room.

The model, the expression tables you upload and the results all stay on the machine. There is no desktop app and no MCP server. The page is in the repository as it was built; its source is not published.

## A look

[![Workbench](docs/screenshots/canvas.en.png)](docs/screenshots/canvas.en.png)

The workbench. Three steps on the left — context and baseline, perturbation, replicates and run — and the results open in place in the charts on the right: here A549 (`tahoe`) with Panobinostat, 126 genes up and 125 down. Click a picture to see it whole.

| Response | Scatter |
|---|---|
| [![Response: bar charts and a table of the up and down genes](docs/screenshots/response.en.png)](docs/screenshots/response.en.png) | [![Scatter: baseline against predicted expression](docs/screenshots/scatter.en.png)](docs/screenshots/scatter.en.png) |

**Response** draws the genes at the top of the round as bar charts and lists them in a table, with SVG and CSV exports; **Scatter** plots the 200 genes with the largest residual, baseline expression along the bottom and predicted expression up the side.

[![Tutorial: how the model works and how to work with it](docs/screenshots/guide.en.png)](docs/screenshots/guide.en.png)

The **Tutorial** is for whoever is about to go into the cell room: how the model works, how to read what it says, and how the validation list gets narrowed, with five official example cases that load into the workbench in one click.

## Quick start

You need an Apple Silicon Mac with macOS 27 or later and Python 3.11 or later. Windows and Linux are not supported; see “Requirements” below. The page is in the repository as it was built, so nothing has to be installed besides the Python packages below.

```sh
# 1. Get the repository onto the machine and go into its folder
# 2. One Python environment holds the server and the engine
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
# 3. Start the local server; it opens the browser by itself
python -m cellgemma_web
```

The page is at <http://127.0.0.1:8765>. The first time, click “Download Model” at the top right to fetch the 4-bit model (about 4.5 GB). When it has arrived, go back to the canvas, choose a cellular context and run. Ctrl-C in the terminal stops the server.

```sh
python -m cellgemma_web --help
#   --port 8800      another port
#   --data-dir DIR  where the model, the results and the uploads are kept
#   --no-open       do not open the browser
```

When PyPI is slow or unreachable, a mirror will do: `pip install -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple`. The model can come from another address too, named in the download window (`https://` only).

## What this edition has

- A four-step canvas: choose the cellular context and data → choose the perturbation and its conditions → set the replicates and run → the results open in place on the charts
- Differential response, expression scatter, sampling QC, an overview of the experiment; every round shows the prompt that was actually used and the matching Python / CLI code to copy
- A built-in guide to the principle and the wet-lab workflow, a decoder advisor, and a reagent library of 19 common drugs (SMILES, default concentration, PubChem CID, mechanism); for a drug that is not in the library, an English name is looked up online
- `tahoe` and `k562` ship with 100 real control cells each and run as soon as they are picked; the other decoders take an uploaded CSV / TSV expression table
- The model download: pause, go on, give up; a model folder obtained elsewhere can be checked file by file before it is used, or an existing folder can be named by its path
- Chinese / English interface, light and dark themes

**Not carried over yet** (and not shown in the page): preparing an expression table from a single-cell file, pathway enrichment, and running a list of treatments and comparing them. The part of the engine that prepares tables (`engine/prepare.py`) is in the repository; the page is not wired to it yet.

## How it works

CellGemma is a two-stage model built on Gemma 4 E4B and designed for single-cell transcriptomic perturbation prediction. A round has two steps:

1. **Residual prediction.** The prompt is a fixed instruction prefix, the perturbation (a drug's structure and concentration, or the gene or cytokine to perturb), the most highly expressed genes of the control cells, and the dataset's average response. The model emits an ordered sequence of `+GENE` / `−GENE` tokens by effect size: the part of the response that is specific to this perturbation.
2. **Decoding.** A small dataset-specific MLP (a decoder, below) turns the residual into quantitative expression and Log2 FC on the dataset's gene panel.

This project's engine runs the model with MLX in 4-bit: the weights are about 4.1 GB, and one Apple Silicon Mac is enough.

## Requirements

| | |
|---|---|
| System | macOS 27 or later (required by the MLX in the engine; on an older system the engine does not load) |
| Chip | Apple Silicon (M1 or newer; MLX runs its GPU inference only on Apple Silicon) |
| Other systems | Not supported. The engine has only been run and verified on Apple Silicon Macs; on Windows and Linux the server does not start it, so nothing can be predicted |
| Unified memory | 12 GB minimum, 16 GB or more recommended |
| Available memory | At least 5.5 GB once the engine has loaded |
| Python | 3.11 or later (verified with 3.12) |

The engine starts the first time the server needs it and takes about 7 seconds to load the model; after that a round of `samples=1` with `max_tokens=512` takes about 7–10 seconds (both measured on the development machine). Left 15 minutes without a request, the engine stops by itself and gives the memory back.

## Model

The model weights are not part of this repository. The engine expects a model folder laid out like this:

```
<model folder>/
├── config.json
├── model.safetensors              # 4-bit weights; sharded checkpoints use model.safetensors.index.json
├── tokenizer.json
├── controls_sample.json           # the control cells of every decoder
├── kg_sentences.json              # what each gene does; used by the gene and cytokine prompts
└── decoders/
    └── <decoder>/
        ├── mean_delta_global.json # the dataset's average response
        └── model.safetensors      # the dataset's MLP
```

The model folder is looked for in this order: the `CELLGEMMA_MODEL` environment variable → the folder chosen last time → the repository's `model/` → the data directory's `model/` → a model the server fetched itself (under `models/` in the data directory, the 4-bit one first).

### Downloading the model

Click “Download Model” at the top right of the page. By default the 4-bit model is fetched from Hugging Face (`bsisduck/cellgemma-e4b-mlx-4bit`, about 4.5 GB); the 16-bit one can be chosen instead (about 15.6 GB, twice as slow). When it has arrived, the server switches to it.

- A download that was cut off goes on from where it stood. Each file is kept as a `.part` until its size and sha256 have been checked.
- “Pause” keeps what has arrived; “Give up” deletes it.
- The same window can “check a folder you already have”: a model folder obtained from somewhere else is checked file by file first, and used as it is when nothing is wrong.

The check is made against a list kept in the repository (`model-manifests/`): the model's repository pinned to one commit, with the size and the sha256 of every file, written by `scripts/gen_model_manifest.py`. So one list covers the files the server downloads and the files that came from elsewhere alike, whichever source they came from.

## Built-in decoders

| decoder | Cellular context and data source | Perturbation | Gene panel | Control cells |
|---|---|---|---|---|
| `tahoe` | A549, Tahoe-100M drug screen | drug | 19,720 | 100 built in |
| `k562` | K562, Replogle genome-wide CRISPRi | gene | 18,238 | 100 built in |
| `l1000` | many cell lines, LINCS L1000 | drug | 11,923 | upload |
| `sciplex` | A549 / K562 / MCF7, sci-Plex | drug | 18,947 | upload |
| `emeraldbay` | several cancer cell lines, Emerald Bay | drug | 19,860 | upload |
| `rpe1` | RPE1, Replogle Perturb-seq | gene | 18,238 | upload |
| `hepg2` | HepG2, Nadig Perturb-seq | gene | 18,238 | upload |
| `jurkat` | Jurkat, Nadig Perturb-seq | gene | 18,238 | upload |
| `norman` | K562 CRISPRa, Norman 2019 | gene | 18,149 | upload |
| `vcc` | H1 stem cells, Virtual Cell Challenge | gene | 18,080 | upload |
| `parse` | human PBMC, Parse 90 cytokines atlas | cytokine | 18,330 | upload |
| `dong` | primary immune cells, Dong | cytokine | 14,985 | upload |
| `tisch` | patient tumour microenvironment, TISCH | clinical | 18,542 | upload |

The decoders marked “upload” have no built-in control cells: provide your own log-normalised expression table (CSV or TSV, row names are human HGNC gene symbols in upper case, at least 200 of them on the gene panel). Click “Upload CSV / TSV” in the first step of the canvas: the file is sent to the local server and kept under `uploads/` in the data directory, and a round takes the path the server gave; no other path is taken.

The “A549” in the `tahoe` row is only the cell line its built-in control cells come from, not what the decoder is for: it stands for the whole of Tahoe-100M (50 cancer cell lines). For another cell line, provide an expression table of its own untreated (vehicle-control) cells. The first step of the canvas and the guide's decoder table say what samples each decoder is suited to.

## Before reading a result

- **The decoder has to match the data source.** The model does not generalise well across decoders: with the wrong one the engine still produces numbers, but they mean little. When in doubt, use the advisor in the page.
- **`top_up` / `top_down` are not a list of differentially expressed genes picked by a threshold.** The rows with `model_predicted: false` were never emitted by the model; their change is only the dataset's average response. The model's own ranking is in `consensus_top_up` / `consensus_top_down`.
- **Sampling is random.** For a round that counts, use 3–5 replicates and read the consensus between them, not one output.
- **Drug names and structures are compared as text in this edition.** When a drug name from the reagent library is paired with a different SMILES, the run button stays off. The page does not compare structures, so the same compound written as another SMILES counts as a mismatch too: use the library's SMILES, or give the drug a name the library does not have.

## How accurate it is

What was measured, how, and all the numbers are in [`docs/validation.md`](docs/validation.md) (in Chinese). The engine is the same code as the desktop edition's, so those numbers hold here. In short:

- **What follows the reference implementation matches it.** The prompt's text and tokens are identical to the model card's; the decoder differs from the model card's implementation at the level of float32 rounding (at most 8.8×10⁻⁶).
- **4-bit quantisation changes the order of the genes at the top.** With greedy decoding it differs from the full-precision model almost at the first token. Walking the full-precision path step by step: 97% of the genes full precision chose are still in the 4-bit model's top ten, and in 44% of the steps its first choice is the same. So read a result as “which genes are near the top”, not as which place one gene takes, and use the consensus of 3–5 replicates.
- **Against the 16-bit model, the difference is no larger than sampling noise.** Run once each with the same seed, the two models part after 1.3 shared genes on average; but with 3 replicates combined into one ranking, their top 100 genes overlap by 0.6, and their agreement with the measured data differs by 0.01 to 0.02.
- **Agreement with measured data.** On 4 Replogle knock-downs (data the model saw in training), with the default settings (512 tokens, 3 replicates), the Spearman correlation between prediction and measurement is 0.72 over the 500 most changed genes and 0.49 over all genes; with 2,048 tokens or more, 0.81 to 0.82 and 0.45 to 0.50. On one dataset the model had not seen (PIE) it is close to random. A prediction is a hypothesis waiting for an experiment.

## What is where, and tests

```
cellgemma_web/   the local server (Python, FastAPI): the page's API, the engine process, the model download, saved results
engine/          the Python / MLX inference engine, started by the server as a process of its own
web/             the page as it was built (HTML, JS, CSS), served from there; its source is not published
model-manifests/ the model lists: the repository's commit, the size and sha256 of every file
scripts/         gen_model_manifest.py writes the lists; verify/ holds the scripts that check the engine
tests/           the server's tests
docs/            validation.md: the record of what was measured
```

The page talks to the server only through the API under `/api/`, which answers pages on this computer only: `GET /api/status`, `GET /api/decoders`, `POST /api/rounds`, `GET /api/events` (what the server pushes: a round's stages, a download's progress), `GET /api/models/catalog`, `POST /api/models/download` and so on. A page with no local server behind it (opened directly, or with `?mock` in the address) shows sample data and cannot predict.

After changing the server, run its tests:

```sh
python -m unittest discover -s tests -p "test_*.py"          # the server: engine process, model download, API, event stream
cd engine && python -m unittest discover -s tests            # the engine, without loading the model
```

Read [CONTRIBUTING.md](CONTRIBUTING.md) before changing the engine.

## Data and privacy

- Inference is done entirely on the machine; the expression tables you upload and the results do not leave it. The local server listens on `127.0.0.1` only and answers only pages opened from its own address.
- The network is used for two things only: fetching the model (from Hugging Face, or from another `https://` address you name) and looking things up in public databases: compounds that are not in the reagent library in PubChem or NCI Cactus, gene information in mygene.info. What goes out is a drug name, a SMILES or a gene symbol; never an expression value.
- The data directory is `~/Library/Application Support/ai.astra.cellgemma-web` by default, and `CELLGEMMA_DATA_DIR` moves it. In it: the model folder chosen last time, the models the server fetched, the uploaded expression tables (`uploads/`) and the saved results (`rounds/`, the newest 100 by default). A round is kept as two files: `pred_<time>_<pid>_<dataset>.json` is the result, and `<the same>.full.json` holds the value of every gene of the panel.

## Licence

The code in this repository (the server and the engine) is released under the [Apache License 2.0](LICENSE), copyright © 2026 JLiu, the same licence as the upstream model. The page is in the repository as it was built (`web/`); its source is not published.

The libraries the page is built with (React; cosmos.gl, an OpenJS Foundation incubated project, which draws the network graphs; and others, mostly under the MIT licence) are not covered by this repository's licence; their notices are all in `web/THIRD-PARTY-NOTICES.txt`.

CellGemma is a model released by Google DeepMind (Apache 2.0); its weights are not part of this repository, and the datasets the model folder's decoders and control cells are based on (Tahoe-100M, Replogle, LINCS L1000 and others) have terms of their own. None of that is covered by this repository's licence.

This is an independent third-party project, not affiliated with Google DeepMind, and not endorsed or sponsored by it.

## Contact

JLiu @ASTRA · [1cellbio.com](https://1cellbio.com)

Scan with WeChat to talk about how it works for you:

<img src="docs/wechat-qr.png" alt="WeChat QR code" width="220">

## Disclaimer

For research and teaching only; not for clinical diagnosis. Predictions are computational hypotheses and need validation in the lab.
