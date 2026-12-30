"""Prepare GUI-only copies of standalone packs and audit live client screenshots.

Run python Workshop/probe/gui_plan.py out/all out/gui to use the frozen Scatternauts cases.
Optionally select from --audit <audit-folder> --source <mods> <embedded> for a fresh audit.
Use the output as --release and its plan-64.json or plan-128.json as --plan in run.py.
Pass --mods pointing at the local mod directory. These lightweight plans load no mod jars.
With --audit, use --contracts to select specific scaling changes from a
JSON array of [asset, original_size, original_metadata, output_size, output_metadata, ...].
The plan includes every panel recipe and records expected scaling from each final ZIP.
"""

import argparse
import csv
import json
import re
import struct
from collections import Counter, defaultdict
from pathlib import Path
from zipfile import ZipFile

import numpy as np
from PIL import Image

PACKS = Path(__file__).resolve().parents[2] / "Packs"
FROZEN = Path(__file__).resolve().with_name("gui_cases.tsv")
FIELDS = "id variant mode sheet_width sheet_height u v source_width source_height width height zoom".split()


def asset(key):
    if not re.fullmatch(r"[a-z0-9_.-]+:[a-z0-9_./-]+", key) or ".." in key:
        raise ValueError(f"Invalid texture ID {key}")
    return "assets/" + key.replace(":", "/textures/") + ".png"


def original_sizes(keys, directories):
    pending = {asset(key): key for key in keys}
    result = {}
    for directory in directories:
        for jar in sorted(directory.rglob("*.jar")):
            if not pending:
                return result
            with ZipFile(jar) as archive:
                for path in pending.keys() & set(archive.namelist()):
                    with archive.open(path) as stream:
                        result[pending.pop(path)] = struct.unpack(">II", stream.read(24)[16:24])
    if pending:
        raise ValueError("Missing native geometry for " + str(sorted(pending.values())))
    return result


def selection(audit=None, contracts=None, sources=()):
    cases = {}
    panels = {}
    for path in sorted(PACKS.glob("*/panels.json")):
        for key, item in json.loads(path.read_text(encoding="utf8")).items():
            name = path.parent.name + ":" + key
            panels[name] = item
            cases[name] = (item["w"], item["h"])
    if not audit:
        if contracts or sources:
            raise ValueError("Use --audit with --contracts or --source")
        frozen = {}
        for row in table(FROZEN):
            name = row["id"]
            size = int(row["width"]), int(row["height"])
            if name in frozen or min(size) <= 0:
                raise ValueError(f"Invalid GUI case {row}")
            if "panel" in row["cases"].split(",") and cases.get(name) != size:
                raise ValueError(f"Panel dimensions changed for {name}")
            frozen[name] = size
        if not frozen:
            raise ValueError("Empty GUI case table")
        return frozen, panels
    with (audit / "first-pass.csv").open(encoding="utf8", newline="") as stream:
        screens = {row["texture"] for row in csv.DictReader(stream) if row["surface"] == "screen"}
    changed = {}
    with (audit / "images.jsonl").open(encoding="utf8") as stream:
        for row in map(json.loads, stream):
            key = row["id"]
            if key in screens and "original" in row:
                cases[key] = row["original"]
            before = row.get("sourceMetadata", {}).get("gui")
            after = row.get("metadata128", {}).get("gui")
            if not contracts and before != after and (before or after):
                changed[key] = row.get("original")
    if contracts:
        for path, geometry, before, _, after, *_ in json.loads(contracts.read_text(encoding="utf8")):
            if (before or {}).get("gui") != (after or {}).get("gui"):
                key = path.removeprefix("assets/").replace("/textures/", ":", 1).removesuffix(".png")
                changed[key] = geometry
    cases.update({key: size for key, size in changed.items() if size})
    cases.update(original_sizes((screens | changed.keys()) - cases.keys(), sources))
    print(f"Selected {len(panels)} panels, {len(screens)} screen cases and {len(changed)} scaling cases")
    return cases, panels


def fit(width, height, limit):
    factor = min(1, limit / max(width, height))
    return max(1, round(width * factor)), max(1, round(height * factor))


def draws(key, size, metadata, panel, packed=None):
    width, height = size
    sprite = key.partition(":")[2].startswith("gui/sprites/")
    mode = metadata.get("gui", {}).get("scaling", {}).get("type", "stretch") if sprite else "loose"
    mode = mode.removeprefix("minecraft:")
    if mode not in {"stretch", "nine_slice", "tile", "loose"}:
        raise ValueError(f"Unsupported GUI mode {mode} for {key}")

    def draw(variant, source, destination, zoom=1):
        return (key, variant, mode, *size, *source, *destination, zoom)

    whole = 0, 0, width, height
    if sprite and "animation" in metadata:
        # The live sprite atlas exposes one frame. Retain full sheet geometry for the input table.
        animation = metadata["animation"]
        packed_width, packed_height = packed or size
        side = min(packed_width, packed_height)
        frame_width = animation.get("width", packed_width if "height" in animation else side)
        frame_height = animation.get("height", packed_height if "width" in animation else side)
        if min(frame_width, frame_height) < 1 or packed_width % frame_width or packed_height % frame_height:
            raise ValueError(f"Invalid sprite frame dimensions for {key}")
        width //= packed_width // frame_width
        height //= packed_height // frame_height
    yield draw("sheet", whole, fit(width, height, 192 if panel and not sprite else 600))
    if sprite:
        # Exercise the centre tiling and edges of resizable controls at a non-integral repeat count.
        w, h = fit(width, height, 120)
        if mode in ("nine_slice", "tile"):
            w, h = max(29, w + 17), max(13, h + 3)
        yield draw("expanded", whole, (w, h), 2)
    elif key == "apotheosis:gui/reforge_animation":
        for frame in range(16):
            yield draw(f"frame-{frame}", (0, 140 * frame, 127, 140), (127, 140))
    elif panel and len(panel["parts"]) > 1:
        # Sample off-origin slots and controls with the same native UV units used by mod screens.
        regions = [part for part in panel["parts"] if (part[1] or part[2]) and max(part[3:]) <= 176]
        if regions:
            _, u, v, w, h = max(regions, key=lambda p: (p[0] == "slots", p[3] * p[4]))
            yield draw("crop", (u, v, w, h), fit(w, h, 92), 2)
    elif not panel or max(size) <= 64:
        yield draw("expanded", whole, fit(width, height, 160), 2)


