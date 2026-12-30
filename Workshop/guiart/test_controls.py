"""Check control variants, slot origins and loose UV crops in the rendered resource packs.

Run python Workshop/guiart/test_controls.py --build <folder containing 64x and 128x>.
For loose renders, pass --png <folder containing 64/assets and 128/assets> instead.
Requires Python 3.9+ and Pillow.
"""

import argparse
import io
import zipfile
from pathlib import Path

from PIL import Image

from test_guiart import read_recipes, validate_layout
from test_panels import check_distinct, check_sheet, region


def variants():
    # All button states occupy independent cells. A duplicate disabled image would hide the current mode.
    vertical = (17, 11, 2, 3)
    horizontal = (11, 17, 2, 3)
    dual = (20, 20, 2, 3)
    grids = {
        "createpropulsion:gui/icons": (160, 160, 2, 1),
        "easy_villagers:gui/container/arrow_button": (18, 14, 1, 2),
        "itemcollectors:arrow_buttons": vertical,
        "simplemagnets:left_right_arrow_buttons": horizontal,
        "simplemagnets:up_down_arrow_buttons": vertical,
        "simplemagnets:plus_minus_buttons": (17, 17, 2, 3),
        "trashcans:arrow_buttons": horizontal,
        "trashcans:toggle_tab": (8, 9, 2, 3),
        "wirelesschargers:screen/energy_bars": (15, 41, 11, 1),
        "wirelesschargers:screen/highlight_area_buttons": dual,
        "wirelesschargers:screen/redstone_mode_buttons": (17, 17, 3, 3),
    }
    for namespace in ("itemcollectors", "simplemagnets", "trashcans"):
        grids[namespace + ":blacklist_button"] = dual
        if namespace != "trashcans":
            grids[namespace + ":durability_button"] = dual
            grids[namespace + ":visualize_button"] = dual
        if namespace != "itemcollectors":
            grids[namespace + ":checkmarkbox"] = dual
    return grids


def inventory(x, y):
    return [(x, y, 9, 3), (x, y + 58, 9, 1)]


def panels():
    # Coordinates are native source pixels, measured from the outer slot rim.
    filtered = [(7, 89, 9, 1), *inventory(31, 123)]
    trash = [(7, 63, 9, 1), *inventory(20, 97)]
    binder = [(34 + 39 * i, 31 + 23 * j, 1, 1) for i in range(2) for j in range(5)]
    binder += [(161 + 19 * i, 36 + 20 * j, 1, 1) for i in range(3) for j in range(5)]
    return {
        "ae2addonlib:guis/states": [],
        "ae2netanalyser:gui/color_configer": [],
        "cobblegengalore:gui/jei/block_generator": [(9, 26, 1, 1), (100, 26, 1, 1)],
        "create_abyss:gui/pda": [],
        "createthrusters:gui/thruster_gui": [(187, 80, 1, 3), (215, 118, 1, 1), *inventory(47, 163)],
        "dashpanels:gui/container/control_link": [(166, 134, 1, 1), (195, 134, 1, 1)],
        "enderio:gui/screen/alloy_smelter_alloy": [(54, 37, 1, 1), (79, 27, 1, 1), (103, 37, 1, 1),
                                                 *inventory(7, 125)],
        "expandedae:gui/states": [],
        "exposure:gui/camera_attachments": [(12, 41, 1, 1), (146, 14, 1, 1), (146, 42, 1, 1), (146, 70, 1, 1),
                                            *inventory(7, 102)],
        "extremesoundmuffler:gui/sm_gui": [],
        "immersiveengineering:gui/radio_tower": [],
        "integrateddynamics:gui/part_writer": inventory(8, 139),
        "integratedterminals:gui/crafting_plan": [],
        "itemcollectors:filter_screen": filtered,
        "let_it_walk:gui/pilot_controls": [(11 + 24 * i, 33, 1, 2) for i in range(4)],
        "not_enough_glyphs:gui/spell_binder": [*binder, *inventory(47, 173)],
        "redstonepen:gui/control_box_gui": [(27, 182, 9, 1)],
        "rootsclassic:gui/tabletaltar": [(63 + 24 * i, 55, 1, 1) for i in range(3)],
        "simplemagnets:demagnetization_coil_screen": [],
        "simplemagnets:filtered_demagnetization_coil_screen": filtered,
        "simplemagnets:screen": [(7, 79, 9, 1), *inventory(31, 113)],
        "trashcans:energy_screen": inventory(20, 104),
        "trashcans:item_screen": trash,
        "trashcans:liquid_screen": trash,
        "trashcans:ultimate_screen": [(7, 63, 9, 1), (7, 93, 9, 1), *inventory(20, 164)],
        "treetap:gui/jei/tap_extract": [],
        "undergarden:gui/container/infuser/infuser": [(79, 16, 1, 1), (25, 52, 1, 1), (133, 52, 1, 1),
                                                    *inventory(7, 83)],
    }


