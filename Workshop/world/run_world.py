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
                              "-d", classes, HERE / "WorldProbe.java", HERE / "Exercises.java",
                              HERE / "InventoryView.java"], check=True)
    with ZipFile(out / "world-probe.jar", "w") as archive:
        for file in classes.rglob("*"):
            if file.is_file():
                archive.write(file, file.relative_to(classes))


def copy(source, destination):
    if not source.is_file():
        raise FileNotFoundError(source)
    try:
        os.link(source.resolve(), destination)
    except OSError:
        shutil.copy(source, destination)


def add_exercises(jobs):
    """Expand equipment names into separate registry IDs for every slot before writing the test plan."""
    for key, rows in json.loads((HERE / "exercises.json").read_text()).items():
        if key not in jobs:
            continue
        for row in rows:
            for index, sample in enumerate(row):
                if not sample.startswith(("front=", "back=")):
                    continue
                action, value = sample.split("=", 1)
                namespace = value.split(":", 1)[0]
                items = [item if ":" in item or item == "-" else namespace + ":" + item for item in value.split(",")]
                row[index] = action + "=" + ",".join(items)
        jobs[key]["exercises"] = rows


def pages(job):
    location = r"[a-z0-9_.-]+:[a-z0-9_./-]+"
    ids = job["blocks"]
    if any(not re.fullmatch(f"{location}(@{location})?", block) for block in ids):
        raise ValueError("Expected namespaced block IDs")
    result = [ids[i:i + 4] for i in range(0, len(ids), 4)]
    action = r"(entity|single|corner|notch|grid|open|closed|lit|unlit|item)"
    for row in job.get("exercises", []):
        if not isinstance(row, list) or not 1 <= len(row) <= 4:
            raise ValueError("Each exercise page holds one to four subjects")
        for subject in row:
            if re.fullmatch(f"{action}={location}", subject):
                continue
            if not re.fullmatch(f"(front|back)=({location}|-)(,({location}|-)){{0,5}}", subject):
                raise ValueError("Invalid exercise subject " + subject)
        result.append(row)
    if not 1 <= len(result) <= 47:
        raise ValueError("Each group needs one to 47 pages")
    for page, row in enumerate(result):
        items = sum(sample.startswith("item=") for sample in row)
        if items and (items != len(row) or page != len(result) - 1):
            raise ValueError("Use one final, item-only page for live inventory")
    return result


def sampling_options(parser):
    parser.add_argument("--samples", type=int, choices=range(1, 11), default=1)
    parser.add_argument("--sample-groups", nargs="+", help="Use extra samples only in the named groups")


def set_sample_counts(args, jobs):
    selected = set(args.sample_groups) if args.sample_groups else set(jobs)
    unknown = selected.difference(jobs)
    if unknown:
        raise ValueError("Unknown sample groups " + ", ".join(sorted(unknown)))
    for name, job in jobs.items():
        if name in selected and args.samples > 1:
            job["samples"] = args.samples


def launch(args, client, folder, job):
    jars, options, neo, index = client
    for directory in ("config", "mods", "resourcepacks"):
        (folder / directory).mkdir(parents=True)
    copy(args.output / "world-probe.jar", folder / "mods/world-probe.jar")
    for name in job["mods"]:
        if Path(name).name != name or not name.endswith(".jar"):
            raise ValueError(name)
        copy(args.mods / name, folder / "mods" / name)
    (folder / "pages.txt").write_text("\n".join(" ".join(page) for page in pages(job)))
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
        with (folder / f"resourcepacks/{name}.zip").open("rb") as stream:
            digest = hashlib.sha256()
            for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                digest.update(chunk)
            fingerprints[source.name] = digest.hexdigest()
        packs.append(f"file/{name}.zip")
    (folder / "archives.json").write_text(json.dumps(fingerprints, indent=2))
    (folder / "namespaces.txt").write_text("\n".join(job["targets"]))
    (folder / "required.txt").write_text("\n".join(targets))
    (folder / "options.txt").write_text(
        "version:3955\nguiScale:1\nrenderDistance:2\nsimulationDistance:5\nmipmapLevels:0\n"
        "pauseOnLostFocus:false\nmaxFps:40\nclouds:false\nonboardAccessibility:false\nenableVsync:false\n"
        "resourcePacks:" + json.dumps(packs) + "\n")
    (folder / "config/fml.toml").write_text("earlyWindowControl=false\nversionCheck=false\ndisableConfigWatcher=true\n")
    environment = os.environ.copy()
    vm = ["-XX:ActiveProcessorCount=4", "-XX:+UseG1GC"]
    if args.compact:
        vm = ["-XX:ActiveProcessorCount=3", "-XX:TieredStopAtLevel=1", "-XX:+UseSerialGC"]
        environment.setdefault("MALLOC_ARENA_MAX", "2")
        environment["LP_NUM_THREADS"] = "2"
    command = [
        "java", "-Dillustrated.world=true", f"-Dillustrated.layers={str(args.trace_layers).lower()}",
        f"-Dillustrated.samples={job.get('samples', 1)}", *vm,
        f"-Xmx{args.heap}m", "-Djava.awt.headless=true", *options,
        "-cp", os.pathsep.join(map(str, jars)), neo["mainClass"], *neo["arguments"]["game"],
        "--version", "1.21.1", "--gameDir", str(folder), "--assetsDir", str(args.home / "assets"),
        "--assetIndex", index, "--accessToken", "0", "--username", "TextureTest", "--width", "1024", "--height", "512"
    ]
    with (folder / "client.log").open("wb") as log:
        subprocess.run(command, cwd=folder, env=environment, check=True, timeout=args.timeout,
                       stdout=log, stderr=subprocess.STDOUT)


