"""Identify model-linked texture changes between world captures and a later release."""
import argparse
from collections import defaultdict
import csv
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile

from coverage_world import compare_archives, write_rows


def links(audit):
    results = defaultdict(set)
    with (audit / "first-pass.csv").open(encoding="utf8", newline="") as stream:
        for row in csv.DictReader(stream):
            if row["surface"] == "world" and row["block"]:
                results[row["block"]].add(row["texture"])
    with (audit / "models.jsonl").open(encoding="utf8") as stream:
        for line in stream:
            record = json.loads(line)
            for block in record["blocks"]:
                results[block].add(record["id"])
    return results


def index(archive):
    with ZipFile(archive) as pack:
        return {entry.filename: (entry.CRC, entry.file_size) for entry in pack.infolist()}


def texture(path):
    relative = path.removeprefix("assets/").replace("/textures/", ":", 1)
    return relative.removesuffix(".mcmeta").removesuffix(".png")


def runtime_sprites(folder):
    paths = defaultdict(set)
    providers = folder / "world-probe/providers.tsv"
    if providers.is_file():
        with providers.open(encoding="utf8", newline="") as stream:
            for row in csv.DictReader(stream, delimiter="\t"):
                if row["sprite"] != "-":
                    paths[row["sample"]].add(row["sprite"])
    return paths


def changes(root, release, references):
    plan = json.loads((root / "plan.json").read_text())
    for record in compare_archives([root], release):
        if record["result"] == "match":
            continue
        group = record["group"]
        filename = record["archive"]
        size = Path(filename).stem.rsplit("-", 1)[-1]
        namespace = filename.removeprefix("Illustrated-").removesuffix(f"-{size}.zip")
        source = root / group / "resourcepacks" / f"{namespace}.zip"
        current = release / size / filename
        prefix = dict(run=root.name, group=group, archive=filename)
        if not source.is_file() or hashlib.sha256(source.read_bytes()).hexdigest() != record["tested"]:
            yield dict(**prefix, status="original_not_retained")
            continue
        if not current.is_file():
            yield dict(**prefix, status="archive_missing")
            continue
        before = index(source)
        after = index(current)
        paths = {texture(path) for path in before.keys() | after.keys() if before.get(path) != after.get(path)}
        observed = runtime_sprites(root / group)
        overlaps = {(block, name) for block in plan[group]["blocks"]
                    for name in references[block.partition("@")[0]] & paths}
        runtime = {(sample, name) for sample, sprites in observed.items() for name in sprites & paths}
        overlaps.update(runtime)
        if not overlaps:
            yield dict(**prefix, status="no_static_link", changed=len(paths))
        for block, name in sorted(overlaps):
            status = "observed" if (block, name) in runtime else "linked"
            yield dict(**prefix, status=status, changed=len(paths), block=block, texture=name)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("audit", type=Path)
    parser.add_argument("release", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("runs", nargs="+", type=Path)
    args = parser.parse_args()
    references = links(args.audit)
    fields = ["run", "group", "archive", "status", "changed", "block", "texture"]
    rows = [row for run in args.runs for row in changes(run, args.release, references)]
    write_rows(args.output, rows, fields)
    print("Groups with changed packs", sorted({row["group"] for row in rows}))
    print("Groups with linked changes", sorted({row["group"] for row in rows if row["status"] == "linked"}))
    print("Groups with observed changes", sorted({row["group"] for row in rows if row["status"] == "observed"}))


if __name__ == "__main__":
    main()
