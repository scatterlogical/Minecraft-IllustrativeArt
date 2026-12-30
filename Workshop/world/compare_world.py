"""Compare the same in-world plan against stock and both release sizes, rejecting stale and incomplete captures."""
import argparse
from collections import Counter
from functools import lru_cache
import hashlib
import json
import os
from pathlib import Path
import re
from zipfile import ZipFile

from check_providers import classify, read_table
from coverage_world import write_rows
from run_world import HERE, add_exercises, pages, sampling_options, set_sample_counts, verify


def load(path):
    return json.loads(path.read_text(encoding="utf8"))


@lru_cache(maxsize=None)
def fingerprint(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1048576), b""):
            digest.update(chunk)
    return digest.hexdigest()


def expected_hashes(release, size, targets):
    if size == "stock":
        return {}
    names = [f"Illustrated-{ns}-{size}.zip" for ns in targets]
    return {name: fingerprint(release / size / name) for name in names}


def ui_changes(folder, target_directory, captured, current):
    """Return changed UI textures only after reproducing the retained digest and comparing all ZIP entries."""
    if set(captured) != set(current):
        return None
    changes = []
    traced = set()
    for table in ["providers", "layers"]:
        for row in read_table(folder / "world-probe" / f"{table}.tsv"):
            namespace, _, sprite = row["sprite"].partition(":")
            traced.add(f"assets/{namespace}/textures/{sprite}.png")
    for archive, original_hash in captured.items():
        if original_hash == current[archive]:
            continue
        match = re.fullmatch(r"Illustrated-([a-z0-9_.-]+)-(64|128)x\.zip", archive)
        if not match:
            return None
        namespace = match[1]
        previous = folder / "resourcepacks" / (namespace + ".zip")
        target = target_directory / archive
        if not previous.is_file() or fingerprint(previous) != original_hash or fingerprint(target) != current[archive]:
            return None
        with ZipFile(previous) as before, ZipFile(target) as after:
            names = before.namelist()
            if len(set(names)) != len(names) or sorted(names) != sorted(after.namelist()):
                return None
            differences = []
            for path in names:
                if before.read(path) == after.read(path):
                    continue
                prefix = "assets/" + namespace + "/textures/"
                if (path in traced or ".." in path.split("/") or not path.endswith(".png")
                        or not path.startswith((prefix + "gui/", prefix + "jei/"))):
                    return None
                differences.append((archive, path))
            if not differences:
                return None
            changes.extend(differences)
    return changes


def select(runs, name, expected, hashes, ui_directory=None, differences=None):
    """Use the latest matching run. Never combine evidence for different groups with the same name."""
    for run in reversed(runs):
        folder = run / name
        if not (folder / "world-probe/complete.txt").is_file():
            continue
        job = load(run / "plan.json").get(name)
        if job != expected:
            continue
        if (folder / "pages.txt").read_text().splitlines() != [" ".join(row) for row in pages(expected)]:
            continue
        active = set((folder / "world-probe/packs.txt").read_text().splitlines())
        required = set((folder / "required.txt").read_text().splitlines())
        targets = set(expected["targets"]) if hashes else set()
        enabled = {pack for pack in active if pack.startswith("file/")}
        if required != targets or enabled != {f"file/{ns}.zip" for ns in required}:
            continue
        if any(not (folder / "world-probe" / f"{kind}.tsv").is_file() for kind in ["layers", "providers"]):
            continue
        recorded = load(folder / "archives.json")
        if recorded != hashes:
            if not hashes or ui_directory is None or differences is None:
                continue
            changed = ui_changes(folder, ui_directory, recorded, hashes)
            if not changed:
                continue
            differences.extend(changed)
        return folder
    raise ValueError("Missing, incomplete or stale evidence for " + name)


def mod_hashes(folder, job):
    files = {path.name: path for path in (folder / "mods").glob("*.jar") if path.name != "world-probe.jar"}
    if set(files) != set(job["mods"]):
        raise ValueError("Unexpected mod set in " + str(folder))
    return {name: fingerprint(path.resolve()) for name, path in files.items()}


