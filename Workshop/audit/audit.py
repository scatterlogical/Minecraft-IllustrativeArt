"""Run the optional mod compatibility check on an existing release."""
import argparse
import json
import os
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from art import inventory
from inputs import expand
from manifest import aggregate
from models import inspect_models
from regions import check_regions
from schedule import schedule
from tiles import check_tiles

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def scan(files, temp, output, asm, ecj):
    compiler = ["java", "-jar", str(ecj), "-21"] if ecj else ["javac", "--release", "21"]
    subprocess.run([*compiler, "-proc:none", "-cp", str(asm), "-d", str(temp), str(HERE / "Scan.java")],
                   check=True)
    listing = temp / "jars.txt"
    listing.write_text("".join(str(p.resolve()) + "\n" for p in files), encoding="utf8")
    with (output / "scan.tsv").open("wb") as stream:
        subprocess.run(["java", "-Xmx768m", "-Dstdout.encoding=UTF-8", "-cp", str(temp) + os.pathsep + str(asm),
                        "Scan", str(listing)], stdout=stream, check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mods", type=Path, required=True)
    parser.add_argument("--client", type=Path, required=True, help="Vanilla 1.21.1 client jar with assets")
    parser.add_argument("--asm", type=Path, required=True, help="ASM core jar (tested with 9.10.1)")
    parser.add_argument("--ecj", type=Path, help="Eclipse compiler jar instead of javac")
    parser.add_argument("--release", type=Path, default=ROOT / "out/all")
    parser.add_argument("--output", type=Path)
    parser.add_argument("--strict", action="store_true", help="Fail on dropped behaviour metadata too")
    args = parser.parse_args()
    with ZipFile(args.client) as vanilla:
        if "assets/minecraft/models/block/block.json" not in vanilla.NameToInfo:
            raise ValueError("Client JAR must include vanilla model assets")
    output = args.output or args.release / "audit"
    output.mkdir(parents=True, exist_ok=True)
    (output / "summary.json").unlink(missing_ok=True)
    with TemporaryDirectory() as folder:
        temp = Path(folder)
        files = expand(args.mods, temp, output)
        print("Scanning", len(files), "archives", flush=True)
        scan(files, temp, output, args.asm, args.ecj)
        print("Checking original and replacement textures", flush=True)
        inventory(files, args.release, output)
        with (output / "images.jsonl").open(encoding="utf8") as stream:
            targets = {json.loads(line)["id"] for line in stream}
        print("Resolving models and comparing face regions", flush=True)
        check_tiles(files, targets, output)
        inspect_models(files, args.client, args.release, output, targets)
        check_regions(files, args.release, output)
        summary = aggregate(output)
        schedule(output)
    print(summary["textures"], "textures,", summary["cases"], "review groups.", output)
    dropped = sum(n for flag, n in summary["flags"].items() if flag.startswith("dropped-"))
    print("Dropped behaviour metadata sections:", dropped, "Unbound class candidates:", summary["unbound"])
    if summary["errors"] or summary["scan"].get("error") or (args.strict and dropped):
        raise SystemExit("Compatibility failures. Inspect audit reports.")


if __name__ == "__main__":
    main()
