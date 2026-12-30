"""List stock block textures that were nearly opaque but have broad cutouts in a replacement."""
import argparse
from collections import Counter
from contextlib import ExitStack
import csv
import io
from pathlib import Path
from zipfile import ZipFile

from PIL import Image


def coverage(archive, name):
    with Image.open(io.BytesIO(archive.read(name))) as image:
        if "A" not in image.getbands() and "transparency" not in image.info:
            return 1.0
        histogram = image.convert("RGBA").getchannel("A").histogram()
        return sum(histogram[129:]) / (image.width * image.height)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mods", type=Path)
    parser.add_argument("release", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--size", type=int, choices=[64, 128], default=64)
    args = parser.parse_args()
    sources = {}
    for jar in sorted(args.mods.glob("*.jar")):
        with ZipFile(jar) as archive:
            for path in archive.namelist():
                if path.startswith("assets/") and "/textures/block/" in path and path.endswith(".png"):
                    sources.setdefault(path, []).append(jar)
    counts = Counter()
    with args.output.open("x", newline="", encoding="utf8") as stream:
        writer = csv.writer(stream, delimiter="\t")
        writer.writerow(["pack", "texture", "stock", "packed", "jar"])
        for pack in sorted((args.release / f"{args.size}x").glob(f"Illustrated-*-{args.size}x.zip")):
            with ZipFile(pack) as archive, ExitStack() as opened:
                jars = {}
                for path in archive.namelist():
                    if path not in sources:
                        continue
                    packed = coverage(archive, path)
                    if packed >= 0.8:
                        continue
                    for jar in sources[path]:
                        if jar not in jars:
                            jars[jar] = opened.enter_context(ZipFile(jar))
                        stock = coverage(jars[jar], path)
                        if stock > 0.95:
                            writer.writerow([pack.name, path, round(stock, 4), round(packed, 4), jar.name])
                            counts[pack.name] += 1
    print(sum(counts.values()), "candidate cutouts across", len(counts), "packs")


if __name__ == "__main__":
    main()