def layers(folder):
    return {(row["mode"], row["block"], row["layer"], row["sprite"])
            for row in read_table(folder / "world-probe/layers.tsv")}


def compare_layers(original, candidate):
    """Report stock defects separately, even if the corresponding model has a custom renderer."""
    for mode, block, layer, sprite in sorted(candidate):
        prior = (mode, block, layer, sprite) in original
        if layer == "inspect_error":
            yield ("stock_inspect_error" if prior else "new_inspect_error"), mode, block, sprite
        elif sprite == "minecraft:missingno":
            yield ("stock_missing_sprite" if prior else "new_missing_sprite"), mode, block, layer
        elif layer == "no_quads" and not prior:
            yield "new_empty_model", mode, block, layer
    current = {(mode, block) for mode, block, _, _ in candidate}
    for mode, block in sorted({(mode, block) for mode, block, _, _ in original} - current):
        yield "unobserved_model", mode, block, "-"


def provider_status(row, entries):
    status = classify(row, entries)
    if status != "fallback":
        return status
    folder, _, path = row["sprite"].partition(":")
    name = f"assets/{folder}/textures/{path}.png"
    if name not in entries[folder]:
        if row["provider"] == "unresolved" and row["stitched"] == "true":
            return "generated_sprite"
        return "native_resource"
    return "unexpected_provider"


@lru_cache(maxsize=None)
def entries(archive):
    with ZipFile(archive) as pack:
        return set(pack.namelist())


def exercise_rows(folder):
    path = folder / "world-probe/exercises.tsv"
    if not path.is_file():
        return []
    return [(r["image"], r["slot"], r["request"], r["observed"]) for r in read_table(path)]


def records(folder):
    result = []
    for row in read_table(folder / "world-probe/index.tsv"):
        result.append(tuple(row[key] for key in ["image", "slot", "requested", "observed", "block_entity", "fluid"]))
    return result


