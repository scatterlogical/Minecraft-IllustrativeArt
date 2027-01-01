"""Check Cooking for Blockheads model bindings and render stock/new pairs for the kitchen appliances."""
import argparse
from copy import deepcopy
from functools import lru_cache
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_pilot import load, mask, require
from kitchen_models import Kitchen

COLORS = ('white orange magenta light_blue yellow lime pink gray light_gray cyan purple '
          'blue brown green red black').split()
GLASS = {'milk_glass', 'milk_glass_top', 'milk_jar', 'cow_jar'}
LOOSE = {'cow', 'milk_lid', 'milk_glass', 'milk_glass_top', 'counter_top', 'counter_side',
         'cooking_table_front', 'cooking_table_side', 'toaster'}


def linked_models(data):
    if isinstance(data, list):
        for entry in data:
            yield from linked_models(entry)
    elif isinstance(data, dict):
        if 'model' in data:
            yield data['model']
        else:
            for entry in data.values():
                yield from linked_models(entry)


class Appliances(Kitchen):
    def __init__(self, archive, size, render, proof, vanilla):
        super().__init__('cookingforblockheads', archive, size, render, proof)
        self.vanilla = vanilla
        self.models = {}
        source = {name[len(self.prefix + 'models/'):-5]: json.loads(archive.read(name))
                  for name in archive.namelist() if name.startswith(self.prefix + 'models/') and name.endswith('.json')}
        namespace = self.slot[:-6]

        @lru_cache(None)
        def inherit(key):
            obj = source[key]
            parent = obj.get('parent', '')
            slots, parts = inherit(parent[len(namespace):]) if parent.startswith(namespace) else ({}, [])
            return {**slots, **obj.get('textures', {})}, obj.get('elements', parts)

        # Resolve only the concrete models. Several unbound parents specify nonexistent undyed placeholders.
        concrete = set()
        for name in archive.namelist():
            if not name.startswith(self.prefix + 'blockstates/') or not name.endswith('.json'):
                continue
            for link in linked_models(json.loads(archive.read(name))):
                if link.startswith(namespace):
                    concrete.add(link[len(namespace):])
        for color in COLORS:
            prefix = 'block/' + color + '_'
            for component in ('oven_door', 'oven_door_active', 'oven_door_handle'):
                concrete.add(prefix + component)
            for size_name in ('door', 'large_door_upper', 'large_door_lower'):
                for side in ('', '_flipped'):
                    concrete.add(prefix + 'fridge_' + size_name + side)
            for cabinet in ('cabinet_door', 'counter_door'):
                for side in ('', '_flipped'):
                    concrete.update({prefix + cabinet + side, 'block/' + cabinet + side})
            concrete.update({'item/' + color + '_' + item for item in ('oven', 'fridge', 'counter', 'cabinet')})
        concrete.update({'block/milk_jar_liquid', 'block/cow_jar_liquid', 'block/sink_liquid', 'item/cow_jar',
                         'item/cabinet', 'item/counter'})
        for key in sorted(concrete):
            slots, parts = inherit(key)
            self.models[key] = {'textures': slots, 'elements': parts}
        used = {name for model in self.models for _, _, _, name in self.faces(model)}
        all_paths = {p[len(self.prefix + 'textures/block/'):-4] for p in archive.namelist()
                     if p.startswith(self.prefix + 'textures/block/') and p.endswith('.png')}
        require(all_paths - used == LOOSE and not used - all_paths, f'Binding changes {used ^ all_paths}')
        print(size, len(self.models), 'models and', len(used), 'referenced maps')

    @lru_cache(None)
    def read(self, name, stock=False):
        if name.startswith('external/'):
            filename = name.split('/')[1]
            image = load(self.vanilla / 'assets/minecraft/textures/block' / (filename + '.png'))
            return image.resize((self.size, self.size), Image.Resampling.NEAREST)
        if stock and name == 'cow_jar':
            image = load(BytesIO(self.archive.read(self.prefix + 'textures/block/cow_jar.png')))
            return image.resize((self.size * 4, self.size * 4), Image.Resampling.NEAREST)
        return super().read(name, stock)

    def assembly(self, layers, yaw=-21, elevation=29):
        # The handle renderer moves its model one block towards the player after pivoting the oven door.
        parts = []
        for element in layers:
            name, dz, angle, level = element if isinstance(element, tuple) else (element, 0, 0, 1)
            slots, elements = self.resolve(name)
            for part in deepcopy(elements):
                for end in ('from', 'to'):
                    part[end][2] += dz
                    part[end][1] *= level
                if angle:
                    part['rotation'] = {'axis': 'x', 'angle': angle, 'origin': [0, 0, 0]}
                for face in part['faces'].values():
                    texture = face['texture']
                    while texture.startswith('#'):
                        texture = slots[texture[1:]]
                    if self.vanilla and texture.removeprefix('minecraft:').startswith('block/'):
                        texture = self.slot + 'external/' + texture.split('/')[-1]
                    face['texture'] = texture
                parts.append(part)
        key = 'review/' + str(len(self.models))
        self.models[key] = {'elements': parts}
        return [self.project(key, stock, yaw, elevation) for stock in (True, False)]