def platform_visible(pixels):
    height = pixels.shape[0]
    strip = pixels[height * 52 // 100:height * 68 // 100:4, ::4]
    high = strip.max(axis=2)
    low = strip.min(axis=2)
    return ((low >= 16) & (high <= 96) & (high - low <= 20)).mean() >= 0.01


def inventory_visible(pixels, slot, count):
    """Check the border and interior of each 8x item as drawn by InventoryView at GUI scale one."""
    height, width = pixels.shape[:2]
    x = width // 2 + (slot * 2 + 1 - count) * 105
    y = height // 2 - 70
    if x < 78 or x + 78 > width or y < 78 or y + 78 > height:
        return False
    frame = pixels[y - 78:y + 78, x - 78:x + 78].astype(np.int16)
    difference = np.abs(frame - [54, 65, 77]).max(axis=2)
    border = np.concatenate((difference[:8], difference[-8:]))
    return (border <= 5).mean() > 0.95 and (difference[14:-14, 14:-14] > 12).sum() >= 128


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
    extra = job.get("exercises", [])
    supplemental = []
    if extra:
        with (evidence / "exercises.tsv").open() as table:
            supplemental = list(csv.DictReader(table, delimiter="\t"))
        expected_actions = [item for row in extra for _ in range(samples) for item in row]
        requested = [row["request"] for row in supplemental]
        if requested != expected_actions or not all(row["observed"] for row in supplemental):
            raise ValueError("Exercise index incomplete")
    flags = []
    layout = []
    for index, page in enumerate(pages(job)):
        for sample in range(samples):
            image = f"scene-{index}" + (f"-{sample}" if sample else "") + ".png"
            layout.extend((image, str(slot)) for slot in range(len(page)))
    if [(row["image"], row["slot"]) for row in rows + supplemental] != layout:
        raise ValueError("Unexpected capture scene or slot")
    for row in rows:
        block, _, fluid = row["requested"].partition("@")
        if block != row["observed"] or (fluid and fluid != row["fluid"]):
            flags.append(row["requested"])
    for name in sorted({row["image"] for row in rows + supplemental}):
        with Image.open(evidence / name) as image:
            if not image.width or not image.height:
                raise ValueError("Empty capture " + name)
            pixels = np.asarray(image.convert("RGB"))
            if not platform_visible(pixels):
                flags.append("platform not visible " + name)
            items = [row for row in supplemental if row["image"] == name and row["request"].startswith("item=")]
            for slot, row in enumerate(items):
                if row["request"] != "item=" + row["observed"] or not inventory_visible(pixels, slot, len(items)):
                    flags.append("missing or incorrect inventory item " + row["request"])
            red, green, blue = pixels.transpose(2, 0, 1)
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
    sampling_options(parser)
    parser.add_argument("--heap", type=int, default=3100)
    parser.add_argument("--compact", action="store_true", help="Reduce JIT, software rendering and GC overhead")
    parser.add_argument("--mods", type=Path)
    parser.add_argument("--ecj", type=Path)
    parser.add_argument("--baseline", action="store_true")
    parser.add_argument("--trace-layers", action="store_true", help="Record default and placed model render layers")
    parser.add_argument("--include-optional", action="store_true", help="Probe conditional and development IDs too")
    parser.add_argument("--exercises", action="store_true", help="Add actor, equipment and connected texture pages")
    parser.add_argument("--only", nargs="+")
    args = parser.parse_args()
    args.home = args.home.resolve()
    args.mods = args.mods or args.home / "pool"
    args.output = args.output.resolve()
    jobs = json.loads(args.plan.read_text())
    set_sample_counts(args, jobs)
    if args.only:
        jobs = {key: jobs[key] for key in args.only}
    if args.exercises:
        add_exercises(jobs)
    if args.include_optional:
        for job in jobs.values():
            job["blocks"].extend(job.get("optional", []))
    for job in jobs.values():
        pages(job)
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
            flags = verify(folder, job, job.get("samples", 1))
            actions = sum(map(len, job.get("exercises", [])))
            print(key, len(job["blocks"]), "placements", actions, "extra", flags, flush=True)
            if flags:
                failures.append(key)
        except (OSError, subprocess.SubprocessError, ValueError, KeyError) as error:
            detail = error.__class__.__name__ if isinstance(error, subprocess.SubprocessError) else str(error)
            if isinstance(error, subprocess.CalledProcessError):
                detail += " (Java exit " + str(error.returncode) + ")"
            print(key, detail, flush=True)
            failures.append(key)
    if failures:
        raise SystemExit("Inspect flagged or incomplete batches: " + ", ".join(failures))


if __name__ == "__main__":
    main()
