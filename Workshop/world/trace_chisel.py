"""Trace direct Chisel sprites from standard variants, Athena alternatives, particles and inventory parents."""
import argparse
from collections import Counter, defaultdict
import csv
import json
from pathlib import Path
from zipfile import ZipFile

BLOCKS = "assets/chisel/blockstates/"
MODELS = "assets/chisel/models/"
SPRITES = "assets/chisel/textures/block/"
PARENTS = {"block/cube_all", "minecraft:block/cube_column", "minecraft:block/cube_column_horizontal",
           "minecraft:block/cube"}
COLUMNS = ("regular_face", "fallback_face", "athena", "particle", "inventory")


def trace(jar):
    names = jar.namelist()
    direct = {name for name in names if name.startswith(SPRITES) and "/ctm/" not in name and name.endswith(".png")}
    references = {name: defaultdict(set) for name in direct}

    def record(sprite, column, block):
        if not sprite.startswith("chisel:block/"):
            return
        path = SPRITES + sprite.removeprefix("chisel:block/") + ".png"
        if path in references:
            references[path][column].add(block)

    def model(location):
        if not location.startswith("chisel:block/"):
            raise ValueError("Unexpected block model " + location)
        data = json.loads(jar.read(MODELS + location.removeprefix("chisel:") + ".json"))
        if data.get("parent") not in PARENTS or "elements" in data:
            raise ValueError("Inspect geometry for " + location)
        return data["textures"]

    for path in sorted(names):
        if not path.startswith(BLOCKS) or not path.endswith(".json"):
            continue
        block = path[len(BLOCKS):-5]
        definition = json.loads(jar.read(path))
        column = "fallback_face" if "athena:loader" in definition else "regular_face"
        for options in definition["variants"].values():
            for option in options if isinstance(options, list) else [options]:
                for slot, sprite in model(option["model"]).items():
                    record(sprite, "particle" if slot == "particle" else column, block)
        for sprite in definition.get("ctm_textures", {}).values():
            record(sprite, "athena", block)
        item = json.loads(jar.read(MODELS + "item/" + block + ".json"))
        for slot, sprite in model(item["parent"]).items():
            if slot != "particle":
                record(sprite, "inventory", block)
    return references


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("jar", type=Path)
    parser.add_argument("pack", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    with ZipFile(args.jar) as jar, ZipFile(args.pack) as pack:
        references = trace(jar)
        included = set(pack.namelist())
    counts = Counter()
    with args.output.open("x", encoding="utf8", newline="") as stream:
        writer = csv.writer(stream, delimiter="\t")
        writer.writerow(["texture", "in_pack", *COLUMNS])
        for path, roles in sorted(references.items()):
            counts.update(roles.keys())
            writer.writerow([path, path in included, *[",".join(sorted(roles[key])) for key in COLUMNS]])
    print(len(references), "direct block sprites,", len(included & references.keys()), "present in archive")
    print(dict(counts))


if __name__ == "__main__":
    main()
