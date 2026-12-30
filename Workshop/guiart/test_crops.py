"""Check native menu UVs, including embedded mod, JEI and legacy sheets. Requires Pillow.

Run with a combined release directory, or add --packs for individual ZIPs. Coordinates are
logical pixels measured in the pinned source menus, independent of the rendering recipes.
"""

import argparse
from collections import defaultdict
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageStat


def cases():
    grids = defaultdict(list)
    controls = defaultdict(list)
    dimensions = {}
    holes = defaultdict(list)

    def add(key, *regions, slots=(), size=(256, 256), clear=()):
        if key in dimensions:
            raise ValueError(f'Duplicate crop test {key}')
        dimensions[key] = size
        controls[key].extend(regions)
        grids[key].extend(slots)
        holes[key].extend(clear)

    def inventory(y, x=7):
        return [(x, y, 9, 3), (x, y + 58, 9, 1)]

    add('ae2:guis/exp_pattern_provider', slots=[(7, 41, 9, 8), (7, 198, 9, 1), *inventory(232)], size=(512, 512))
    add('ae2:guis/precise_storage_bus', slots=[(7, 31, 9, 2), *inventory(171)])
    linked = [(x, y) for x in (36, 119) for y in (43, 71, 99, 127)]
    add('ae2:guis/wireless_hub', (178, 3, 12, 10), slots=[*linked, *inventory(168)])
    add('ae2:guis/assembler_matrix', (7, 17, 64, 12), (178, 30, 6, 72), (0, 203, 160, 34),
        slots=[(7, 30, 9, 4), *inventory(116)])
    add('ae2:guis/crystal_assembler', (80, 42, 41, 12), (125, 35, 26, 26), (176, 0, 6, 18),
        slots=[(25, 21, 3, 3), (80, 57), *inventory(98)])
    add('ae2:guis/circuit_cutter', (64, 39, 36, 12), (104, 32, 26, 26), (176, 0, 6, 18),
        slots=[(45, 36), *inventory(87)])
    add('ae2:guis/csb_bridge', slots=inventory(101))
    add('ae2:guis/exp_pattern', (178, 17, 6, 54), (7, 85, 131, 68), (143, 129, 24, 24),
        slots=[(7, 17, 9, 3), (146, 85), *inventory(166)])
    add('ae2:guis/framing_saw_pattern', (89, 26, 30, 12), slots=[(51, 14), (33, 33, 3, 1), (123, 24)])
    add('ae2:guis/network_analyser', *((x, y, 10, 17) for x in (37, 105) for y in (18, 46)),
        *((197, y, 27, 11) for y in range(21, 127, 21)), (145, 141, 67, 19))
    add('ae2:guis/tick_analyser', (87, 21, 34, 11), (15, 98, 56, 19), (136, 98, 56, 19))
    add('ae2:guis/pattern_config', (11, 25, 5, 78), slots=[(176, 0)])
    add('ae2:guis/quantum_armor_style_config', slots=[(102, 23, 1, 4)])
    for name, w, h in [('output_direction', 79, 78), ('quantum_armor_setting_config', 99, 78),
                       ('config_modifier', 191, 60), ('set_output_sides', 93, 92), ('void_cell', 121, 60)]:
        add(f'ae2:guis/{name}', (0, 0, w, h), clear=[(w + 1, 0, 2, h), (0, h + 1, w, 2)])
    add('ae2:wtlib/guis/crafting', (152, 44, 10, 12), (25, 14, 47, 72),
        slots=[(7, 14, 1, 4), (72, 68), (95, 23, 3, 3), (164, 41), *inventory(99)])
    icons = [(x, y, 16, 16) for x in (0, 16, 32) for y in (0, 16, 32)]
    add('ae2:wtlib/guis/icons', *icons, *((112, y, 16, 16) for y in range(0, 80, 16)),
        slots=[(48, 67, 1, 3), (77, 67, 1, 3)], size=(128, 128))
    add('ae2:wtlib/guis/magnet', slots=[(7, 21, 9, 3), (7, 102, 9, 3), *inventory(171)])
    add('ae2:wtlib/guis/trash', slots=[(7, 17, 9, 3), *inventory(84)])
    add('ae2:xei/crystal_fixer', (21, 23, 16, 8), (77, 23, 16, 8), slots=[(0, 18), (96, 18)])
    for n in range(4):
        add(f'ae2importexportcard:gui/upgrade_{n}', (2, 55 + 18 * n, 14, 14),
            slots=[(22, 28, 9, n + 2), *inventory(78 + 18 * n, 22), (1, 69 + 18 * n, 1, 4)])
    add('exposure:gui/album', (314, 65, 118, 33), (446, 0, 28, 27), slots=[(176, 188), *inventory(205)],
        size=(512, 512), clear=[(200, 195, 100, 60)])
    add('extendedae:guis/nicons', *((x, 0, 16, 16) for x in range(0, 64, 16)), (48, 32, 6, 11), size=(64, 64))
    add('polylib:gui_sheet', (150, 18, 23, 16), (174, 18, 23, 16), (228, 18, 22, 56), slots=[(150, 0)])
    add('stevescarts:gui/gui_sheet', (150, 18, 22, 15), (150, 34, 22, 10), (27, 150, 15, 67), slots=[(150, 0)])
    for suffix, height in [('', 166), ('_tall', 186)]:
        add('oritech:gui/modular/gui_base' + suffix, slots=inventory(height - 83), size=(176, height))
    for suffix in ('', '_souls'):
        add('oritech:gui/modular/machine_gui_components' + suffix, (0, 0, 24, 96), (24, 0, 24, 96),
            (48, 0, 14, 50), size=(98, 96), clear=[(49, 51, 48, 44), (51, 9, 8, 2)])
    add('modern_industrialization:gui/container/slot_atlas', (245, 233, 10, 10), (245, 245, 10, 10),
        slots=[(36, 0), (225, 236)])
    add('enderio:gui/sprites/widget/energy_bar_error', (0, 0, 18, 8), size=(18, 52))
    add('enderio:gui/sprites/widget/energy_bar_fill', (0, 0, 18, 52), size=(18, 52))
    for suffix, y in [('', 103), ('_keys', 171)]:
        add('simulated:gui/linked_typewriter/linked_typewriter' + suffix, (0, 0, 238, 15), (6, 19, 226, y - 29),
            slots=[(x, y) for x in (8, 184, 213)])
    add('simulated:gui/linked_remote', (82, 87, 18, 18), (16, 112, 9, 40), slots=[(48, 34, 1, 2)])
    add('simulated:gui/steering_wheel', (8, 10, 207, 20), (8, 122, 207, 20), (224, 0, 9, 18))
    add('aeroworks:gui/mechanical_servo', *((x, y, w, 18) for y in (125, 148) for x, w in [(25, 18), (50, 39)]))
    add('aeroworks:gui/controls/module', (226, 129, 18, 18), (6, 160, 54, 18), (6, 191, 54, 18),
        slots=[(164, y, 2, 1) for y in (160, 191, 213)] + [(211, 160), (135, 202), (211, 202)])
    add('theurgy:gui/widgets', (0, 0, 18, 18), (25, 52, 18, 10), (0, 155, 22, 22), (22, 155, 22, 22),
        (1, 185, 180, 6), (0, 230, 256, 16), clear=[(27, 30, 32, 12)])
    add('create_submarine:gui/industrial_alarm', (8, 20, 184, 19), *((124, y, 68, 18) for y in range(42, 109, 22)))
    add('create_high_seas:gui/engine_throttle', (4, 9, 56, 14), (0, 31, 161, 11), (54, 44, 60, 20))
    add('mffs:gui/components', (40, 0, 14, 49), (55, 12, 105, 9), (55, 23, 105, 9),
        *((2, y, 14, 14) for y in range(56, 183, 18)), slots=[(0, 0)])
    add('pneumaticcraft:gui/gui_amadron_add_trade', slots=[(36, 89), (125, 89)])
    for name, offset in [('fluid_mixer', 20), ('thermopneumatic_processing_plant', 0)]:
        add('pneumaticcraft:gui/gui_' + name, (12, 18, 18, 66), (78 + offset, 18, 18, 66), (176, 6, 48, 16),
            slots=[(52 + offset, 66), (97, 105, 4, 1), *inventory(129)])
    add('pneumaticcraft:gui/jei/gui_jei_etching_tank', (83, 2, 43, 38), slots=[(0, 12), (65, 0), (65, 24)])
    add('pneumaticcraft:gui/jei/gui_jei_memory_essence', (5, 25, 33, 27), slots=[(53, 28), (75, 28), (111, 28)])
    add('pneumaticcraft:gui/jei/gui_jei_spawner_extraction', (55, 20, 11, 12), (35, 34, 17, 15), (70, 34, 17, 15),
        slots=[(17, 33), (87, 33)])
    add('pneumaticcraft:gui/jei/gui_jei_misc_recipes', (23, 1, 36, 15), (83, 0, 36, 16), slots=[(0, 0), (64, 0)])
    add('hostilenetworks:jei/loot_fabricator', (9, 7, 16, 16), (34, 12, 35, 6), (0, 30, 35, 6))
    add('hostilenetworks:jei/sim_chamber', (3, 3, 18, 18), (52, 9, 35, 6), (65, 25, 18, 18), (0, 43, 35, 6))
    add('mysticalagriculture:jei/crux', (25, 20, 22, 15), (54, 15, 26, 26), slots=[(0, 0, 1, 3)])
    add('mysticalagriculture:jei/enchanter', (45, 7, 12, 12), (88, 5, 22, 15), slots=[(0, 4), (22, 4), (62, 4)])
    add('mysticalagriculture:jei/infusion', (28, 28, 26, 26), (118, 28, 26, 26), (89, 33, 22, 15),
        slots=[(32, 0), (6, 6), (58, 6), (0, 32), (64, 32), (6, 58), (58, 58), (32, 63)])
    for name, dx in [('reprocessor', 0), ('soul_extractor', 22), ('soulium_spawner', 0)]:
        add('mysticalagriculture:jei/' + name, (25 + dx, 5, 22, 15), (85 + dx, 0, 24, 17),
            slots=[(0, 4)] + ([(22, 4)] if dx else []))
    add('mysticalautomation:jei/farmer', (26, 23, 22, 15), slots=[(0, 0), (0, 22), (0, 44), (56, 4, 3, 3)])
    # Pinned ChunkLoaderMenu and TurretMenu supply player slot coordinates including one inset pixel.
    add('immersiveengineering:gui/chunk_loader', (155, 93, 11, 51), (6, 52, 100, 86),
        slots=[(123, 93), *inventory(159)])
    add('immersiveengineering:gui/sprites/turret/tank_background', (7, 8, 64, 76), (156, 14, 11, 50),
        slots=inventory(108))
    add('immersiveengineering:gui/machine_interface', (0, 0, 23, 186), (25, 0, 16, 186),
        (43, 0, 41, 186), (112, 80, 144, 106), clear=[(23, 0, 2, 186), (41, 0, 2, 186)])

    # CTCreateScreenHelper, ShipDockScreen, ContraptionNetworkLinkerScreen and Create's schedule UVs.
    base = 'createthrusters:gui/'
    frequencies = [(x, y) for x in (64, 88, 149, 173) for y in (83, 102)]
    for name in ('aileron_bearing_gui', 'aileron_bearing_gui_backup'):
        add(base + name, (59, 49, 52, 10), (144, 49, 52, 10), slots=[*frequencies, *inventory(163, 47)])
    add(base + 'bi_directional_gearshift_gui', *((x, 48, 13, 13) for x in (63, 94, 148, 179)),
        slots=[*frequencies, *inventory(163, 47)])
    add(base + 'linker_gui', (238, 238, 18, 18), (85, 242, 91, 2), (0, 240, 13, 13), (16, 240, 13, 13),
        (231, 102, 21, 18), (231, 120, 21, 19), (231, 139, 21, 18), clear=[(29, 240, 47, 13)])
    add(base + 'ship_port_gui', (0, 240, 16, 16), (16, 240, 16, 16), (198, 199, 23, 22),
        *((55, y, 146, 30) for y in (79, 117, 155)))
    add(base + 'shipping_schedule', (214, 196, 18, 18), (185, 239, 21, 16), (171, 239, 13, 16),
        *((x, y, 12, 12) for x in (51, 65) for y in (230, 243)), slots=[(21, 196)])
    for name in ('ship_dock', 'shipping_schedule_2'):
        add(base + name, (55, 25, 145, 17), (55, 47, 32, 18), (0, 91, 18, 18), (167, 214, 18, 18))
    add(base + 'sprite_map', (69, 5, 224, 21), (77, 33, 208, 20), (77, 61, 208, 16), (37, 141, 256, 3),
        (236, 219, 57, 105), (9, 90, 14, 14), (38, 90, 1, 14), (56, 90, 15, 14),
        *((x, 177, 14, 14) for x in (80, 101, 122)), slots=inventory(234, 15), size=(298, 328))
    add(base + 'sprites', (56, 18, 39, 10), (112, 91, 65, 11), (114, 17, 9, 9), (28, 58, 9, 56),
        (13, 127, 52, 5), (156, 50, 11, 11), (171, 51, 9, 10), (185, 56, 9, 5), (200, 54, 11, 5),
        *((x, y, 17, 6) for x in (8, 26) for y in (2, 9, 16, 23, 30)))
    add(base + 'vector_bearing', (18, 21, 25, 5), (5, 30, 38, 5), (5, 39, 38, 5), (16, 65, 15, 10),
        (220, 46, 17, 10), *((224, y, 22 if y < 152 else 28, 5) for y in range(128, 169, 8)),
        (49, 54, 26, 5), (149, 53, 43, 5), (144, 135, 56, 13),
        *((x, y, 9, 5) for x, y in [(108, 61), (108, 139), (63, 99), (147, 99)]),
        slots=[*inventory(169, 47), *((x, y) for x in (89, 119) for y in (53, 133)),
               *((x, y) for x in (60, 144) for y in (78, 108))])
    return {k: (dimensions[k], controls[k], grids[k], holes[k]) for k in dimensions}


