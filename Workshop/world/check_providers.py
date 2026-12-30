"""Check runtime sprite, texture cache and optional menu inventory providers against selected packs."""
import argparse
from collections import Counter
import csv
import json
from pathlib import Path

FIELDS = ["run", "group", "sample", "source", "sprite", "provider", "stitched", "status"]
ISSUES = {"inspect_error", "missing_sprite", "no_evidence", "fallback", "not_stitched", "missing", "decode_error"}


def read_table(filename):
    with filename.open(encoding="utf8", newline="") as stream:
        yield from csv.DictReader(stream, delimiter="\t")


def classify(row, targets):
    source, sprite, provider = row["source"], row["sprite"], row["provider"]
    if source in {"inspect_error", "no_quads", "no_evidence"}:
        return source
    if sprite == "minecraft:missingno":
        return "missing_sprite"
    if provider in {"missing", "decode_error"}:
        return provider
    namespace = sprite.partition(":")[0]
    if row["stitched"] == "false" and source != "inventory":
        return "not_stitched"
    if namespace == "minecraft":
        return "vanilla"
    if namespace not in targets:
        return "dependency" if targets else "baseline"
    if provider != f"file/{namespace}.zip":
        return "fallback"
    return "selected"


def world(run):
    for group, plan in json.loads((run / "plan.json").read_text()).items():
        folder = run / group
        observed = set()
        path = folder / "world-probe/providers.tsv"
        if path.is_file():
            targets = set((folder / "required.txt").read_text().splitlines())
            for row in read_table(path):
                observed.add(row["sample"])
                yield dict(run=run.name, group=group, **row, status=classify(row, targets))
        for sample in sorted(set(plan["blocks"]) - observed):
            yield dict(run=run.name, group=group, sample=sample, source="no_evidence", status="no_evidence")


def inventory(filename):
    for entry in read_table(filename):
        sprite = entry["id"].replace(":textures/", ":", 1).removesuffix(".png")
        row = dict(sample="-", source="inventory", sprite=sprite, provider=entry["provider"], stitched=entry["atlas"])
        status = classify(row, {sprite.partition(":")[0]})
        yield dict(run=filename.parents[2].name, group=filename.parents[1].name, **row, status=status)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("inputs", nargs="+", type=Path, help="In-world output directories or menu probe resources.tsv")
    args = parser.parse_args()
    counts = Counter()
    with args.output.open("x", newline="", encoding="utf8") as stream:
        table = csv.DictWriter(stream, fieldnames=FIELDS, delimiter="\t")
        table.writeheader()
        for item in args.inputs:
            for row in world(item) if item.is_dir() else inventory(item.resolve()):
                counts[row["status"]] += 1
                table.writerow(row)
    print(dict(sorted(counts.items())))
    if not counts or ISSUES.intersection(counts):
        raise SystemExit("Inspect missing evidence or provider issues in " + str(args.output))


if __name__ == "__main__":
    main()
