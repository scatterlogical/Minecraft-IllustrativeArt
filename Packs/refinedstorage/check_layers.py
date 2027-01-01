"""Run after Workshop/produce.py refinedstorage. Check both production rasters and active overlay selection."""
import json
from pathlib import Path
import sys

from PIL import Image, ImageChops

ROOT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[2] / "out/refinedstorage"
INPUTS = json.loads(Path(__file__).with_name("model-inputs.json").read_text())


def check(size):
    base = ROOT / "png" / str(size) / "assets/refinedstorage/textures/block"

    def read(key):
        with Image.open(base / (key + ".png")) as image:
            return image.convert("RGBA")

    def alpha(key, frame=0):
        return read(key).getchannel("A").crop((0, frame * size, size, (frame + 1) * size))

    def coupled(housing, overlays):
        nonlocal combinations
        bottom = alpha(housing)
        for overlay in overlays:
            count = INPUTS["motion"].get(overlay, {}).get("count", 1)
            for frame in range(count):
                top = alpha(overlay, frame)
                if not top.getbbox() and "nearly_" in overlay:
                    continue
                assert ImageChops.lighter(bottom, top).getextrema() == (255, 255), (housing, overlay, frame)
                assert ImageChops.darker(bottom, top).getbbox() is None, (housing, overlay, frame)
                combinations += 1

    combinations = 0
    for key in INPUTS["keys"]:
        if "/cutouts/" not in key:
            continue
        unit, overlay = key.split("/cutouts/")
        if unit in {"wireless_transmitter", "detector"}:
            continue
        if unit == "controller":
            part = "off" if overlay == "off" else "on"
        elif "/" in overlay:
            part = overlay.split("/")[0]
        elif unit.startswith("network_"):
            part = "base"
        else:
            part = "front"
        coupled(unit + "/" + part, [key])

    for transition in ("nearly_on", "nearly_off"):
        stem = "controller/cutouts/" + transition
        for frame in range(12):
            lit = bool(alpha(stem, frame).getbbox())
            gray = bool(alpha(stem + "_gray", frame).getbbox())
            assert lit != gray and gray == (7 <= frame <= 10), (stem, frame)

    scale = size // 16
    lamps = read("disk/leds")
    colors = []
    for index in range(4):
        chip = lamps.crop((scale * index, 0, scale * (index + 1), scale))
        assert chip.getchannel("A").getextrema() == (255, 255)
        colors.append(chip.resize((1, 1)).getpixel((0, 0)))
    assert len(set(colors)) == 4
    active = read("portable_grid/portable_grid_2")
    inactive = read("portable_grid/portable_grid_2_inactive")
    changes = ImageChops.difference(active.convert("RGB"), inactive.convert("RGB")).getbbox()
    assert changes == tuple(i * scale for i in (5, 11, 6, 12)), changes
    for name, start, rows in [("disk_drive", 2, 4), ("disk_interface", 6, 3)]:
        front = read(name + "/front")
        for x in [2, 9]:
            for row in range(rows):
                y = start + 3 * row
                slot = front.crop(tuple(i * scale for i in (x, y, x + 5, y + 2)))
                assert slot.convert("L").getextrema()[1] < 60, (name, x, y)
    print(size, "px", combinations, "overlay frames, 24 transition pairs, 4 LEDs, 14 slots and portable indicator")


for resolution in [64, 128]:
    check(resolution)
