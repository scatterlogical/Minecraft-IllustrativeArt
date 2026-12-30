"""Prioritize world samples by stock versus packed alpha coverage in the locally installed JARs."""
import argparse
import csv
import io
import json
from pathlib import Path
from zipfile import ZipFile

import numpy as np
from PIL import Image


def alpha(archive, name, size=None):
    with Image.open(io.BytesIO(archive.read(name))) as image:
        channel = image.convert("RGBA").getchannel("A")
        if size:
            channel = channel.resize(size, Image.Resampling.BOX)
        return np.asarray(channel) > 32


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("audit", type=Path)
    parser.add_argument("mods", type=Path)
    parser.add_argument("release", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--size", type=int, choices=[64, 128], default=64)
    parser.add_argument("--plan", type=Path, default=Path(__file__).with_name("scenes.json"))
    args = parser.parse_args()
    with args.audit.open(encoding="utf8", newline="") as stream:
        rows = [row for row in csv.DictReader(stream) if row["surface"] == "world" and row["block"]]
    requests = {}
    for row in rows:
        namespace, texture = row["texture"].split(":", 1)
        name = f"assets/{namespace}/textures/{texture}.png"
        requests.setdefault(name, []).append(row)
    plan = json.loads(args.plan.read_text())
    results = []
    for filename in sorted({mod for group in plan.values() for mod in group["mods"]}):
        with ZipFile(args.mods / filename) as jar:
            for path in sorted(requests.keys() & set(jar.namelist())):
                namespace = path.split("/")[1]
                pack = args.release / f"{args.size}x/Illustrated-{namespace}-{args.size}x.zip"
                if not pack.is_file():
                    continue
                with ZipFile(pack) as archive:
                    if path not in archive.namelist():
                        continue
                    original = alpha(jar, path)
                    packed = alpha(archive, path, original.shape[::-1])
                loss = np.count_nonzero(original & ~packed) / max(1, np.count_nonzero(original))
                fill = np.count_nonzero(~original & packed) / original.size
                for row in requests[path]:
                    results.append((round(loss, 5), round(fill, 5), row["block"], row["texture"], filename))
    with args.output.open("x", newline="", encoding="utf8") as stream:
        table = csv.writer(stream, delimiter="\t")
        table.writerow(["lost_fraction_of_occupied", "new_fraction_of_area", "block", "texture", "jar"])
        table.writerows(sorted(results, reverse=True))
    print(len(results), "direct texture pairs compared for", len(rows), "world block targets")


if __name__ == "__main__":
    main()
