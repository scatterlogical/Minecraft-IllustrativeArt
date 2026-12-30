"""Place samples in a disposable integrated Minecraft 1.21.1 world and retain rendered evidence."""
import argparse
import csv
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from zipfile import ZipFile

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "probe"))
from run import libraries


def build(home, out, jars, compiler):
    classes = out / "classes"
    (classes / "META-INF").mkdir(parents=True)
    shutil.copy(HERE / "neoforge.mods.toml", classes / "META-INF")
    extra = list((home / "lib/net/neoforged/neoforge/21.1.265").glob("*.jar"))
    extra += list((home / "lib/net/minecraft/client").glob("1.21.1-*/*-srg.jar"))
    command = ["java", "-jar", compiler, "-21"] if compiler else ["javac", "--release", "21"]
    subprocess.run(command + ["-proc:none", "-cp", os.pathsep.join(map(str, jars + extra)),
                              "-d", classes, HERE / "WorldProbe.java"], check=True)
    with ZipFile(out / "world-probe.jar", "w") as archive:
        for file in classes.rglob("*"):
            if file.is_file():
                archive.write(file, file.relative_to(classes))


def copy(source, destination):
    if not source.is_file():
        raise FileNotFoundError(source)
    try:
        os.link(source, destination)
    except OSError:
        shutil.copy(source, destination)


def launch(args, client, folder, job):
    jars, options, neo, index = client
    for directory in ("config", "mods", "resourcepacks"):
        (folder / directory).mkdir(parents=True)
    copy(args.output / "world-probe.jar", folder / "mods/world-probe.jar")
    for name in job["mods"]:
        if Path(name).name != name or not name.endswith(".jar"):
            raise ValueError(name)
        copy(args.mods / name, folder / "mods" / name)
    ids = job["blocks"]
    location = r"[a-z0-9_.-]+:[a-z0-9_./-]+"
    if not ids or any(not re.fullmatch(f"{location}(@{location})?", block) for block in ids):
        raise ValueError("Expected namespaced block IDs")
    pages = [" ".join(ids[i:i + 4]) for i in range(0, len(ids), 4)]
    (folder / "pages.txt").write_text("\n".join(pages))
    packs = ["vanilla", "mod_resources"]
    fingerprints = {}
    targets = [] if args.baseline else job["targets"]
    for name in targets:
        if not re.fullmatch("[a-z0-9_.-]+", name):
            raise ValueError(name)
        archive = f"{args.size}x/Illustrated-{name}-{args.size}x.zip"
        source = args.release / archive
        if args.overlay and (args.overlay / archive).is_file():
            source = args.overlay / archive
        copy(source, folder / f"resourcepacks/{name}.zip")
        with source.open("rb") as stream:
            digest = hashlib.sha256()
            for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                digest.update(chunk)
            fingerprints[source.name] = digest.hexdigest()
        packs.append(f"file/{name}.zip")
    (folder / "archives.json").write_text(json.dumps(fingerprints, indent=2))
    (folder / "required.txt").write_text("\n".join(targets))
    (folder / "options.txt").write_text(
        "version:3955\nguiScale:1\nrenderDistance:2\nsimulationDistance:5\nmipmapLevels:0\n"
        "pauseOnLostFocus:false\nmaxFps:40\nclouds:false\nonboardAccessibility:false\nenableVsync:false\n"
        "resourcePacks:" + json.dumps(packs) + "\n")
    (folder / "config/fml.toml").write_text("earlyWindowControl=false\nversionCheck=false\ndisableConfigWatcher=true\n")
    command = [
        "java", "-Dillustrated.world=true", f"-Dillustrated.samples={args.samples}", "-XX:ActiveProcessorCount=4",
        f"-Xmx{args.heap}m", "-XX:+UseG1GC", "-Djava.awt.headless=true", *options,
        "-cp", os.pathsep.join(map(str, jars)), neo["mainClass"], *neo["arguments"]["game"],
        "--version", "1.21.1", "--gameDir", str(folder), "--assetsDir", str(args.home / "assets"),
        "--assetIndex", index, "--accessToken", "0", "--username", "TextureTest", "--width", "1024", "--height", "512"
    ]
    with (folder / "client.log").open("wb") as log:
        subprocess.run(command, cwd=folder, check=True, timeout=args.timeout, stdout=log, stderr=subprocess.STDOUT)


def verify(folder, job, samples):
    evidence = folder / "world-probe"
    if not (evidence / "complete.txt").is_file():
        raise ValueError("Client did not finish")
    with (evidence / "index.tsv").open() as table:
        rows = list(csv.DictReader(table, delimiter="\t"))
    expected = [block for start in range(0, len(job["blocks"]), 4)
                for _ in range(samples) for block in job["blocks"][start:start + 4]]
    if [row["requested"] for row in rows] != expected:
        raise ValueError("Capture index incomplete")
    flags = []
    for row in rows:
        block, _, fluid = row["requested"].partition("@")
        if block != row["observed"] or (fluid and fluid != row["fluid"]):
            flags.append(row["requested"])
    for name in sorted({row["image"] for row in rows}):
        with Image.open(evidence / name) as image:
            red, green, blue = np.array(image.convert("RGB")).transpose(2, 0, 1)
            if ((red > 150) & (blue > 150) & (green < 20)).sum() > 24:
                flags.append("check magenta " + name)
    return flags


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("home", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--release", type=Path, default=HERE.parents[1] / "out/all")
    parser.add_argument("--overlay", type=Path, help="Prefer matching archives from this partial release directory")
    parser.add_argument("--plan", type=Path, default=HERE / "scenes.json")
    parser.add_argument("--size", type=int, choices=[64, 128], default=64)
    parser.add_argument("--timeout", type=int, default=150)
    parser.add_argument("--samples", type=int, choices=range(1, 11), default=1)
    parser.add_argument("--heap", type=int, default=3100)
    parser.add_argument("--mods", type=Path)
    parser.add_argument("--ecj", type=Path)
    parser.add_argument("--baseline", action="store_true")
    parser.add_argument("--include-optional", action="store_true", help="Probe conditional and development IDs too")
    parser.add_argument("--only", nargs="+")
    args = parser.parse_args()
    args.home = args.home.resolve()
    args.mods = args.mods or args.home / "pool"
    args.output = args.output.resolve()
    jobs = json.loads(args.plan.read_text())
    if args.only:
        jobs = {key: jobs[key] for key in args.only}
    if args.include_optional:
        for job in jobs.values():
            job["blocks"].extend(job.get("optional", []))
    client = libraries(args.home)
    args.output.mkdir(parents=True, exist_ok=False)
    build(args.home, args.output, client[0], args.ecj)
    (args.output / "plan.json").write_text(json.dumps(jobs, indent=2))
    failures = []
    for key, job in jobs.items():
        if not re.fullmatch("[a-z0-9_-]+", key):
            raise ValueError(key)
        folder = args.output / key
        try:
            print("Starting", key, flush=True)
            launch(args, client, folder, job)
            flags = verify(folder, job, args.samples)
            print(key, len(job["blocks"]), flags, flush=True)
            if flags:
                failures.append(key)
        except (OSError, subprocess.SubprocessError, ValueError, KeyError) as error:
            detail = error.__class__.__name__ if isinstance(error, subprocess.SubprocessError) else str(error)
            print(key, detail, flush=True)
            failures.append(key)
    if failures:
        raise SystemExit("Inspect flagged or incomplete batches: " + ", ".join(failures))


if __name__ == "__main__":
    main()
