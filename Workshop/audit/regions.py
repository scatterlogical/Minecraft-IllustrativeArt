"""Compare alpha in normalized model face regions, ignoring sheets requiring a custom mapping."""
import json
from collections import defaultdict
from contextlib import ExitStack
from io import BytesIO
from math import ceil, floor
from zipfile import ZipFile

from PIL import Image

from art import write


def occupancy(alpha, uv):
    u, v, s, t = uv
    x, y = alpha.width / 16, alpha.height / 16
    bounds = floor(min(u, s)*x), floor(min(v, t)*y), ceil(max(u, s)*x), ceil(max(v, t)*y)
    tile = alpha.crop(bounds)
    return round(sum(tile.histogram()[128:]) / (tile.width * tile.height), 4)


def check_regions(paths, release, output):
    boxes = defaultdict(set)
    for row in map(json.loads, (output / "models.jsonl").open(encoding="utf8")):
        for uv in row["regions"]:
            if min(uv) < 0 or max(uv) > 16 or uv[0] == uv[2] or uv[1] == uv[3]:
                continue
            if abs(uv[0]-uv[2]) * abs(uv[1]-uv[3]) < 256:
                boxes[row["id"]].add(tuple(uv))
    with ExitStack() as stack:
        jars = {p.name: stack.enter_context(ZipFile(p)) for p in paths}
        packs = [stack.enter_context(ZipFile(release / f"Illustrated-All-{s}x.zip")) for s in (64, 128)]

        def samples():
            for row in map(json.loads, (output / "images.jsonl").open(encoding="utf8")):
                key = row["id"]
                if key not in boxes or "original" not in row or len(row["jars"]) != 1:
                    continue
                if any(set(row[k]) & {"animation", "fusion", "ctm"} for k in ("sourceMetadata", "metadata64",
                                                                            "metadata128")):
                    continue
                path = "assets/" + key.replace(":", "/textures/") + ".png"
                images = []
                targets = packs[:1] if row.get('atm128') else packs
                for archive in [jars[row["jars"][0]], *targets]:
                    with Image.open(BytesIO(archive.read(path))) as src:
                        images.append(src.convert("RGBA").getchannel("A"))
                for box in sorted(boxes[key]):
                    values = [occupancy(image, box) for image in images]
                    if max(abs(v-values[0]) for v in values[1:]) >= 0.5:
                        result = "region-drift"
                        if values[0] >= 0.5 and min(values[1:]) == 0:
                            result = "region-empty"
                    else:
                        result = "similar"
                    yield dict(id=key, uv=box, coverage=values, result=result)
        write(output / "regions.jsonl", samples())
