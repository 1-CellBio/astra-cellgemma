#!/usr/bin/env python3
"""Write the model manifests the server downloads with.

For each model the server can fetch, this reads the Hugging Face repository at
one revision and writes what every file the engine needs weighs and hashes
(``model-manifests/<id>.json``): the download then checks each
file against the manifest instead of trusting whatever the endpoint hands out,
which also lets a mirror or a plain file server stand in for Hugging Face.
Nothing here needs the model itself.

    python3 scripts/gen_model_manifest.py            # rewrite both manifests
    python3 scripts/gen_model_manifest.py --check model   # check a local model folder

The checksum of a large file is the repository's own (LFS stores the sha256 of
what was uploaded); a small file is fetched here with the system's curl and hashed, after checking
it against the repository's git blob id. Only the standard library is used.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
import sys
from pathlib import Path

DEFAULT_ENDPOINT = "https://huggingface.co"
REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = REPO_ROOT / "model-manifests"
USER_AGENT = "cellgemma-app-manifest/1"

# What the engine reads from a model folder (`looks_like_model` and
# `check_folder` in cellgemma_web/models.py) and the license that travels with it.
TOP_LEVEL = ("config.json", "tokenizer.json", "controls_sample.json", "generation_config.json",
             "tokenizer_config.json", "kg_sentences.json", "model.safetensors.index.json")
PER_DECODER = ("config.json", "mean_delta_global.json", "model.safetensors")
OPTIONAL = ("LICENSE",)

VARIANTS = (
    ("4bit", "bsisduck/cellgemma-e4b-mlx-4bit", "CellGemma E4B (MLX 4-bit)"),
    ("bf16", "bsisduck/cellgemma-e4b-mlx-bf16", "CellGemma E4B (MLX BF16)"),
)


def fetch(url: str) -> bytes:
    """GET `url` with the system's curl, which asks again when the line drops."""
    done = subprocess.run(
        ["/usr/bin/curl", "-sS", "-L", "--fail", "--max-time", "60", "--retry", "3", "--retry-delay", "2",
         "-A", USER_AGENT, "-H", "Accept-Encoding: identity", url],
        capture_output=True,
        check=False,
    )
    if done.returncode != 0:
        raise SystemExit(f"fetching {url} failed: curl exit {done.returncode}: {done.stderr.decode(errors='replace').strip()}")
    return done.stdout


def wanted(path: str) -> bool:
    parts = path.split("/")
    if len(parts) == 1:
        return parts[0] in TOP_LEVEL or parts[0] in OPTIONAL or path.startswith("model") and path.endswith(".safetensors")
    if len(parts) == 3 and parts[0] == "decoders":
        return parts[2] in PER_DECODER
    return False


def git_blob_id(content: bytes) -> str:
    digest = hashlib.sha1()
    digest.update(f"blob {len(content)}\0".encode())
    digest.update(content)
    return digest.hexdigest()


def manifest(endpoint: str, variant: str, repo: str, title: str) -> dict:
    info = json.loads(fetch(f"{endpoint}/api/models/{repo}"))
    revision = info["sha"]
    tree = json.loads(fetch(f"{endpoint}/api/models/{repo}/tree/{revision}?recursive=true"))
    if len(tree) >= 1000:
        # One page holds at most this many rows, and the next comes in a Link
        # header this script does not follow: a repository that large needs
        # more here before its manifest can be trusted.
        raise SystemExit(f"{repo}: the listing fills a whole page ({len(tree)} rows); some files may be left out")
    files = []
    for row in tree:
        path = row.get("path", "")
        if row.get("type") != "file" or not wanted(path):
            continue
        entry = {"path": path, "bytes": row["size"]}
        lfs = row.get("lfs")
        if lfs:
            entry["sha256"] = lfs["oid"]
        else:
            content = fetch(f"{endpoint}/{repo}/resolve/{revision}/{path}")
            if len(content) != row["size"] or git_blob_id(content) != row["oid"]:
                raise SystemExit(f"{repo}/{path}: what was fetched is not what the listing describes")
            entry["sha256"] = hashlib.sha256(content).hexdigest()
        if path in OPTIONAL:
            entry["optional"] = True
        files.append(entry)
    if not any(f["path"].endswith(".safetensors") and "/" not in f["path"] for f in files):
        raise SystemExit(f"{repo}: no language-model weights found")
    # The weights come last: what is cheap to fetch finishes first, and a wrong
    # endpoint shows itself before anything large moves.
    files.sort(key=lambda f: (f["bytes"], f["path"]))
    return {
        "id": variant,
        "repo": repo,
        "revision": revision,
        "title": title,
        "bytes": sum(f["bytes"] for f in files),
        "files": files,
    }


def sha256_of(path: Path) -> str:
    digest = hashlib.sha256()
    with open(path, "rb") as handle:
        while True:
            chunk = handle.read(1 << 22)
            if not chunk:
                break
            digest.update(chunk)
    return digest.hexdigest()


def check(folder: Path) -> int:
    """Compare a model folder with the one manifest that describes it: the one
    whose files are mostly there, since the two share everything but the weights."""
    manifests = [json.loads(name.read_text(encoding="utf-8")) for name in sorted(OUT_DIR.glob("*.json"))]
    present = {data["id"]: sum((folder / f["path"]).is_file() for f in data["files"]) for data in manifests}
    data = max(manifests, key=lambda item: present[item["id"]])
    print(f"== {folder} is checked as {data['title']} ({data['repo']} at {data['revision'][:12]}): "
          f"{len(data['files'])} files, {data['bytes'] / 1e9:.2f} GB; {present[data['id']]} of them present")
    problems = 0
    for entry in data["files"]:
        local = folder / entry["path"]
        if not local.is_file():
            if entry.get("optional"):
                print(f"   not there, not needed  {entry['path']}")
                continue
            problems += 1
            print(f"   missing  {entry['path']}")
            continue
        if local.stat().st_size != entry["bytes"] or sha256_of(local) != entry["sha256"]:
            problems += 1
            print(f"   differs  {entry['path']}")
    print("   every file that is needed is there and checks out" if not problems else f"   {problems} problem(s)")
    return problems


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--endpoint", default=DEFAULT_ENDPOINT, help=f"Hugging Face endpoint to read from (default: {DEFAULT_ENDPOINT})")
    parser.add_argument("--out", default=str(OUT_DIR), help="directory the manifests are written to")
    parser.add_argument("--check", metavar="FOLDER", help="compare a local model folder with the manifests and exit")
    parser.add_argument("--variant", action="append", choices=[v[0] for v in VARIANTS], help="write only this variant (repeatable)")
    args = parser.parse_args(argv)
    if args.check:
        return 1 if check(Path(args.check)) else 0
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    for variant, repo, title in VARIANTS:
        if args.variant and variant not in args.variant:
            continue
        data = manifest(args.endpoint.rstrip("/"), variant, repo, title)
        (out / f"{variant}.json").write_text(json.dumps(data, indent=1) + "\n", encoding="utf-8")
        print(f"{variant}: {data['repo']} at {data['revision'][:12]}, {len(data['files'])} files, {data['bytes'] / 1e9:.2f} GB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
