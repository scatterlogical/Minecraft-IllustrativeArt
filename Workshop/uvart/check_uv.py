"""Check both standalone pack sizes against measured mod UV grids, opacity and metadata.

Run python Workshop/uvart/check_uv.py /path/to/mods after the master build.
Pass --embedded /path/to/embedded for an already expanded mod audit directory. A direct UV
workshop export can be tested with --renders /path/to/export instead of the standalone ZIPs.
"""
import argparse
import hashlib
import json
from collections import defaultdict
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[2]
# Symbols and freehand effects can move inside their drawing field. Their alpha still has to be nonempty.
REDRAWN = {"herald", "sigil", "portal", "rune", "monitor"}


def read_sources(mods, embedded, wanted):
    images = {}
    archives = sorted(mods.glob("*.jar"))
    if embedded:
        archives.extend(sorted(embedded.glob("*.jar")))
    walked = set()

    def scan(jar):
        with ZipFile(jar) as source:
            files = set(source.namelist())
            for key in files.intersection(wanted):
                meta = json.loads(source.read(key + ".mcmeta")) if key + ".mcmeta" in files else None
                images[key] = source.read(key), meta
            if embedded is not None:
                return
            for entry in sorted(files):
                if not entry.endswith(".jar"):
                    continue
                if source.getinfo(entry).file_size > 256 * 1024 * 1024:
                    raise ValueError("Oversized nested archive in " + str(entry))
                data = source.read(entry)
                digest = hashlib.sha256(data).digest()
                if digest not in walked:
                    walked.add(digest)
                    scan(BytesIO(data))

    for archive in archives:
        scan(archive)
    missing = sorted(wanted.difference(images))
    if missing:
        raise ValueError(f"{len(missing)} missing source images, first gap {missing[0]}")
    return images


def alpha(data):
    with Image.open(BytesIO(data)) as img:
        return np.array(img.convert("RGBA").getchannel("A"))


def verify_grid(source, output, key, kind):
    h, w = source.shape
    factor = output.shape[1] // w
    if not factor or output.shape != (h * factor, w * factor):
        raise ValueError("Incompatible UV scale " + key)
    if not output.any():
        raise ValueError("Empty output " + key)
    # Look for unpainted native cells, ignoring faint export halos in the source image.
    grid = output.reshape(h, factor, w, factor).max(axis=(1, 3))
    dropped = np.count_nonzero((source > 15) & (grid < 10))
    if dropped and kind not in REDRAWN:
        raise ValueError(f"{dropped} native UV cells missing in {key}")
    return bool(dropped)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mods", type=Path)
    parser.add_argument("--embedded", type=Path)
    parser.add_argument("--release", type=Path, default=ROOT / "out/all")
    parser.add_argument("--renders", type=Path)
    args = parser.parse_args()
    packs = {}
    for file in sorted(ROOT.glob("Packs/*/uvart.json")):
        ns = file.parent.name
        packs[ns] = {f"assets/{ns}/textures/{k}.png": v for k, v in json.loads(file.read_text()).items()}
    if not packs:
        raise ValueError("No UV recipes found")
    sources = read_sources(args.mods, args.embedded, {k for pack in packs.values() for k in pack})
    if args.renders:
        catalog = json.loads((args.renders / "catalog.json").read_text())
        metadata = {f"assets/{r['ns']}/textures/{r['key']}.png": r.get("mcmeta") for r in catalog}
    for size in [64, 128]:
        count = moved = 0
        identical = defaultdict(list)
        for ns, rows in packs.items():
            archive = None
            if not args.renders:
                archive = ZipFile(args.release / f"{size}x/Illustrated-{ns}-{size}x.zip")
            try:
                for key, (kind, width, height, *_) in rows.items():
                    original, expected = sources[key]
                    grid = alpha(original)
                    if grid.shape != (height, width):
                        raise ValueError("Source grid changed " + key)
                    if archive:
                        data = archive.read(key)
                        info = key + ".mcmeta"
                        meta = json.loads(archive.read(info)) if info in archive.NameToInfo else None
                    else:
                        data = (args.renders / "png" / str(size) / key).read_bytes()
                        meta = metadata[key]
                    if meta != expected:
                        raise ValueError("Metadata mismatch " + key)
                    moved += verify_grid(grid, alpha(data), key, kind)
                    with Image.open(BytesIO(data)) as image:
                        digest = hashlib.sha256(image.convert("RGBA").tobytes()).digest()
                        identical[ns, image.size, digest].append(key)
                    count += 1
            finally:
                if archive:
                    archive.close()
        duplicates = sum(len(group) - 1 for group in identical.values())
        print(f"{size}x checked {count} sheets, {moved} freehand mask changes, {duplicates} reused pixel sets")


if __name__ == "__main__":
    main()
