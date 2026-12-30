"""Flag loss of solid or clear areas when comparing replacement block textures against original mod JARs."""
import argparse
from collections import Counter
from contextlib import ExitStack
import csv
from fnmatch import fnmatchcase
import io
from pathlib import Path
from zipfile import ZipFile

from PIL import Image


def coverage(archive, name, threshold):
    with Image.open(io.BytesIO(archive.read(name))) as image:
        if "A" not in image.getbands() and "transparency" not in image.info:
            return 1.0
        histogram = image.convert("RGBA").getchannel("A").histogram()
        return sum(histogram[threshold:]) / (image.width * image.height)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mods", type=Path)
    parser.add_argument("release", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--size", type=int, choices=[64, 128], default=64)
    parser.add_argument("--filter", default="*", help="Only compare texture paths matching this shell wildcard")
    parser.add_argument("--filled", action="store_true", help="Detect sealed cutouts using the 0.1 alpha threshold")
    args = parser.parse_args()
    threshold = 26 if args.filled else 129
    sources = {}
    for jar in sorted(args.mods.glob("*.jar")):
        with ZipFile(jar) as archive:
            for path in archive.namelist():
                if fnmatchcase(path, args.filter) and fnmatchcase(path, "assets/*/textures/block/*.png"):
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
                    packed = coverage(archive, path, threshold)
                    suspect = packed >= 0.98 if args.filled else packed < 0.8
                    if not suspect:
                        continue
                    for jar in sources[path]:
                        if jar not in jars:
                            jars[jar] = opened.enter_context(ZipFile(jar))
                        stock = coverage(jars[jar], path, threshold)
                        changed = stock < 0.75 if args.filled else stock > 0.95
                        if changed:
                            writer.writerow([pack.name, path, round(stock, 4), round(packed, 4), jar.name])
                            counts[pack.name] += 1
    print(sum(counts.values()), "candidate cutouts across", len(counts), "packs")


if __name__ == "__main__":
    main()
