"""Audit Minecraft screenshots and resource providers. Requires Pillow and numpy."""
import argparse
import csv
import json
from collections import Counter
from pathlib import Path
from zipfile import ZipFile

import numpy as np
from PIL import Image


def table(path):
    with path.open(encoding="utf8") as stream:
        yield from csv.DictReader(stream, delimiter="\t")


def review(folder):
    probe = folder / "probe"
    counts = Counter()
    flags = []
    page = None
    for row in table(probe / "index.tsv"):
        kind, result = row["kind"], row["result"]
        counts[kind] += 1
        counts[kind + "_" + result] += 1
        if result not in ("quads", "custom", "dynamic_or_empty"):
            flags.append((kind, row["id"], result, row["page"], row["x"], row["y"]))
        if kind != "item":
            continue
        if page != row["page"]:
            page = row["page"]
            with Image.open(probe / page) as image:
                pixels = np.asarray(image.convert("RGB"))
        x, y = int(row["x"]), int(row["y"])
        cell = pixels[y:y + 64, x:x + 64]
        if cell.shape != (64, 64, 3):
            raise ValueError(f"Invalid capture dimensions at {page} {x} {y}")
        red, green, blue = cell.transpose(2, 0, 1)
        purple = (red > 85) & (green < 15) & (blue > 85) & (abs(red.astype(int) - blue) < 8)
        black = (cell < 15).all(axis=2)
        risk = None
        if not (cell != [54, 65, 77]).any():
            risk = "blank"
        elif purple.sum() > 20 and black.sum() > 20:
            risk = "checker_candidate"
        if risk:
            counts[risk] += 1
            flags.append((kind, row["id"], risk, page, x, y))
    if (probe / "resources.tsv").exists():
        expected = set()
        for pack in (folder / "resourcepacks").glob("*.zip"):
            with ZipFile(pack) as archive:
                for name in archive.namelist():
                    if name.startswith("assets/") and name.endswith(".png"):
                        expected.add(name[7:].replace("/", ":", 1))
        for row in table(probe / "resources.tsv"):
            key = row["id"]
            expected.remove(key)
            counts["resources"] += 1
            if row["atlas"] == "true":
                counts["block_atlas"] += 1
            if row["provider"] != "file/" + key.split(":")[0] + ".zip" or int(row["width"]) <= 0:
                flags.append(("resource", key, row["provider"], "-", "-", "-"))
                counts["provider_error"] += 1
        if expected:
            raise ValueError(f"Unverified resources: {len(expected)}")
    with (probe / "review.tsv").open("w", newline="", encoding="utf8") as stream:
        writer = csv.writer(stream, delimiter="\t")
        writer.writerow(["kind", "id", "reason", "page", "x", "y"])
        writer.writerows(flags)
    (probe / "summary.json").write_text(json.dumps(counts, indent=2) + "\n", encoding="utf8")
    return counts


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("folders", type=Path, nargs="+")
    for directory in parser.parse_args().folders:
        print(directory, dict(review(directory)), flush=True)