def check_slot(tile):
    if tile.crop((1, 1, 17, 17)).getchannel('A').getextrema()[0] < 192:
        return False
    gray = tile.convert('L')
    inside = ImageStat.Stat(gray.crop((5, 5, 13, 13))).mean[0]
    for _ in range(4):
        edge = [ImageStat.Stat(gray.crop((3, y, 15, y + 1))).mean[0] for y in range(3)]
        if max(abs(value - inside) for value in edge) < 6:
            return False
        gray = gray.transpose(Image.Transpose.ROTATE_90)
    return True


def verify(data, key, spec):
    dimensions, controls, grids, holes = spec
    with Image.open(BytesIO(data)) as image:
        w, h = dimensions
        if image.width * h != image.height * w or image.width % w:
            raise ValueError(f'{key} wrong canvas {image.size} for native {dimensions}')
        native = image.convert('RGBA').resize(dimensions, Image.Resampling.NEAREST)
    for x, y, width, height in controls:
        area = native.crop((x, y, x + width, y + height)).convert('RGBa')
        if area.getchannel('a').getextrema()[1] < 48 or max(ImageStat.Stat(area).stddev) < 4:
            raise ValueError(f'{key} empty or flat control at {(x, y, width, height)}')
    for x, y, width, height in holes:
        if native.getchannel('A').crop((x, y, x + width, y + height)).getextrema()[1] > 32:
            raise ValueError(f'{key} covered transparent window at {(x, y, width, height)}')
    if key == 'createthrusters:gui/sprites':
        # The slider separately samples the two handles and the one-pixel-wide fill.
        for x in (66, 69, 72):
            if native.getchannel('A').crop((x, 128, x + 1, 131)).getextrema()[0] < 192:
                raise ValueError(f'{key} empty slider strip at {x}')
    states = {
        'createthrusters:gui/linker_gui': [(0, 240), (16, 240)],
        'createthrusters:gui/ship_port_gui': [(0, 240), (16, 240)],
        'createthrusters:gui/sprites': [(x, y) for x in (8, 26) for y in (2, 9, 16, 23, 30)],
        'createthrusters:gui/vector_bearing': [(224, y) for y in range(128, 169, 8)],
    }
    if key in states:
        w, h = (17, 6) if key.endswith('/sprites') else (22, 5) if key.endswith('/vector_bearing') else (13, 13)
        cells = {native.crop((x, y, x + w, y + h)).tobytes() for x, y in states[key]}
        if len(cells) != len(states[key]):
            raise ValueError(f'{key} collapsed control states')
    total = 0
    for grid in grids:
        x, y, columns, rows = grid if len(grid) == 4 else (*grid, 1, 1)
        for j in range(rows):
            for i in range(columns):
                left, top = x + i * 18, y + j * 18
                if not check_slot(native.crop((left, top, left + 18, top + 18))):
                    raise ValueError(f'{key} missing slot edge at {(left, top)}')
                total += 1
    return total


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('release', type=Path, nargs='?', default=Path(__file__).resolve().parents[2] / 'out/all')
    parser.add_argument('--packs', action='store_true', help='Read the standalone ZIPs')
    args = parser.parse_args()
    grouped = defaultdict(dict)
    for key, spec in cases().items():
        grouped[key.partition(':')[0]][key] = spec
    for size in (64, 128):
        total = 0
        for namespace, tests in grouped.items():
            path = args.release / f'Illustrated-All-{size}x.zip'
            if args.packs:
                path = args.release / f'{size}x/Illustrated-{namespace}-{size}x.zip'
            with ZipFile(path) as archive:
                for key, spec in tests.items():
                    raw = archive.read('assets/' + key.replace(':', '/textures/') + '.png')
                    total += verify(raw, key, spec)
        print(f'{size}x checked {len(cases())} sheets, {total} slot borders across {len(grouped)} packs')


if __name__ == '__main__':
    main()