def check_slots(key, image, scale, grids):
    count = 0
    for x, y, columns, rows in grids:
        for i in range(columns):
            for j in range(rows):
                u, v = x + 18 * i, y + 18 * j
                cell = region(image, scale, u, v, 18, 18)
                middle = cell.height // 2
                center = cell.getpixel((cell.width // 2, middle))
                if not center[3] or cell.getpixel((0, middle)) == center or cell.getpixel((middle, 0)) == center:
                    raise ValueError(f"{key} has no slot rim at ({u}, {v})")
                count += 1
    return count


def check_variants(key, image, scale, layout):
    w, h, columns, rows = layout
    cells = (region(image, scale, w * i, h * j, w, h) for i in range(columns) for j in range(rows))
    check_distinct(key, cells, columns * rows)
    return columns * rows


def check_crops(key, image, scale):
    def crop(x, y, w, h):
        return region(image, scale, x, y, w, h)

    if key == "expandedae:gui/states":
        check_distinct(key, (crop(i * 12, 240 + j * 8, 7, 6) for i in range(3) for j in range(2)), 6)
    elif key == "exposure:gui/camera_attachments":
        check_distinct(key, [crop(176, y, 35, 37) for y in (56, 93)], 2)
        check_distinct(key, [crop(176, y, 28, 27) for y in (0, 28)], 2)
    elif key == "immersiveengineering:gui/radio_tower":
        if crop(12, 204, 178, 20).getchannel("A").getbbox():
            raise ValueError("Opaque radio tower highlight would hide the live text")
    elif key == "redstonepen:gui/control_box_gui":
        check_distinct(key, (crop(194, 56 + i * 12, 8, 8) for i in range(6)), 6)
    elif key == "rootsclassic:gui/tabletaltar":
        check_distinct(key, (crop(x, y, 32, 16) for x in (192, 224) for y in (0, 16)), 4)
    elif key == "createthrusters:gui/thruster_gui":
        check_distinct(key, (crop(13, 51 + i * 7, 15, 5) for i in range(3)), 3)
        if not crop(16, 78, 9, 56).getchannel("A").getbbox():
            raise ValueError("Missing thruster gauge fill")


def read_image(options, density, namespace, path):
    if options.build:
        filename = f"Illustrated-{namespace}-{density}x.zip"
        with zipfile.ZipFile(options.build / f"{density}x" / filename) as pack:
            source = io.BytesIO(pack.read(path))
    else:
        source = options.png / str(density) / path
    with Image.open(source) as image:
        return image.convert("RGBA")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--png", type=Path)
    group.add_argument("--build", type=Path)
    options = parser.parse_args()
    recipes = read_recipes(["guiart"])
    sheets, controls = panels(), variants()
    keys = sheets.keys() | controls.keys()
    for density in (64, 128):
        slots, cells = 0, 0
        for key in sorted(keys):
            namespace, name = key.split(":")
            path = f"assets/{namespace}/textures/{name}.png"
            image = read_image(options, density, namespace, path)
            if namespace == "createthrusters":
                # This legacy pack supplies SVG masters at a single native unit per pixel.
                item = {"w": 256, "h": 256, "scale": 1}
            else:
                item = recipes[path]
                validate_layout(path, item, None)
                check_sheet(path, image, item)
            scale = item["scale"] * density / 128
            if image.size != (item["w"] * scale, item["h"] * scale):
                raise ValueError(f"{path} has unexpected dimensions {image.size} at {density}x")
            slots += check_slots(key, image, scale, sheets.get(key, []))
            if key in controls:
                cells += check_variants(key, image, scale, controls[key])
            check_crops(key, image, scale)
        print(f"{density}x passed {len(keys)} textures, {slots} slot positions and {cells} control states")


if __name__ == "__main__":
    main()
