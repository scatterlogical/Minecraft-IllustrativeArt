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


# These SVG masters are drawn directly in their pack modules, separate from the shared recipe files.
DIRECT = {
    "bigreactors:gui/multiblock/charging": (64, 320, 2),
    "createthrusters:gui/thruster_gui": (256, 256, 1),
    "ponder:gui/placement_indicator": (16, 256, 4),
}

INVENTORY_TOGGLES = ("ars_nouveau:gui/collapse_inventory", "ars_nouveau:gui/expand_inventory")
PAGE_TURNS = {
    f"ars_nouveau:gui/documentation/doc_button_next_page_{direction}{state}": direction
    for direction in ("left", "right") for state in ("", "_hover")
}

CONFIRM = {
    "create:gui/assemble": [(167, 154)],
    "create:gui/curiosities": [(201, 79), (155, 208)],
    "create:gui/curiosities_2": [(146, 85), (146, 194)],
    "create:gui/display_link": [(202, 138), (220, 230)],
    "create:gui/sequencer": [(140, 137)],
    "create:gui/threshold_switch": [(149, 79)],
    "railways:gui/bogeymenu": [(246, 160)],
}


def variants():
    # All button states occupy independent cells. A duplicate disabled image would hide the current mode.
    vertical = (17, 11, 2, 3)
    horizontal = (11, 17, 2, 3)
    dual = (20, 20, 2, 3)
    grids = {
        "bigreactors:gui/multiblock/charging": (64, 64, 1, 5),
        "createpropulsion:gui/icons": (160, 160, 2, 1),
        "easy_villagers:gui/container/arrow_button": (18, 14, 1, 2),
        "itemcollectors:arrow_buttons": vertical,
        "ponder:gui/placement_indicator": (16, 16, 1, 16),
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
        **{key: [] for key in (*INVENTORY_TOGGLES, *PAGE_TURNS)},
        "ars_nouveau:gui/documentation/doc_detail_brewing_stand": [],
        "ars_nouveau:gui/documentation/doc_detail_ring": [],
        "ars_nouveau:gui/documentation/doc_detail_smelting": [],
        "ars_nouveau:gui/documentation/doc_frame_splash_page": [],
        "cobblegengalore:gui/jei/block_generator": [(9, 26, 1, 1), (100, 26, 1, 1)],
        "create:gui/assemble": [],
        "create:gui/curiosities": [(158, 21, 3, 2), (20, 154, 1, 1)],
        "create:gui/curiosities_2": [(x, 33, 1, 2) for x in (11, 35, 59, 83, 118, 142)] + [
            (28, 129, 3, 3), (134, 166, 1, 1)],
        "create:gui/display_link": [(36, 25, 1, 1), (36, 104, 1, 1)],
        "create:gui/sequencer": [],
        "create:gui/threshold_switch": [(23, 23, 1, 1), (23, 47, 1, 1), (12, 79, 1, 1), (3, 156, 1, 1)],
        "create_abyss:gui/pda": [],
        "create_aquatic_ambitions:gui/icons": [],
        "createthrusters:gui/thruster_gui": [(187, 80, 1, 3), (215, 118, 1, 1), *inventory(47, 163)],
        "dashpanels:gui/container/control_link": [(166, 134, 1, 1), (195, 134, 1, 1)],
        "disenchanting_table:gui/container/disenchanting_table": [
            (26, 46, 1, 1), (75, 46, 1, 1), (133, 46, 1, 1), *inventory(7, 83)],
        "enderio:gui/40/widgetsv2": [],
        "enderio:gui/screen/alloy_smelter_alloy": [(54, 37, 1, 1), (79, 27, 1, 1), (103, 37, 1, 1),
                                                 *inventory(7, 125)],
        "evilcraft:gui/potions": [],
        "expandedae:gui/states": [],
        "exposure:gui/camera_attachments": [(12, 41, 1, 1), (146, 14, 1, 1), (146, 42, 1, 1), (146, 70, 1, 1),
                                            *inventory(7, 102)],
        "extremesoundmuffler:gui/sm_gui": [],
        "immersiveengineering:gui/radio_tower": [],
        "integrateddynamics:gui/part_writer": inventory(8, 139),
        "integratedterminals:gui/crafting_plan": [],
        "itemcollectors:filter_screen": filtered,
        "ldlib2:gui/particles": [],
        "let_it_walk:gui/pilot_controls": [(11 + 24 * i, 33, 1, 2) for i in range(4)],
        "modonomicon:gui/book_content": [],
        "not_enough_glyphs:gui/spell_binder": [*binder, *inventory(47, 173)],
        "patchouli:gui/crafting": [],
        "railcraft:gui/item/routing_table_book": [],
        "railways:gui/bogeymenu": [(19, 41, 1, 6)],
        "railways:gui/widgets": [],
        "redstonepen:gui/control_box_gui": [(27, 182, 9, 1)],
        "rootsclassic:gui/tabletaltar": [(63 + 24 * i, 55, 1, 1) for i in range(3)],
        "simplemagnets:demagnetization_coil_screen": [],
        "simplemagnets:filtered_demagnetization_coil_screen": filtered,
        "simplemagnets:screen": [(7, 79, 9, 1), *inventory(31, 113)],
        "sophisticatedcore:gui/gui_controls": [(29, 202, 1, 1), (29, 238, 1, 1)],
        "theurgy:gui/book/cobble_to_salt": [],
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


def check_book_arrow(key, image):
    # Sample the logical size first. A narrow chevron can disappear at GUI scale one.
    inventory = key in INVENTORY_TOGGLES
    logical = image.resize((14, 3 if inventory else 8), Image.Resampling.NEAREST)
    alpha = logical.getchannel("A")
    if inventory:
        top, bottom = (sum(alpha.getpixel((x, y)) > 127 for x in range(4, 10)) for y in (0, 2))
        if min(top, bottom) == 0 or abs(top - bottom) < 2 or (top < bottom) != (key == INVENTORY_TOGGLES[0]):
            raise ValueError(f"{key} is missing a distinct arrowhead at GUI scale one")
    else:
        left, right = (sum(alpha.getpixel((x + start, y)) for y in range(3) for x in range(6))
                       for start in (0, 8))
        if max(left, right) < 2 * min(left, right) or (left > right) != (PAGE_TURNS[key] == "left"):
            raise ValueError(f"{key} has an ambiguous page direction")
    return logical


def check_crops(key, image, scale):
    def crop(x, y, w, h):
        return region(image, scale, x, y, w, h)

    for x, y in CONFIRM.get(key, []):
        cell = crop(x, y, 18, 18)
        colors = cell.getcolors(cell.width * cell.height)
        if not any(green - red >= 30 and green > blue for _, (red, green, blue, _) in colors):
            raise ValueError(f"{key} missing green check mark at {x},{y}")

    if key == "bigreactors:gui/multiblock/charging":
        for y in range(0, 320, 64):
            if crop(22, y + 22, 20, 20).getchannel("A").getbbox():
                raise ValueError("Charge animation covers the item")
    elif key == "railways:gui/widgets":
        check_distinct(key, (crop(x, y, 12, 12) for x in (0, 12, 24) for y in (32, 44)), 6)
    elif key == "railcraft:gui/item/routing_table_book":
        check_distinct(key, (crop(x, y, 23, 11) for x in (3, 26) for y in (194, 207)), 4)
    elif key == "create_aquatic_ambitions:gui/icons":
        check_distinct(key, (crop(x, 16, 16, 16) for x in (0, 16)), 2)
    elif key == "enderio:gui/40/widgetsv2":
        check_distinct(key, (crop(x, 480, 32, 32) for x in (192, 224)), 2)
    elif key == "patchouli:gui/crafting":
        for x in (38, 71):
            for y in (79, 152):
                if not crop(x, y, 9, 9).getchannel("A").getbbox():
                    raise ValueError(f"Missing recipe arrow at {x},{y}")
    elif key == "expandedae:gui/states":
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
    recipes = read_recipes(["guiart", "panels"])
    sheets, controls = panels(), variants()
    keys = sheets.keys() | controls.keys()
    for density in (64, 128):
        slots, cells = 0, 0
        book_arrows = []
        for key in sorted(keys):
            namespace, name = key.split(":")
            path = f"assets/{namespace}/textures/{name}.png"
            image = read_image(options, density, namespace, path)
            if key in DIRECT:
                width, height, factor = DIRECT[key]
                item = {"w": width, "h": height, "scale": factor}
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
            if key in PAGE_TURNS or key in INVENTORY_TOGGLES:
                book_arrows.append(check_book_arrow(key, image))
            check_crops(key, image, scale)
        check_distinct("Ars Nouveau book controls", book_arrows, 6)
        cells += len(book_arrows)
        print(f"{density}x passed {len(keys)} textures, {slots} slot positions and {cells} control states")


if __name__ == "__main__":
    main()
