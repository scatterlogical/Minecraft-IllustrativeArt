"""Verify opaque window ends and the Fusion sheet for each timber at both scales."""
import argparse
import json
from contextlib import nullcontext
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image


ROOT = Path(__file__).resolve().parents[2]
PREFIX = "assets/rechiseledcreate/textures/block/"
FUSION = {"fusion": {"type": "connecting", "connections": {"type": "false"}, "layout": "simple"}}


def inspect(pack, key, width, minimum_alpha):
    data = pack.read(key)
    with Image.open(BytesIO(data)) as image:
        if image.size != (width, width):
            raise ValueError(f"Incorrect size for {key} in {pack.filename}")
        if image.convert("RGBA").getchannel("A").getextrema()[0] < minimum_alpha:
            raise ValueError(f"Holes in {key} in {pack.filename}")
    if key.endswith("_side.png"):
        if json.loads(pack.read(key + ".mcmeta")) != FUSION:
            raise ValueError(f"Wrong covered window metadata for {key}")
    elif key + ".mcmeta" in pack.NameToInfo:
        raise ValueError(f"Unexpected window end metadata for {key}")
    return data


def verify(pack, stock, size):
    families = {}
    sides = set()
    for key in pack.namelist():
        if not key.startswith(PREFIX) or "_window_" not in key:
            continue
        wood, pattern = key.split("_window_")
        if not pattern.endswith("_end.png") and pattern != "covered_side.png":
            continue
        cells = 4 if pattern == "covered_side.png" else 1
        if stock:
            inspect(stock, key, cells * 16, 128)
        data = inspect(pack, key, cells * size, 255)
        if cells == 4:
            sides.add(wood)
        else:
            families.setdefault(wood, []).append(data)
    if len(sides) != 9 or set(families) != sides:
        raise ValueError("Expected matching covered windows and ends for all nine timbers")
    if any(len(images) != 9 or len(set(images)) != 1 for images in families.values()):
        raise ValueError("All nine ends in each timber family must reuse the same full plank face")
    if len({images[0] for images in families.values()}) != 9:
        raise ValueError("Different timbers require different planks")
    print(f"{size}x passed 81 window ends and 9 covered window sheets")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--release", type=Path, help="Master build directory containing 64x and 128x")
    parser.add_argument("--jar", type=Path, help="Check the source mod UV grid and metadata as well")
    args = parser.parse_args()
    with ZipFile(args.jar) if args.jar else nullcontext() as stock:
        for size in [64, 128]:
            folder = args.release / f"{size}x" if args.release else ROOT / "out/rechiseledcreate/dist"
            with ZipFile(folder / f"Illustrated-rechiseledcreate-{size}x.zip") as pack:
                verify(pack, stock, size)


if __name__ == "__main__":
    main()
