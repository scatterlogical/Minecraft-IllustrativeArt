"""Test rendered panel regions, overlays and sprite sheets at both scales.

Run python Workshop/guiart/test_panels.py --png build/png after rendering the panels.
The input must contain both 64/assets and 128/assets. Requires Python 3.9+ and Pillow.
"""

import argparse
from pathlib import Path

from PIL import Image

from test_guiart import DONORS, read_recipes, validate_layout


def region(image, scale, x, y, width, height):
    # At half resolution a native pixel can straddle a raster cell.
    return image.crop((int(x * scale), int(y * scale),
                       int((x + width) * scale + .5), int((y + height) * scale + .5)))


def check_distinct(name, cells, expected):
    observed = set()
    for cell in cells:
        if not cell.getchannel("A").getbbox():
            raise ValueError(f"{name} contains an empty cell")
        observed.add((cell.size, cell.tobytes()))
    if len(observed) != expected:
        raise ValueError(f"{name} has {len(observed)} distinct cells, expected {expected}")


def check_trainmap(image, scale):
    # A dye selects a 128 x 64 block. Rows define the full train and three carriage slices.
    markers = []
    for y in range(0, 256, 64):
        for x in range(0, 512, 128):
            for row in range(4):
                angles = [region(image, scale, x + col * 16, y + row * 16, 16, 16) for col in range(8)]
                check_distinct(f"Train map at {x},{y} row {row}", angles, 8)
                if row == 0:
                    markers.append(angles[0])
    check_distinct("Train map dye markers", markers, 16)


def check_overlay(alpha, scale):
    # Native 24-unit cells have to leave a window for the live item icon.
    sections = [(0, 0, 9, 3), (224, 0, 9, 1), (224, 32, 9, 1), (0, 80, 9, 3),
                (0, 160, 4, 1), (104, 160, 1, 1), (0, 192, 4, 1), (104, 192, 1, 1)]
    for x, y, columns, rows in sections:
        for row in range(rows):
            for column in range(columns):
                u, v = x + 16 + 24 * column, y + 16 + 24 * row
                hole = region(alpha, scale, u - 2, v - 2, 4, 4)
                if hole.getbbox() or alpha.getpixel((int((u - 6) * scale), int(v * scale))) < 128:
                    raise ValueError(f"Misaligned inventory overlay at {u},{v}")


def check_post_box(image, scale):
    for x, y, columns, rows in [(233, 13, 2, 3), (113, 89, 9, 3), (113, 147, 9, 1)]:
        for row in range(rows):
            for column in range(columns):
                u, v = x + 18 * column, y + 18 * row
                cell = region(image, scale, u, v, 18, 18)
                midpoint = cell.height // 2
                edge = cell.getpixel((0, midpoint))
                center = cell.getpixel((cell.width // 2, midpoint))
                if not center[3] or center == edge:
                    raise ValueError(f"Missing post box slot at {u},{v}")


def check_sheet(path, image, item):
    scale = image.width / item["w"]
    alpha = image.getchannel("A")
    for tag, x, y, width, height in item["parts"]:
        if not region(alpha, scale, x, y, width, height).getbbox():
            raise ValueError(f"{path} has a blank {tag} at {x},{y}")

    if path == "assets/apotheosis/textures/gui/reforge_animation.png":
        check_distinct(path, (region(image, scale, 0, i * 140, 127, 140) for i in range(16)), 16)
    elif path == "assets/emi/textures/gui/pieces.png":
        check_distinct(path, (region(image, scale, x, y, 16, 16) for x in range(0, 96, 16) for y in (0, 16)), 12)
    elif path == "assets/create/textures/gui/trainmap_sprite_sheet.png":
        check_trainmap(image, scale)
    elif path == "assets/fluxnetworks/textures/gui/inventory_configuration.png":
        check_overlay(alpha, scale)
    elif path == "assets/refurbished_furniture/textures/gui/container/post_box.png":
        check_post_box(image, scale)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--png", type=Path, required=True)
    root = parser.parse_args().png
    recipes = read_recipes(["panels"])
    required = {
        "assets/apotheosis/textures/gui/reforge_animation.png",
        "assets/emi/textures/gui/pieces.png",
        "assets/create/textures/gui/trainmap_sprite_sheet.png",
        "assets/refurbished_furniture/textures/gui/container/post_box.png",
    }
    if required.difference(recipes):
        raise ValueError(f"Missing panel recipes {sorted(required.difference(recipes))}")
    for path, item in recipes.items():
        validate_layout(path, item, root)
    for density in ("64", "128"):
        families = {"railways/textures/gui/bogey_icons/": 34, "parcool/textures/gui/sprites/hud/stamina_": 11,
                    "curios/textures/gui/curios/cosmetic_": 4}
        cells = {name: [] for name in families}
        selected = {p: item for p, item in recipes.items() if p.split('/')[1] not in DONORS[int(density)]}
        for path, item in selected.items():
            with Image.open(root / density / path) as source:
                image = source.convert("RGBA")
            check_sheet(path, image, item)
            for prefix in families:
                if path.startswith("assets/" + prefix):
                    cells[prefix].append(image)
        for prefix, expected in families.items():
            check_distinct(prefix, cells[prefix], expected)
        count = sum(len(item["parts"]) for item in selected.values())
        print(f"{density}x passed {len(selected)} panels, {count} regions, sprite sheets and state checks")


if __name__ == "__main__":
    main()