def verify(kitchen):
    size = kitchen.size
    kitchen.verify(183)
    prefix = kitchen.prefix + 'textures/block/'
    for name in kitchen.archive.namelist():
        if not name.startswith(prefix) or not name.endswith('.png'):
            continue
        path = name[len(prefix):-4]
        original, new = (kitchen.read(path, source) for source in (True, False))
        if path not in GLASS:
            require(mask(original).tobytes() == mask(new).tobytes(), 'Changed silhouette ' + path)
        else:
            # Through-glass visibility on the sides of the two actual jars, ignoring the lid and neck.
            if path.endswith('_jar'):
                box = (0, 0, size * 3 // 4, size * 7 // 8)
                window = mask(new).crop(box)
                ratio = window.histogram()[0] / (window.width * window.height)
                require(0.4 < ratio < 0.79, 'Jar contents hidden or unsupported ' + path)

    ranges, cold, floors = [], [], []
    for color in COLORS:
        oven = 'block/' + color + '_oven'
        fridge = 'block/' + color + '_fridge'
        front = color + '_oven_front'
        off = kitchen.read(front)
        on = kitchen.read(front + '_active')
        zone = (size // 16, size // 16, size * 15 // 16, size)
        change = ImageChops.difference(off, on).crop(zone).convert('RGB').getbbox()
        require(change == (size // 8, size * 6 // 16, size * 12 // 16, size * 13 // 16), 'Oven change ' + color)
        # Static selectors in the pinned blockstates are inverted. The door is a separate entity render.
        for power in (False, True):
            frame = oven if power else oven + '_active'
            door = oven + '_door_active' if power else oven + '_door'
            ranges.extend(kitchen.assembly([frame, door, (oven + '_door_handle', -16, 0, 1)]))
        cold.extend(kitchen.assembly([fridge, fridge + '_door']))
        floor = kitchen.read(color + '_kitchen_floor')
        tiled = Image.new('RGBA', (size * 2, size * 2))
        for x in (0, size):
            for y in (0, size):
                tiled.paste(floor, (x, y))
        floors.append(tiled)
    kitchen.board('kitchen-ovens', ranges, 8)
    kitchen.board('kitchen-fridges', cold, 8)
    kitchen.board('kitchen-floors', floors, 4)

    pictures = []
    for name in ['block/toaster', 'block/toaster_active', 'block/cutting_board', 'block/tool_rack',
                 'block/spice_rack', 'block/cooking_table', 'block/sink', 'block/sink_flipped']:
        pictures.extend(kitchen.assembly([name], -32, 69 if 'cutting' in name or 'sink' in name else 32))
    for level in (0, 0.47, 1):
        layers = ['block/milk_jar']
        if level:
            layers.append(('block/milk_jar_liquid', 0, 0, level))
        pictures.extend(kitchen.assembly(layers))
    pictures.extend(kitchen.assembly(['item/cow_jar'], -19, 14))
    for cabinet in ('cabinet', 'counter'):
        for flip in ('', '_flipped'):
            name = 'block/' + cabinet
            pictures.extend(kitchen.assembly([name, name + '_door' + flip]))
    kitchen.board('kitchen-tools', pictures, 8)

    details = []
    for key in ['block/toaster', 'block/toaster_active', 'block/cutting_board', 'item/cow_jar']:
        angle = (86, 5) if 'toaster' in key else (0, 90) if 'cutting' in key else (0, 0)
        details.extend(kitchen.assembly([key], *angle))
    kitchen.board('kitchen-details', details, 8)

    opened = []
    for name in ['block/red_oven', 'block/green_fridge', 'block/green_fridge_large_lower',
                 'block/green_fridge_large_upper']:
        opened.extend(kitchen.assembly([name]))
    oven = 'block/white_oven'
    for angle in (0, -27):
        layers = [oven, (oven + '_door', 0, angle, 1), (oven + '_door_handle', -16, angle, 1)]
        opened.extend(kitchen.assembly(layers, -15, 12))
    for suffix in ('', '_flipped'):
        fridge = 'block/blue_fridge'
        opened.extend(kitchen.assembly([fridge, fridge + '_door' + suffix]))
    kitchen.board('kitchen-open', opened, 8)
    tall = []
    for suffix in ('', '_flipped'):
        for color in ('white', 'red'):
            prefix = f'block/{color}_fridge_large_'
            layers = [[prefix + part, prefix + 'door_' + part + suffix] for part in ('upper', 'lower')]
            for pair in zip(*(kitchen.assembly(layer, 0, 0) for layer in layers)):
                stack = Image.new('RGBA', (size * 3 // 2, size * 5 // 2))
                for i, half in enumerate(pair):
                    stack.alpha_composite(half, (0, size * i))
                tall.append(stack)
    kitchen.board('kitchen-stacks', tall, 8)
    kitchen.board('kitchen-atlases', [kitchen.read(name) for name in ('cow', 'cutting_board', 'milk_jar')], 3)
    kitchen.board('kitchen-calf', [kitchen.read('cow_jar')], 1)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--proof', type=Path)
    parser.add_argument('--vanilla', type=Path, help='optional extracted vanilla art for external model faces')
    args = parser.parse_args()
    if args.proof:
        args.proof.mkdir(parents=True, exist_ok=True)
    with ZipFile(args.mods / 'cookingforblockheads-neoforge-1.21.1-21.1.24.jar') as archive:
        for resolution in (128, 64):
            verify(Appliances(archive, resolution, args.render, args.proof, args.vanilla))