def prepare(release, output, cases, panels, density, heap, reloads):
    target = output / f"{density}x"
    target.mkdir(parents=True, exist_ok=False)
    groups = defaultdict(list)
    for key in sorted(cases):
        groups[key.split(":")[0]].append(key)
    plan = []
    for namespace, keys in sorted(groups.items()):
        name = f"Illustrated-{namespace}-{density}x.zip"
        with ZipFile(release / target.name / name) as source, ZipFile(target / name, "x") as subset:
            subset.writestr("pack.mcmeta", source.read("pack.mcmeta"))
            for key in keys:
                path = asset(key)
                raw_image = source.read(path)
                subset.writestr(path, raw_image)
                metadata = {}
                if path + ".mcmeta" in source.NameToInfo:
                    raw = source.read(path + ".mcmeta")
                    subset.writestr(path + ".mcmeta", raw)
                    metadata = json.loads(raw)
                packed = struct.unpack(">II", raw_image[16:24]) if "animation" in metadata else None
                plan.extend(draws(key, cases[key], metadata, panels.get(key), packed))
    plan.sort(key=lambda row: (-row[-1] * row[-2], row[0], row[1]))
    table = output / f"gui-{density}.tsv"
    with table.open("w", encoding="utf8", newline="") as stream:
        writer = csv.writer(stream, delimiter="\t", lineterminator="\n")
        writer.writerow(FIELDS)
        writer.writerows(plan)
    job = {"targets": sorted(groups), "mods": [], "gui": table.name, "reloads": reloads, "heap_mib": heap}
    (output / f"plan-{density}.json").write_text(json.dumps([job], indent=2) + "\n", encoding="utf8")
    print(f"{density}x {len(groups)} packs, {len(cases)} textures, {len(plan)} draws")


def table(path):
    with path.open(encoding="utf8", newline="") as stream:
        yield from csv.DictReader(stream, delimiter="\t")


def inspect_cell(pixels, row, expected):
    if row["result"] != expected["mode"]:
        return row["result"] + "_expected_" + expected["mode"]
    x, y, width, height = (int(row[field]) for field in ("x", "y", "width", "height"))
    zoom = int(expected["zoom"])
    if (width, height) != (int(expected["width"]) * zoom, int(expected["height"]) * zoom):
        return "wrong_dimensions"
    inset = pixels[y - 1:y + height + 1, x - 1:x + width + 1]
    if min(x, y) < 1 or inset.shape != (height + 2, width + 2, 3):
        return "clipped"
    occupied = (inset != [54, 65, 77]).any(axis=2)
    if occupied[[0, -1], :].any() or occupied[:, [0, -1]].any():
        return "spill"
    if not occupied.any():
        return "blank"
    cell = inset[1:-1, 1:-1]
    red, green, blue = cell.transpose(2, 0, 1)
    purple = (red > 180) & (green < 10) & (blue > 180) & (abs(red.astype(int) - blue) < 8)
    if purple.mean() > .18 and (cell.max(axis=2) < 10).mean() > .18:
        return "checker_candidate"
    return "ok"


def review_gui(folder):
    probe = folder / "probe"
    planned = list(table(folder / "gui-plan.tsv"))
    captured = list(table(probe / "gui.tsv"))
    if not planned or len(planned) != len(captured):
        raise ValueError(f"Captured {len(captured)} of {len(planned)} GUI draws")
    counts = Counter()
    previous = None
    with (probe / "gui-review.tsv").open("w", newline="", encoding="utf8") as stream:
        writer = csv.writer(stream, delimiter="\t")
        writer.writerow(["id", "variant", "status", "page", "x", "y", "width", "height"])
        for expected, row in zip(planned, captured):
            if row["id"] != expected["id"] or row["variant"] != expected["variant"]:
                raise ValueError(f"Unexpected GUI draw {row}")
            if previous != row["page"]:
                previous = row["page"]
                if not re.fullmatch(r"gui-[0-9]+\.png", previous):
                    raise ValueError(f"Invalid GUI capture page {previous}")
                with Image.open(probe / previous) as screen:
                    pixels = np.asarray(screen.convert("RGB"))
                counts["gui_pages"] += 1
            status = inspect_cell(pixels, row, expected)
            counts["gui_draws"] += 1
            counts["gui_" + expected["mode"]] += 1
            if status != "ok":
                counts["gui_error"] += 1
            writer.writerow([row["id"], row["variant"], status, previous,
                             row["x"], row["y"], row["width"], row["height"]])
    counts["gui_textures"] = len({row["id"] for row in captured})
    return counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("release", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--audit", type=Path)
    parser.add_argument("--contracts", type=Path)
    parser.add_argument("--source", type=Path, nargs="+", default=[])
    parser.add_argument("--heap", type=int, default=1200)
    parser.add_argument("--reloads", type=int, default=2)
    args = parser.parse_args()
    cases, panels = selection(args.audit, args.contracts, args.source)
    for density in (64, 128):
        prepare(args.release, args.output, cases, panels, density, args.heap, args.reloads)


if __name__ == "__main__":
    main()
