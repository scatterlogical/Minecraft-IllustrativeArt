"""Run independent Minecraft 1.21.1 / NeoForge 21.1.265 client probes in fresh game directories."""
import argparse
import hashlib
import json
import os
import platform
import re
import shutil
import struct
import subprocess
from pathlib import Path
from zipfile import ZipFile

from review import review

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def batches(release, size, limit):
    """Pack by decoded area. Run any oversize pack alone."""
    weights = []
    for pack in sorted(release.glob(f"Illustrated-*-{size}x.zip")):
        pixels = 0
        with ZipFile(pack) as archive:
            for name in archive.namelist():
                if name.endswith(".png"):
                    with archive.open(name) as stream:
                        width, height = struct.unpack(">II", stream.read(24)[16:24])
                    pixels += width * height
        weights.append((pixels, pack.name[12:-len(f"-{size}x.zip")]))
    if not weights:
        raise FileNotFoundError(f"No {size}x standalone archives in {release}")
    groups = []
    for pixels, namespace in sorted(weights, reverse=True):
        for group in groups:
            if len(group["targets"]) < 72 and group["pixels"] + pixels <= limit * 262144:
                break
        else:
            group = {"pixels": 0, "targets": [], "mods": []}
            groups.append(group)
        group["pixels"] += pixels
        group["targets"].append(namespace)
    return groups


def libraries(home):
    neo = json.loads((home / "version.json").read_text())
    mc = json.loads((home / "mc.json").read_text())
    if mc["id"] != "1.21.1" or "21.1.265" not in neo["arguments"]["game"]:
        raise ValueError("Expected 1.21.1 with NeoForge 21.1.265")
    jars = {}
    system = {"Linux": "linux", "Windows": "windows"}[platform.system()]
    for profile in (neo, mc):
        for library in profile["libraries"]:
            rules = library.get("rules", [])
            if any(rule.get("os", {}).get("name", system) != system for rule in rules):
                continue
            artifact = library["downloads"]["artifact"]
            parts = library["name"].split(":")
            jars.setdefault(tuple(parts[:2] + parts[3:]), home / "lib" / artifact["path"])
    for jar in jars.values():
        if not jar.is_file():
            raise FileNotFoundError(jar)
    options = []
    for arg in neo["arguments"]["jvm"]:
        arg = arg.replace("${library_directory}", str(home / "lib")).replace("${classpath_separator}", os.pathsep)
        options.append(arg.replace("${version_name}", mc["id"]))
    return list(jars.values()), options, neo, mc["assetIndex"]["id"]


def build(home, output, jars, compiler):
    classes = output / "classes"
    (classes / "META-INF").mkdir(parents=True)
    shutil.copy(HERE / "neoforge.mods.toml", classes / "META-INF")
    extra = list((home / "lib/net/neoforged/neoforge/21.1.265").glob("*.jar"))
    extra += list((home / "lib/net/minecraft/client").glob("1.21.1-*/*-srg.jar"))
    command = ["java", "-jar", compiler, "-21"] if compiler else ["javac", "--release", "21"]
    subprocess.run(command + ["-proc:none", "-cp", os.pathsep.join(map(str, jars + extra)),
                              "-d", classes, HERE / "Probe.java", HERE / "GuiReview.java"], check=True)
    with ZipFile(output / "probe.jar", "w") as archive:
        for file in classes.rglob("*"):
            if file.is_file():
                archive.write(file, file.relative_to(classes))


