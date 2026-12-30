"""Join runtime model layer evidence to direct archive paths and optional filled-cutout findings."""
import argparse
from collections import Counter
import csv
from pathlib import Path
from zipfile import ZipFile

from check_providers import read_table

FIELDS = ["run", "group", "mode", "block", "layer", "sprite", "status"]


def classify(row, archives, filled):
    layer, sprite = row["layer"], row["sprite"]
    if layer in {"inspect_error", "no_quads"}:
        return layer
    if sprite == "minecraft:missingno":
        return "missing_sprite"
    namespace, _, relative = sprite.partition(":")
    if namespace == "minecraft":
        return "vanilla"
    if namespace not in archives:
        return "dependency"
    path = f"assets/{namespace}/textures/{relative}.png"
    if path not in archives[namespace]:
        return "no_direct_png"
    if path in filled and layer in {"cutout", "cutout_mipped"}:
        return "check_cutout"
    return "packed"


def rows(run, filled):
    for path in sorted(run.glob("*/world-probe/layers.tsv")):
        group = path.parents[1]
        archives = {}
        for source in sorted((group / "resourcepacks").glob("*.zip")):
            with ZipFile(source) as pack:
                archives[source.stem] = set(pack.namelist())
        for row in read_table(path):
            yield dict(run=run.name, group=group.name, **row, status=classify(row, archives, filled))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("runs", nargs="+", type=Path)
    parser.add_argument("--filled", type=Path, help="Same-build report from check_opacity.py --filled")
    args = parser.parse_args()
    filled = {row["texture"] for row in read_table(args.filled)} if args.filled else set()
    counts = Counter()
    with args.output.open("x", newline="", encoding="utf8") as stream:
        table = csv.DictWriter(stream, fieldnames=FIELDS, delimiter="\t")
        table.writeheader()
        for run in args.runs:
            for row in rows(run, filled):
                counts[row["status"]] += 1
                table.writerow(row)
    print(dict(sorted(counts.items())))
    if not counts:
        raise SystemExit("No model layers found. Run the world probe with --trace-layers first.")


if __name__ == "__main__":
    main()
