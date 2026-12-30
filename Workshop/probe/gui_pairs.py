"""Compare GUI crops captured by two Minecraft client probes and make paired contact sheets.

python Workshop/probe/gui_pairs.py <64x batch> <128x batch> <new directory>
Optionally add --previous <old 64x batch> <old 128x batch> to draw only changed or new crops.
Each batch must contain gui-plan.tsv, probe/gui-review.tsv and the corresponding PNG captures.
The left cell in each pair is 64x and the right is 128x. The index lists every crop, including unchanged ones.
"""

import argparse
import csv
import hashlib
import re
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw

from gui_plan import table


def load_crops(batch):
    plan = list(table(batch / "gui-plan.tsv"))
    captured = list(table(batch / "probe/gui-review.tsv"))
    if not plan or len(plan) != len(captured):
        raise ValueError(f"{batch} contains {len(captured)} of {len(plan)} reviews")
    crops = {}
    for expected, row in zip(plan, captured):
        key = (expected["id"], expected["variant"])
        if key in crops or key != (row["id"], row["variant"]):
            raise ValueError(f"Duplicate or unexpected GUI review {row}")
        if row["status"] != "ok" or not re.fullmatch(r"gui-[0-9]+\.png", row["page"]):
            raise ValueError(f"Invalid GUI review {row}")
        x, y, width, height = (int(row[field]) for field in ("x", "y", "width", "height"))
        zoom = int(expected["zoom"])
        target = int(expected["width"]) * zoom, int(expected["height"]) * zoom
        if (width, height) != target or min(width, height, x, y) < 1:
            raise ValueError(f"Invalid crop at {key}")
        bounds = x, y, x + width, y + height
        crops[key] = (expected, batch / "probe" / row["page"], bounds)
    return crops


def load_pair(low, high):
    first, second = load_crops(low), load_crops(high)
    if first.keys() != second.keys():
        raise ValueError("The 64x and 128x probes sampled different GUI cells")
    for key in first:
        if first[key][0] != second[key][0]:
            raise ValueError(f"Different 64x and 128x draw geometry for {key}")
    return first, second


@lru_cache(maxsize=4)
def page(path):
    with Image.open(path) as image:
        return image.convert("RGB")


def crop(record):
    _, filename, bounds = record
    source = page(filename)
    if bounds[2] >= source.width or bounds[3] >= source.height:
        raise ValueError(f"{filename} clipped at {bounds}")
    return source.crop(bounds)


def fingerprint(image):
    return hashlib.sha256(image.tobytes()).digest()


def paste(sheet, image, x, y, side):
    factor = side / max(image.size)
    size = tuple(max(1, round(length * factor)) for length in image.size)
    sample = Image.Resampling.NEAREST if factor >= 1 else Image.Resampling.LANCZOS
    sheet.paste(image.resize(size, sample), (x + (side - size[0]) // 2, y + (side - size[1]) // 2))


def compare(low, high, output, previous=None, side=128):
    if side < 64:
        raise ValueError("Choose a crop size of at least 64 pixels")
    current = load_pair(low, high)
    baseline = {}
    if previous:
        earlier = load_pair(*previous)
        for key in earlier[0]:
            baseline[key] = (earlier[0][key][0], [fingerprint(crop(inputs[key])) for inputs in earlier])
    output.mkdir(parents=True, exist_ok=False)
    width, height = side * 2 + 12, side + 22
    columns, rows = max(1, 1490 // width), max(1, 1170 // height)
    count = pages = 0
    with (output / "index.tsv").open("w", newline="", encoding="utf8") as stream:
        writer = csv.writer(stream, delimiter="\t", lineterminator="\n")
        writer.writerow(["id", "variant", "status", "sheet", "row", "column", "64x", "128x"])
        for key, record in current[0].items():
            cells = [crop(inputs[key]) for inputs in current]
            sources = [inputs[key][1].name for inputs in current]
            status = "new" if previous else "paired"
            if key in baseline:
                old_plan, old_images = baseline[key]
                if record[0] == old_plan and old_images == [fingerprint(image) for image in cells]:
                    writer.writerow([*key, "unchanged", "", "", "", *sources])
                    continue
                status = "changed"
            tile = count % (columns * rows)
            if tile == 0:
                if pages:
                    sheet.save(output / name)
                name = f"gui-pair-{pages:03}.png"
                pages += 1
                sheet = Image.new("RGB", (width * columns, height * rows), "#272431")
                draw = ImageDraw.Draw(sheet)
            row, column = divmod(tile, columns)
            x, y = column * width, row * height
            stem = key[0].split(":")[0] + "/" + key[0].split("/")[-1].split(":")[-1]
            label = stem + " " + key[1]
            while draw.textlength(label) > width - 8:
                label = label[1:]
            draw.text((x + 2, y + 1), label, fill="#ffda83" if status == "changed" else "#fff6dc")
            for i, image in enumerate(cells):
                paste(sheet, image, x + 2 + i * (side + 3), y + 17, side)
            writer.writerow([*key, status, name, row, column, *sources])
            count += 1
        if pages:
            sheet.save(output / name)
    page.cache_clear()
    print(f"Reviewed {len(current[0])} pairs, wrote {count} to {pages} contact sheets")
    return count


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("low", type=Path)
    parser.add_argument("high", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--previous", nargs=2, type=Path)
    parser.add_argument("--side", type=int, default=128)
    args = parser.parse_args()
    compare(args.low, args.high, args.output, args.previous, args.side)


if __name__ == "__main__":
    main()