def run(args, folder, job, client):
    jars, options, neo, index = client
    names = job["targets"]
    if not names or any(not re.fullmatch("[a-z0-9_.-]+", n) or n in (".", "..") for n in names):
        raise ValueError("Invalid target list")
    for name in ("mods", "config", "resourcepacks"):
        (folder / name).mkdir(parents=True)
    shutil.copy(args.output / "probe.jar", folder / "mods")
    (folder / "batch.json").write_text(json.dumps(job, indent=2))
    if "gui" in job:
        plan = Path(job["gui"])
        if plan.name != job["gui"] or plan.suffix != ".tsv":
            raise ValueError("Invalid GUI plan")
        shutil.copy(args.plan.parent / plan, folder / "gui-plan.tsv")
    for mod in job["mods"]:
        path = Path(mod)
        if path.name != mod or path.suffix != ".jar" or mod == "probe.jar":
            raise ValueError(mod)
        shutil.copy(args.mods / path, folder / "mods")
    packs = ["vanilla", "mod_resources"]
    for entry in job.get("generated_packs", []):
        if not re.fullmatch("[a-z0-9_.-]+:[a-z0-9_./-]+", entry) or ".." in entry:
            raise ValueError("Invalid generated pack ID")
        packs.append(entry)
    digests = {}
    if not args.baseline:
        for name in names:
            source = args.release / f"Illustrated-{name}-{args.size}x.zip"
            target = folder / f"resourcepacks/{name}.zip"
            shutil.copyfile(source, target)
            digests[name] = hashlib.sha256(target.read_bytes()).hexdigest()
            packs.append(f"file/{name}.zip")
    (folder / "digests.json").write_text(json.dumps(digests, indent=2))
    (folder / "options.txt").write_text(
        "version:3955\nguiScale:1\nrenderDistance:2\nmipmapLevels:0\n"
        "onboardAccessibility:false\nenableVsync:false\nresourcePacks:" + json.dumps(packs) + "\n")
    (folder / "config/fml.toml").write_text(
        "earlyWindowControl=false\nversionCheck=false\ndisableConfigWatcher=true\n")
    heap = int(job.get("heap_mib", 2200))
    if heap < 512:
        raise ValueError("Invalid heap size")
    collector = "-XX:+UseG1GC" if heap > 2200 else "-XX:+UseSerialGC"
    reloads = int(job.get("reloads", 0))
    if not 0 <= reloads <= 10:
        raise ValueError("Invalid number of reloads")
    environment = os.environ.copy()
    tuning = ["-XX:ActiveProcessorCount=4", collector]
    if args.compact:
        tuning = ["-XX:ActiveProcessorCount=3", "-XX:TieredStopAtLevel=1", "-XX:+UseSerialGC"]
        environment.update(MALLOC_ARENA_MAX="2", LP_NUM_THREADS="2")
    command = [
        "java", "-Dillustrated.probe=true", "-Dillustrated.mods=" + ",".join(names),
        "-Dillustrated.baseline=" + str(args.baseline).lower(), f"-Dillustrated.reloads={reloads}",
        f"-Xmx{heap}m", *tuning, "-Djava.awt.headless=true", *options,
        "-cp", os.pathsep.join(map(str, jars)), neo["mainClass"], *neo["arguments"]["game"],
        "--version", "1.21.1", "--gameDir", str(folder), "--assetsDir", str(args.home / "assets"),
        "--assetIndex", index, "--accessToken", "0", "--username", "TextureTest", "--width", "1024", "--height", "768"
    ]
    with (folder / "client.log").open("wb") as log:
        subprocess.run(command, cwd=folder, check=True, timeout=args.timeout, env=environment,
                       stdout=log, stderr=subprocess.STDOUT)
    counts = review(folder)
    for number in range(reloads):
        if (folder / "probe" / f"reload-{number}.txt").read_text() != "complete":
            raise ValueError("Incomplete pack reload")
        counts["reloads"] += 1
    if "gui" in job:
        from gui_plan import review_gui
        counts.update(review_gui(folder))
    (folder / "probe/summary.json").write_text(json.dumps(counts, indent=2) + "\n", encoding="utf8")
    if args.clean_inputs:
        for directory in ["mods", "resourcepacks"]:
            shutil.rmtree(folder / directory)
    return counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("home", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--size", type=int, choices=[64, 128], default=64)
    parser.add_argument("--release", type=Path, default=ROOT / "out/all")
    parser.add_argument("--limit", type=int, default=460)
    parser.add_argument("--timeout", type=int, default=180)
    parser.add_argument("--plan", type=Path)
    parser.add_argument("--mods", type=Path)
    parser.add_argument("--baseline", action="store_true")
    parser.add_argument("--ecj", type=Path)
    parser.add_argument("--compact", action="store_true", help="Reduce compilation and native worker overhead")
    parser.add_argument("--clean-inputs", action="store_true", help="Remove only the probe copies after review")
    args = parser.parse_args()
    if args.plan and not args.mods or args.baseline and not args.plan:
        parser.error("Model runs need --plan and --mods")
    args.home = args.home.resolve()
    args.output = args.output.resolve()
    args.release = args.release.resolve() / f"{args.size}x"
    jobs = json.loads(args.plan.read_text()) if args.plan else batches(args.release, args.size, args.limit)
    client = libraries(args.home)
    args.output.mkdir(parents=True, exist_ok=False)
    build(args.home, args.output, client[0], args.ecj)
    (args.output / "plan.json").write_text(json.dumps(jobs, indent=2))
    failures = []
    for number, job in enumerate(jobs):
        folder = args.output / f"batch-{number:03}"
        try:
            counts = run(args, folder, job, client)
            print(folder.name, dict(counts), flush=True)
            if counts["provider_error"] or counts["gui_error"]:
                failures.append(folder.name)
        except (OSError, subprocess.SubprocessError, ValueError, KeyError) as error:
            detail = error.__class__.__name__ if isinstance(error, subprocess.SubprocessError) else str(error)
            print(folder.name, detail, flush=True)
            failures.append(folder.name)
    if failures:
        raise SystemExit("Inspect incomplete batches: " + ", ".join(failures))


if __name__ == "__main__":
    main()
