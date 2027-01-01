"""Render GUI recipes from source and compare the exact PNG bytes against both release densities.

python Workshop/guiart/test_packaged_gui.py --build build --report gui-hashes.csv
The build folder must contain 64x and 128x pack ZIPs. Use the same Inkscape version as the pack
build, since PNG encoding differences also count as mismatches. Requires Python 3.9+, Node and Inkscape.
"""

import argparse
import csv
import hashlib
import json
import subprocess
import tempfile
import zipfile
from collections import Counter
from contextlib import nullcontext
from itertools import groupby
from pathlib import Path

from test_guiart import DONORS, read_recipes, validate_layout


HERE = Path(__file__).resolve().parent


def render(directory, recipes):
    (directory / "recipes.json").write_text(json.dumps(recipes), encoding="utf8")
    for tool in (HERE / "export_recipes.cjs", HERE.parent / "render.cjs"):
        subprocess.run(["node", str(tool), str(directory)], check=True)


def compare_pack(directory, archive, paths, density):
    with zipfile.ZipFile(archive) as pack:
        counts = Counter(pack.namelist())
        for path in paths:
            expected = hashlib.sha256((directory / "png" / str(density) / path).read_bytes()).hexdigest()
            packaged = ""
            if not counts[path]:
                status = "missing"
            elif counts[path] > 1:
                status = "duplicate"
            else:
                packaged = hashlib.sha256(pack.read(path)).hexdigest()
                status = "ok" if expected == packaged else "mismatch"
            yield path, density, expected, packaged, status


def verify(build, recipes, batch_size, report):
    if not recipes or batch_size < 1:
        raise ValueError("Select at least one GUI recipe and a positive batch size")
    paths = sorted(recipes)
    for path in paths:
        validate_layout(path, recipes[path], None)
    if report:
        report.writerow(["path", "density", "source", "zip", "status"])
    errors = checks = 0
    for offset in range(0, len(paths), batch_size):
        batch = paths[offset:offset + batch_size]
        with tempfile.TemporaryDirectory(prefix="gui-check-") as temporary:
            directory = Path(temporary).resolve()
            render(directory, {path: recipes[path] for path in batch})
            for namespace, entries in groupby(batch, key=lambda path: path.split("/")[1]):
                members = list(entries)
                for density in (64, 128):
                    if namespace in DONORS[density]:
                        continue
                    checks += len(members)
                    filename = f"Illustrated-{namespace}-{density}x.zip"
                    archive = build / f"{density}x" / filename
                    for row in compare_pack(directory, archive, members, density):
                        if report:
                            report.writerow(row)
                        if row[-1] != "ok":
                            errors += 1
                            print(f"{filename} {row[0]} {row[-1]}")
    if errors:
        raise ValueError(f"{errors} packaged GUI entries failed the source comparison")
    print(f"Matched {len(paths)} GUI recipes across active densities, {checks} SHA-256 checks")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build", type=Path, required=True)
    parser.add_argument("--report", type=Path, help="Write SHA-256 hashes and status to a new CSV file")
    parser.add_argument("--batch-size", type=int, default=400)
    parser.add_argument("--family", choices=["guiart", "panels"])
    parser.add_argument("--namespace", help="Limit verification to one pack")
    options = parser.parse_args()
    recipes = read_recipes([options.family] if options.family else ["guiart", "panels"])
    if options.namespace:
        recipes = {path: item for path, item in recipes.items() if path.split("/")[1] == options.namespace}
    with options.report.open("x", newline="", encoding="utf8") if options.report else nullcontext() as stream:
        verify(options.build, recipes, options.batch_size, csv.writer(stream) if stream else None)


if __name__ == "__main__":
    main()
