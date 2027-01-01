"""Collect only animation contracts and explicitly requested atlas masks from the supplied mod files."""
from argparse import ArgumentParser
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]


def boundary(png):
    from PIL import Image
    with Image.open(BytesIO(png)) as source:
        alpha = source.convert("RGBA").getchannel("A")
        runs = []
        last = {}
        for y in range(alpha.height):
            start = None
            for x in range(alpha.width + 1):
                inside = x < alpha.width and alpha.getpixel((x, y)) >= 128
                if inside and start is None:
                    start = x
                if inside or start is None:
                    continue
                i = last.get((start, x))
                if i is not None and runs[i + 1] + runs[i + 3] == y:
                    runs[i + 3] += 1
                else:
                    last[start, x] = len(runs)
                    runs.extend((start, y, x - start, 1))
                start = None
        return [*alpha.size, runs]


def write(path, data):
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="ascii")


def collect(namespace, jars, selected):
    data = {"keys": [], "motion": {}, "masks": {}, "boundaries": []}
    prefix = "assets/" + namespace + "/textures/block/"
    for jar in jars:
        with ZipFile(jar) as archive:
            for name in sorted(archive.namelist()):
                if not name.startswith(prefix) or not name.endswith(".png"):
                    continue
                key = name[len(prefix):-4]
                if key in data["keys"]:
                    raise ValueError("Ambiguous source " + key)
                data["keys"].append(key)
                if key in selected:
                    bounds = boundary(archive.read(name))
                    if bounds not in data["boundaries"]:
                        data["boundaries"].append(bounds)
                    data["masks"][key] = data["boundaries"].index(bounds) + 1
                if name + ".mcmeta" not in archive.NameToInfo:
                    continue
                meta = json.loads(archive.read(name + ".mcmeta"))
                if "animation" not in meta:
                    continue
                sizes = archive.read(name)[16:24]
                w, h = int.from_bytes(sizes[:4], "big"), int.from_bytes(sizes[4:], "big")
                animation = meta["animation"]
                if h % w or "height" in animation or "width" in animation:
                    raise ValueError("Requires a dedicated atlas recipe " + key)
                entry = {"count": h // w, "animation": animation}
                if w == 32 and "flow" in key:
                    entry["flow"] = True
                data["motion"][key] = entry
    if selected - set(data["masks"]):
        raise ValueError("Missing mask " + repr(selected - set(data["masks"])))
    data["keys"].sort()
    return {k: v for k, v in data.items() if v}


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("namespace")
    parser.add_argument("jars", nargs="+", type=Path)
    parser.add_argument("--mask", action="append", default=[])
    args = parser.parse_args()
    folder = ROOT / "Packs" / args.namespace
    write(folder / "model-inputs.json", collect(args.namespace, args.jars, set(args.mask)))