def inspect(args):
    jobs = load(args.plan)
    set_sample_counts(args, jobs)
    if args.exercises:
        add_exercises(jobs)
    if args.only:
        jobs = {name: jobs[name] for name in args.only}
    runs = {"stock": args.stock, "64x": args.small, "128x": args.large}
    stats = {size: Counter() for size in runs}
    scene_index = []
    sources = []
    providers = []
    ui_files = []
    selected = {size: set() for size in runs if size != "stock"}
    issues = []
    for group, job in jobs.items():
        if not re.fullmatch("[a-z0-9_-]+", group):
            raise ValueError(group)
        sources_for_group = {}
        for size, candidates in runs.items():
            hashes = expected_hashes(args.release, size, job["targets"])
            changes = []
            directory = args.release / size if args.allow_ui_only else None
            folder = select(candidates, group, job, hashes, directory, changes)
            captured = load(folder / "archives.json")
            for archive, path in changes:
                ui_files.append(dict(group=group, size=size, archive=archive, texture=path))
            if changes:
                stats[size]["ui_only_archives"] += len({archive for archive, _ in changes})
            stats[size].update(groups=1, archives=len(hashes), placements=len(job["blocks"]))
            stats[size].update(exercises=sum(map(len, job.get("exercises", []))))
            sources_for_group[size] = folder
            for filename, digest in sorted(hashes.items()):
                sources.append(dict(group=group, size=size, run=folder.parent.name, archive=filename,
                                    sha256=captured[filename], release_sha256=digest))
        stock = sources_for_group["stock"]
        mod_reference = mod_hashes(stock, job)
        reference = layers(stock)
        if not reference:
            raise ValueError("Empty stock layer inventory in " + str(stock))
        samples = job.get("samples", 1)
        original_flags = verify(stock, job, samples)
        for size, folder in sources_for_group.items():
            stats[size]["layer_records"] += len(layers(folder))
            flags = verify(folder, job, samples)
            for detail in flags:
                same = detail in original_flags and detail.startswith("check magenta ")
                issues.append([size, group, "stock_magenta" if same else "review_capture", "screen", "-", detail])
            if size == "stock":
                continue
            if mod_hashes(folder, job) != mod_reference:
                raise ValueError("Different mod versions for " + str(folder))
            if records(folder) != records(stock) or exercise_rows(folder) != exercise_rows(stock):
                issues.append([size, group, "different_scene", "layout", "-", "-"])
            for finding in compare_layers(reference, layers(folder)):
                issues.append([size, group, *finding])
            files = {ns: entries(args.release / size / f"Illustrated-{ns}-{size}.zip") for ns in job["targets"]}
            seen = set()
            inventory = {entry for page in pages(job) for entry in page if entry.startswith("item=")}
            for row in read_table(folder / "world-probe/providers.tsv"):
                status = provider_status(row, files)
                seen.add(row["sample"])
                if row["source"] == "inventory_quad" and status == "selected":
                    inventory.discard(row["sample"])
                stats[size][status] += 1
                providers.append(dict(size=size, group=group, status=status, **row))
                if status == "selected" and row["source"] != "cached_title":
                    selected[size].add(row["sprite"])
                if status in {"inspect_error", "missing_sprite", "not_stitched", "missing", "decode_error",
                              "unexpected_provider"}:
                    issues.append([size, group, status, row["source"], row["sample"], row["sprite"]])
            for item in sorted(inventory):
                issues.append([size, group, "no_selected_item", "inventory_quad", item, "-"])
            for item in sorted(set(job["blocks"]) - seen):
                issues.append([size, group, "no_evidence", "provider", item, "-"])
        for page, subjects in enumerate(pages(job)):
            for sample in range(samples):
                filename = f"scene-{page}" + (f"-{sample}" if sample else "") + ".png"
                record = dict(group=group, subjects=subjects, page=page, sample=sample, images={}, digests={})
                for size, folder in sources_for_group.items():
                    path = folder / "world-probe" / filename
                    record["images"][size] = Path(os.path.relpath(path, args.output)).as_posix()
                    record["digests"][size] = fingerprint(path)
                    stats[size]["frames"] += 1
                scene_index.append(record)
    args.output.mkdir(exist_ok=False, parents=True)
    for size, textures in selected.items():
        stats[size]["unique_world_selections"] = len(textures)
    fields = ["size", "group", "status", "mode", "subject", "detail"]
    write_rows(args.output / "findings.tsv", (dict(zip(fields, row)) for row in issues), fields)
    write_rows(args.output / "archives.tsv", sources, ["group", "size", "run", "archive", "sha256", "release_sha256"])
    write_rows(args.output / "ui_changes.tsv", ui_files, ["group", "size", "archive", "texture"])
    fields = ["size", "group", "status", "sample", "source", "sprite", "provider", "stitched"]
    write_rows(args.output / "providers.tsv", providers, fields)
    (args.output / "frames.json").write_text(json.dumps(scene_index, indent=2) + "\n")
    summary = {"counts": stats, "findings": Counter(row[2] for row in issues)}
    (args.output / "summary.json").write_text(json.dumps(summary, indent=2) + "\n")
    print(json.dumps(summary, indent=2))
    if any(not row[2].startswith("stock_") for row in issues):
        raise SystemExit("Inspect candidate-specific findings in " + str(args.output))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("release", type=Path)
    parser.add_argument("--stock", type=Path, required=True, nargs="+")
    parser.add_argument("--small", type=Path, required=True, nargs="+")
    parser.add_argument("--large", type=Path, required=True, nargs="+")
    parser.add_argument("--plan", type=Path, default=HERE / "scenes.json")
    parser.add_argument("--only", nargs="+")
    parser.add_argument("--allow-ui-only", action="store_true",
                        help="Verify retained archives and allow changes to untraced GUI and JEI PNGs only")
    sampling_options(parser)
    parser.add_argument("--exercises", action="store_true")
    inspect(parser.parse_args())


if __name__ == "__main__":
    main()
