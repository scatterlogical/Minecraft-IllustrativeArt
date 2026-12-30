"""Check both direct UV pack sizes against source sheet alpha, metadata and grid dimensions.

Run python Workshop/skins/check_skins.py /path/to/mods after building all packs.
Pass --renders /path/to/export to test the SVG workshop output directly instead.
"""
import argparse
import json
from pathlib import Path
import sys
from zipfile import ZipFile

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "Workshop" / "uvart"))
from check_uv import alpha, read_sources, verify_grid


def check(name, record, old, new):
    kind, width, height = record[:3]
    raw, expected = old
    output, meta = new
    if meta != expected:
        raise ValueError("Metadata changed in " + name)
    source = alpha(raw)
    if source.shape != (height, width):
        raise ValueError("UV sheet changed in " + name)
    current = alpha(output)
    verify_grid(source, current, name, kind)
    if kind == "herald":
        # These are redrawn emblems contained within the original front and back printing fields.
        x, y, right, bottom = record[3]
        scale = current.shape[1] // width
        mask = current.copy()
        mask[y * scale:bottom * scale, x * scale:right * scale] = 0
        if mask.any():
            raise ValueError("Emblem left its printing field in " + name)
        return
    factor = current.shape[1] // width
    cells = current.reshape(height, factor, width, factor).transpose(0, 2, 1, 3)
    if np.max(np.abs(cells.astype(int) - source[..., None, None])) > 2:
        raise ValueError("Opacity mismatch in " + name)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mods", type=Path)
    parser.add_argument("--embedded", type=Path)
    parser.add_argument("--release", type=Path, default=ROOT / "out/all")
    parser.add_argument("--renders", type=Path)
    args = parser.parse_args()
    packs = {}
    for file in sorted(ROOT.glob("Packs/*/skins.json")):
        ns = file.parent.name
        packs[ns] = {f"assets/{ns}/textures/{k}.png": v for k, v in json.loads(file.read_text()).items()}
    sources = read_sources(args.mods, args.embedded, {k for pack in packs.values() for k in pack})
    if not sources:
        raise ValueError("No source images")
    if args.renders:
        rows = json.loads((args.renders / "catalog.json").read_text())
        metadata = {f"assets/{r['ns']}/textures/{r['key']}.png": r.get("mcmeta") for r in rows}
    for size in (64, 128):
        for ns, recipes in packs.items():
            if args.renders:
                for key, record in recipes.items():
                    data = (args.renders / "png" / str(size) / key).read_bytes()
                    check(key, record, sources[key], (data, metadata[key]))
                continue
            with ZipFile(args.release / f"{size}x/Illustrated-{ns}-{size}x.zip") as pack:
                for key, record in recipes.items():
                    meta = json.loads(pack.read(key + ".mcmeta")) if key + ".mcmeta" in pack.NameToInfo else None
                    check(key, record, sources[key], (pack.read(key), meta))
        print(f"{size}x checked {len(sources)} sheets across {len(packs)} namespaces")


if __name__ == "__main__":
    main()
