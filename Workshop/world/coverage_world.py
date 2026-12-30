"""Join first-pass world targets to the observed Minecraft block and tank records from one or more runs."""
import argparse
import csv
import hashlib
import json
from pathlib import Path

FIELDS = ["run", "group", "image", "slot", "requested", "observed", "block_entity", "fluid", "state", "result"]


def read_run(directory):
    groups = json.loads((directory / "plan.json").read_text())
    for group, job in groups.items():
        output = directory / group / "world-probe"
        index = output / "index.tsv"
        seen = set()
        if index.exists():
            with index.open(encoding="utf8", newline="") as stream:
                for row in csv.DictReader(stream, delimiter="\t"):
                    block, _, fluid = row["requested"].partition("@")
                    result = "match"
                    if not (output / row["image"]).is_file():
                        result = "missing_capture"
                    elif row["observed"] != block:
                        result = "block_mismatch"
                    elif fluid and fluid != row["fluid"]:
                        result = "fluid_mismatch"
                    seen.add(row["requested"])
                    yield dict(run=directory.name, group=group, result=result, **row)
        for request in job["blocks"]:
            if request not in seen:
                yield dict(run=directory.name, group=group, requested=request, result="no_capture")


def write_rows(path, rows, fields):
    with path.open("x", newline="", encoding="utf8") as stream:
        table = csv.DictWriter(stream, fieldnames=fields, delimiter="\t")
        table.writeheader()
        table.writerows(rows)


def compare_archives(runs, release):
    hashes = {}
    for directory in runs:
        for record in sorted(directory.glob("*/archives.json")):
            for name, tested in json.loads(record.read_text()).items():
                size = Path(name).stem.rsplit("-", 1)[-1]
                archive = release / size / name
                if archive not in hashes:
                    hashes[archive] = ""
                    if archive.is_file():
                        digest = hashlib.sha256()
                        with archive.open("rb") as stream:
                            for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                                digest.update(chunk)
                        hashes[archive] = digest.hexdigest()
                current = hashes[archive]
                result = "match" if current == tested else "changed" if current else "missing"
                yield dict(run=directory.name, group=record.parent.name, archive=name,
                           tested=tested, current=current, result=result)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("runs", nargs="+", type=Path)
    parser.add_argument("--audit", type=Path, help="Optional first-pass.csv from Workshop/audit")
    parser.add_argument("--release", type=Path, help="Compare captured archive hashes against this pack tree")
    args = parser.parse_args()
    rows = [row for directory in args.runs for row in read_run(directory)]
    matches = {row["requested"]: row for row in rows if row["result"] == "match"}
    blocks = {row["observed"] for row in matches.values()}
    entities = {row["observed"] for row in matches.values() if row["block_entity"] != "-"}
    fluids = {row["fluid"] for row in matches.values() if row["fluid"] != "minecraft:empty"}
    namespaces = {block.split(":")[0] for block in blocks}
    failed = {row["requested"] for row in rows} - matches.keys()
    print(len(blocks), "unique observed blocks in", len(namespaces), "namespaces")
    print(len(entities), "blocks with block entities and", len(fluids), "fluids")
    print(len(failed), "requests with no matching capture across these runs")
    args.output.mkdir(parents=True, exist_ok=False)
    write_rows(args.output / "observations.tsv", rows, FIELDS)
    if args.release:
        archives = list(compare_archives(args.runs, args.release))
        fields = ["run", "group", "archive", "tested", "current", "result"]
        write_rows(args.output / "archives.tsv", archives, fields)
        changed = {row["group"] for row in archives if row["result"] != "match"}
        print(len(archives), "archive records checked. Changed or missing in", sorted(changed))
    if args.audit:
        with args.audit.open(encoding="utf8", newline="") as stream:
            targets = [row for row in csv.DictReader(stream) if row["surface"] == "world"]
        index = {row["requested"].partition("@")[0]: row for row in rows}
        index.update({row["observed"]: row for row in matches.values()})
        results = []
        for target in targets:
            block = target["block"]
            row = index.get(block, dict(result="no_capture" if block else "no_block_target"))
            results.append(dict(block=block, texture=target["texture"], **row))
        write_rows(args.output / "audit.tsv", results, ["block", "texture", *FIELDS])
        direct = {row["block"] for row in targets if row["block"]}
        print(len(direct & blocks), "of", len(direct), "explicit world block targets observed")
        print(len(targets), "world targets total, including those without a block")
    print("These counts measure registry matches. Review the scene images separately.")


if __name__ == "__main__":
    main()
