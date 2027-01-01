"""Check native layout units and, optionally, both PNG scales and an installed mod collection.

Example with unpacked pack outputs and a directory that includes extracted nested JARs:

python Workshop/guiart/test_guiart.py --source mods embedded --png build/png

The PNG directory must contain 128/assets and 64/assets. Pass --family guiart or
--family panels to inspect only that set. Requires Python 3.9+, no dependencies.
"""

import argparse
import json
import struct
import sys
import zipfile
from pathlib import Path


sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from inventory import atm_names

DONORS = {size: atm_names(size) for size in (64, 128)}


def png_size(stream):
    header = stream.read(24)
    if not header.startswith(b"\x89PNG\r\n\x1a\n") or header[12:16] != b"IHDR":
        raise ValueError("Invalid PNG header")
    return struct.unpack(">II", header[16:])


def read_recipes(families):
    packs = Path(__file__).resolve().parents[2] / "Packs"
    recipes = {}
    for family in families:
        for filename in sorted(packs.glob("*/" + family + ".json")):
            namespace = filename.parent.name
            for key, item in json.loads(filename.read_text(encoding="utf8")).items():
                path = f"assets/{namespace}/textures/{key}.png"
                if path in recipes:
                    raise ValueError(f"{path} appears in more than one recipe file")
                recipes[path] = item
    if not recipes:
        raise ValueError("No interface recipes found")
    return recipes


def validate_layout(path, item, png):
    w, h, scale = item["w"], item["h"], item["scale"]
    if min(w, h) <= 0 or scale not in (1, 2, 4, 8) or not item["parts"]:
        raise ValueError(f"{path} has no artwork or invalid canvas units")
    for tag, x, y, width, height in item["parts"]:
        if not tag or min(x, y) < 0 or min(width, height) <= 0 or x + width > w or y + height > h:
            raise ValueError(f"{path} has an invalid region {tag} at {x}, {y}, {width}, {height}")
        if tag == "slots" and (width % 18 or height % 18):
            raise ValueError(f"{path} has a partial slot")
    meta = item.get("mcmeta", {})
    fixed = "nine_slice" in meta
    for density in (128, 64):
        divisor = 1 if density == 128 or fixed else 2
        if w * scale % divisor or h * scale % divisor:
            raise ValueError(f"{path} does not scale to {density}")
        dimensions = w * scale // divisor, h * scale // divisor
        if "animation" in meta:
            frame = meta["animation"]
            for length, axis in zip(dimensions, ("width", "height")):
                if frame[axis] <= 0 or frame[axis] % divisor or length % (frame[axis] // divisor):
                    raise ValueError(f"{path} has a partial animation cell")
        if png and path.split('/')[1] not in DONORS[density]:
            with (png / str(density) / path).open("rb") as stream:
                if dimensions != png_size(stream):
                    raise ValueError(f"{path} does not match expected dimensions {dimensions} at {density}")


def matches_source(archive, path, item):
    with archive.open(path) as stream:
        w, h = png_size(stream)
    if (w, h) != (item["w"], item["h"]):
        return False
    try:
        meta = json.loads(archive.read(path + ".mcmeta"))
    except KeyError:
        meta = {}
    if "animation" in meta:
        animation = meta["animation"]
        default = min(w, h) if not {"width", "height"}.intersection(animation) else None
        # Relics specifies its entire vertical strip by frame indices, without explicit cell geometry.
        if default and path.startswith("assets/relics/textures/gui/tooltip/frame/"):
            count = max(frame["index"] for frame in animation["frames"]) + 1
            if h % count:
                return False
            animation.update(width=w, height=h // count)
        animation["width"] = animation.get("width", default or w) * item["scale"]
        animation["height"] = animation.get("height", default or h) * item["scale"]
    return meta == item.get("mcmeta", {})


def validate_sources(recipes, directories):
    pending = set(recipes)
    for directory in directories:
        for jar in directory.rglob("*.jar"):
            with zipfile.ZipFile(jar) as archive:
                for path in pending.intersection(archive.namelist()):
                    if matches_source(archive, path, recipes[path]):
                        pending.remove(path)
            if not pending:
                return
    if pending:
        raise ValueError("No matching JAR dimensions and metadata for\n" + "\n".join(sorted(pending)))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--family", choices=["guiart", "panels"])
    parser.add_argument("--source", type=Path, nargs="+")
    parser.add_argument("--png", type=Path)
    options = parser.parse_args()
    recipes = read_recipes([options.family] if options.family else ["guiart", "panels"])
    for path, item in recipes.items():
        validate_layout(path, item, options.png)
    print(f"Validated {len(recipes)} interface layouts" + (" and both PNG sizes" if options.png else ""))
    if options.source:
        validate_sources(recipes, options.source)
        print("All canvas dimensions and metadata matched installed JARs")


if __name__ == "__main__":
    main()
