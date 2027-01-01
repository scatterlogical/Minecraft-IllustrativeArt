"""Check Herbs and Harvest kitchen and field assemblies against the local 1.21.1-24 jar."""
import argparse
from functools import lru_cache
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_pilot import load, mask, require
from kitchen_models import Kitchen
from herbs_service import ROOT, ITEM, collect, support

NAMESPACE = 'herbsandharvest'
JAR = 'herbsandharvest-1.21.1-24.jar'
CROPS = ('corn', 'pea', 'tomato', 'eggplant')
DRINKS = ('apple', 'berry', 'grape', 'lemonade', 'milk', 'orange', 'punch', 'water')


def auto_uv(side, part):
    x, y, z = part['from']
    a, b, c = part['to']
    return {'up': [x, z, a, c], 'down': [x, 16-c, a, 16-z], 'west': [z, 16-b, c, 16-y],
            'east': [16-c, 16-b, 16-z, 16-y], 'north': [16-a, 16-b, 16-x, 16-y], 'south': [x, 16-b, a, 16-y]}[side]


class Harvest(Kitchen):
    def __init__(self, archive, size, render, proof, vanilla):
        super().__init__(NAMESPACE, archive, size, render, proof)
        self.vanilla = vanilla
        self.paths = {path[len(self.prefix + 'textures/block/'):-4] for path in archive.namelist()
                      if path.startswith(self.prefix + 'textures/block/') and path.endswith('.png')}
        self.pairs = 0
        self.rebound = {}
        with ZipFile(render / 'dist' / f'Illustrated-{NAMESPACE}-{size}x.zip') as output:
            for path in output.namelist():
                if path.startswith(ROOT):
                    self.rebound[path[len(ROOT):-5]] = json.loads(output.read(path))

    def output(self, key):
        return self.render / 'png' / str(self.size) / self.prefix / 'textures' / (key + '.png')

    @lru_cache(None)
    def read(self, name, stock=False):
        if name.startswith('vanilla/'):
            file = self.vanilla / 'assets/minecraft/textures/block' / (name[8:] + '.png')
            tile = load(file)
            return tile.crop((0, 0, tile.width, tile.width))
        key = name if name.startswith('item/') else 'block/' + name
        tile = (load(BytesIO(self.archive.read(self.prefix + 'textures/' + key + '.png')))
                if stock else load(self.output(key)))
        return tile.crop((0, 0, tile.width, tile.width))

    @lru_cache(None)
    def silhouette(self, name, stock):
        return mask(self.read(name, stock))

    def bounds(self, name, stock, uv):
        tile = self.silhouette(name, stock)
        x, y, a, b = [round(v * tile.width / 16) for v in uv]
        return tile.crop((min(x, a), min(y, b), max(x, a), max(y, b))).getextrema()

    def service(self):
        geometry = collect(self.archive)
        require(geometry['models'].keys() == self.rebound.keys(), 'Expected 261 placed food overrides')
        sampled = set()
        for key, override in self.rebound.items():
            source, parts = self.resolve(key)
            target = override['textures']
            require(override.get('parent') == self.models[key].get('parent'), key + ' parent changed')
            require(source.keys() == target.keys(), key + ' different slots')
            moved = {slot for slot, value in source.items()
                     if slot != 'particle' and value.startswith(ITEM) and support(value[len(ITEM):])}
            for slot in source:
                if slot in moved:
                    require(target[slot].startswith(self.slot), key + ' item slot still in use')
                else:
                    require(target[slot] == source[slot], key + ' unnecessary slot change')
            for before, after in zip(parts, override['elements'], strict=True):
                for field in ('from', 'to', 'rotation'):
                    require(before.get(field) == after.get(field), key + ' element changed')
                require(before['faces'].keys() == after['faces'].keys(), key + ' face count')
                for side, face in after['faces'].items():
                    old = before['faces'][side]
                    slot = face['texture'].removeprefix('#')
                    if slot not in moved:
                        require(face == old, key + ' unrelated UV changed')
                        continue
                    require(old == dict(face, uv=old['uv']), key + ' texture rotation changed')
                    name = target[slot][len(self.slot):]
                    region = (name, tuple(face['uv']))
                    if region in sampled:
                        continue
                    sampled.add(region)
                    require(self.bounds(name, False, face['uv']) == (255, 255), f'{key} gap on {region}')
        print(self.size, len(self.rebound), 'rebound models,', len(sampled), 'placed map/UV samples')

    def verify_faces(self):
        seen, solid, used = set(), 0, set()
        for key in self.models:
            if key.endswith('_template'):
                continue
            for part, side, face, name in self.faces(key):
                used.add(name)
                uv = face.get('uv') or auto_uv(side, part)
                region = (name, tuple(uv))
                if uv[0] == uv[2] or uv[1] == uv[3] or region in seen:
                    continue
                seen.add(region)
                expected = self.bounds(name, True, uv)
                got = self.bounds(name, False, uv)
                if expected == (255, 255):
                    require(got == expected, f'{key} lost solid region {region}')
                    solid += 1
                elif expected and expected[1]:
                    require(got and got[1], f'{key} lost visible region {region}')
        print(self.size, len(self.models), 'model files,', len(used), 'local block maps on elements,',
              len(seen), 'distinct map/UV pairs,', solid, 'with full coverage')

    def compare(self, name, groups, yaw=-22, elevation=39):
        if not self.proof:
            return
        panels = []
        for keys in groups:
            for stock in (True, False):
                parts = []
                for key in keys.split():
                    if not stock and key in self.rebound:
                        model = self.rebound[key]
                        slots, elements = model['textures'], model['elements']
                    else:
                        slots, elements = self.resolve(key)
                    for element in elements:
                        rendered = {}
                        for side, face in element['faces'].items():
                            path = face['texture']
                            while path.startswith('#'):
                                path = slots[path[1:]]
                            if path.startswith(ITEM):
                                path = self.slot + path.split(':')[1]
                            if self.vanilla and path.removeprefix('minecraft:').startswith('block/'):
                                path = self.slot + 'vanilla/' + path.split('/')[-1]
                            uv = face.get('uv') or auto_uv(side, element)
                            rendered[side] = dict(face, texture=path, uv=uv)
                        parts.append(dict(element, faces=rendered))
                token = 'view/' + keys + (' stock' if stock else ' new')
                self.models[token] = {'elements': parts}
                panels.append(self.project(token, stock, yaw, elevation))
            self.pairs += 1
        self.board('herbs-' + name, panels, 8)

    def kitchen(self):
        self.compare('glasses', ['cup/cup_empty cup/cup_' + juice for juice in DRINKS] +
                     [f'pitcher/pitcher_empty pitcher/liquid/{juice}_{level}' for level in range(1, 5)
                      for juice in DRINKS])
        tools = ['plate/plate', 'plate/delftware_plate', 'plate/holiday_plate', 'crop_basket_base',
                 'churn/butter_churn', 'churn/butter_churn_full', 'churn/butter_churn_inventory',
                 'jars/small/spice_jar_base jars/small/spice_jar_lid',
                 'jars/large/large_jar_base jars/large/large_jar_lid']
        base = 'salt_basin/salt_basin_cutout_layer '
        tools += [base + f'salt_basin/salt_basin_translucent_layer_{i}' for i in (0, 1, 2)]
        kettle = 'cheese_cauldron/cheese_cauldron_hot '
        tools += [kettle + 'cheese_cauldron/cauldron_' + name for name in ['milk', 'cream', 'curdling', 'curds']]
        self.compare('tools', tools)
        self.compare('wedges', sorted(k for k in self.models if k.startswith('cheese/wedges/')))
        self.compare('cellar', sorted(k for k in self.models if k.startswith(('cheese/top/', 'cheese/bottom/'))))
        self.compare('plates', sorted(k for k in self.models if k.startswith('plated_meals/')) +
                     ['board/charcuterie_board'], elevation=58)
        self.compare('roasts', sorted(k for k in self.models if k.startswith('dinner/') and k.endswith(('_8', '_3'))))
        self.compare('stews', ['pot/pot ' + k for k in sorted(self.models)
                               if k.startswith('pot/') and k.endswith(('_2', '_8'))], elevation=61)
        cakes = sorted(k for k in self.models if k.startswith(('dessert/', 'savory_pie/')) and
                       k.endswith(('_pie', '_cake', 'cheesecake', '_8', '_4')))
        self.compare('bakes', cakes[:24])
        self.compare('pies', cakes[24:])
        self.compare('stands', ['display/cake_stand/cake_stand display/cake_stand/' + k
                                for k in ['roll/cinn_8', 'cupcake/yellow_8', 'muffin/apple_8',
                                          'fb_compat/fb_apple_pie', 'fb_compat/fb_chocolate_pie',
                                          'fb_compat/fb_sb_cheesecake']])
        self.compare('trees', [f'tree/cinnamon_{half}_{i}' for i in range(4) for half in ['top', 'bottom']] +
                     ['tree/cinnamon_sapling'] + sorted(k for k in self.models if '_fruit_leaves_age_' in k))
        self.compare('desserts', sorted(k for k in self.models
                                        if k.startswith('display/') and k.endswith('_8')
                                        and any(s in k for s in ['/cupcake/', '/muffin/', '/roll/'])))
        self.compare('sharing', ['board/charcuterie_board_' + str(i) for i in range(1, 8)] +
                     [f'dinner/beef/beef_{i}' for i in range(1, 9)], yaw=56, elevation=56)
        self.compare('other', sorted(k for k in self.models if k.startswith('display/') and k.endswith('_8')
                                     and any(s in k for s in ['/cookie/', '/fd_compat/'])))
        self.compare('recheck', ['board/charcuterie_board', 'plated_meals/charcuterie',
                                 'cheese/wedges/cheddar_4', 'dinner/beef/beef_3'], yaw=-45, elevation=20)
        print('Projected', self.pairs, 'stock/new pairs')

    def inventory(self):
        rows = {row['key'][6:]: row for row in json.loads((self.render / 'catalog.json').read_text())
                if row['ns'] == NAMESPACE and row['key'].startswith('block/')}
        require(rows.keys() == self.paths and len(rows) == 527, 'Block inventory')
        animations = []
        large = []
        for name, row in rows.items():
            path = 'block/' + name
            result = load(self.output(path))
            original = load(BytesIO(self.archive.read(self.prefix + 'textures/' + path + '.png')))
            file = self.prefix + 'textures/' + path + '.png.mcmeta'
            meta = json.loads(self.archive.read(file)) if file in self.archive.namelist() else {}
            small_quad = name.endswith(('_label', '_block'))
            width = self.size if small_quad else self.size * original.width // 16
            if name == 'dessert/wrapper':
                width = self.size * 2
            count = original.height // original.width
            require((width, count * width) == result.size, 'Map resolution ' + path)
            require(meta == (row.get('mcmeta') or {}), 'Timing ' + path)
            if count > 1:
                frames = [result.crop((0, i * width, width, (i + 1) * width)) for i in range(count)]
                require(len({f.tobytes() for f in frames}) == count, 'Static frames ' + path)
                animations.extend(frames)
            if width > self.size:
                large.append(result)
        require(len(animations) == 188, 'Animation frame count')
        self.board('herbs-atlas', large, 3)
        for i in range(0, len(animations), 100):
            self.board('herbs-loop-' + str(i), animations[i:i+100], 10)

    def fields(self):
        columns = []
        size = self.size
        for name in CROPS:
            for age in range(3, 8):
                key = name + '_crop_stage'
                lower, upper = self.read(key + str(age)), self.read(key + str(age + 5))
                top = mask(lower).crop((0, 0, size, 1))
                bottom = mask(upper).crop((0, size-1, size, size))
                require(ImageChops.darker(top, bottom).getbbox(), f'{key}{age} disconnected')
                column = Image.new('RGBA', (size, size * 2))
                column.paste(upper)
                column.paste(lower, (0, size))
                columns.append(column)
        self.board('herbs-columns', columns, 5)
        tiled = []
        for path in ['basket/basketweave', 'basket/basketweave2', 'fruit_leaves', 'leaves/oak_leaves',
                     'tree/cinnamon/cinnamon_top', 'tree/cinnamon/cinnamon_bark',
                     'tree/cinnamon/stripped_cinnamon_bark',
                     'grape_vine', 'grape_vine_full', 'salt_basin/water_still', 'salt_basin/water_still_light',
                     'chopped_basil_block']:
            quad = Image.new('RGBA', (size * 2, size * 2))
            for x in (0, size):
                for y in (0, size):
                    quad.paste(self.read(path), (x, y))
            tiled.append(quad)
        self.board('herbs-repeats', tiled, 4)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--proof', type=Path)
    parser.add_argument('--vanilla', type=Path)
    args = parser.parse_args()
    if args.proof:
        args.proof.mkdir(parents=True, exist_ok=True)
    with ZipFile(args.mods / JAR) as archive:
        for size in (128, 64):
            run = Harvest(archive, size, args.render, args.proof, args.vanilla)
            run.inventory()
            run.verify_faces()
            run.service()
            run.fields()
            if args.proof:
                run.kitchen()
