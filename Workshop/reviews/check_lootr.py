"""Verify the placed Lootr texture selectors, atlas masks and model probes in both standalone exports."""
from copy import deepcopy
from io import BytesIO
import argparse
import json
from math import radians
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

from check_pilot import load, mask, require
from monument_models import Box, Model, project
from placed_models import Placed, reference, single_chest

JAR = 'lootr-neoforge-1.21.1-1.11.38.127.jar'
SHA = '5c74de4709d1c13b25880fdd241a89d5d9f331346d20edc76f80ccd4d99dc66c'


def shell(progress):
    # ShulkerModel base and lid. LootrShulkerBlockRenderer adds eight units of travel and 270 degrees.
    model = Model.__new__(Model)
    model.extent = (64, 64)
    model.parent = {}
    model.offset = {'base': (0, 0, 0), 'lid': (0, -8*progress, 0)}
    model.rotation = {'lid': (0, radians(270)*progress, 0)}
    model.boxes = [
        Box('base', (0, 28), (-8, -8, -8, 16, 8, 16, 0), False),
        Box('lid', (0, 0), (-8, -16, -8, 16, 12, 16, 0), False)]
    return model


def sherds():
    # LootrDecoratedPotRenderer.createBodyLayer, with Y down after the renderer scale.
    model = Model.__new__(Model)
    model.extent = (64, 32)
    model.parent = {}
    model.offset = {'angled': (3.5, -3.5, 1.5), 'upper': (-1, -1.5, 0.5), 'lower': (-1.5, -0.5, -1.5),
                    'open': (-1.75, -5, 0)}
    model.rotation = {'angled': (0, 0, 0.829), 'upper': (0, 0.1309, 0), 'lower': (0, -0.3054, 0),
                      'open': (0, -0.1309, -0.0873)}
    model.boxes = [
        Box('angled', (17, 21), (-0.5, -0.5, -4.5, 5, 1, 6, 0), False),
        Box('upper', (14, 19), (-4.5, -0.5, -4.5, 9, 1, 8, 0), False),
        Box('lower', (4, 16), (-4.5, -0.5, -3.5, 10, 1, 11, 0), False),
        Box('open', (0, 0), (-4, -0.5, -4, 8, 3, 8, 0), False),
        Box('open', (0, 5), (-2.8257, 2.4924, -3, 6, 1, 6, 0), False)]
    return model


class Loot(Placed):
    def inspect(self, vanilla):
        slots = {}
        for name in ('chests', 'shulker_boxes', 'decorated_pot', 'blocks'):
            atlas = json.loads(self.archive.read('assets/minecraft/atlases/'+name+'.json'))
            slots[name] = {s['resource'][6:] for s in atlas['sources'] if s['resource'].startswith('lootr:')}
        extras = slots['chests'] | slots['shulker_boxes'] | slots['decorated_pot']
        require(len(extras) == 15 and slots['blocks'] == {'chest_opened'}, 'Atlas selection')
        self.inventory(20, extras)
        require(not self.timelines, 'Unexpected animated map')
        for key in extras:
            source, target = self.sprites[key]
            require(mask(source).resize(target.size, 0).tobytes() == mask(target).tobytes(), key+' changed mask')
        self.entities(slots)
        self.bindings(vanilla)
        self.pots(vanilla)
        self.prepare(vanilla)
        self.check_regions()
        self.barrels()
        self.pairs('trophy', ['trophy'], (23, 156, -55))
        self.pairs('frames', ['item_frame', 'item_frame_open'], (0, 148))
        self.pairs('pot', ['normal_pot', 'custom_pot'])
        self.terrain(vanilla)

    def entities(self, slots):
        for style in ['', 'old_']:
            views = []
            for trap in ['', '_trapped']:
                for opened in ['', '_opened']:
                    key = style+'chest'+trap+opened
                    require(key in slots['chests'], key)
                    for net in self.sprites[key]:
                        views.extend(single_chest(net, self.size, t) for t in (0, 0.25, 1))
            self.board(style+'chests', views, 6)
        views = []
        for key in sorted(slots['shulker_boxes']):
            for net in self.sprites[key]:
                for progress, yaw, pitch in [(0, 0, 0), (0, 30, 25), (0.5, 30, 20), (1, 15, -35)]:
                    views.append(project(shell(progress), net, self.size, yaw, pitch))
        self.board('shulkers', views, 4)
        bits = sherds()
        views = []
        for source in self.sprites['entity/loot_pot_open']:
            for box, _ in bits.faces():
                # The collar's upper face is buried 0.0076 units inside the wider neck.
                if box == (6, 5, 12, 11):
                    continue
                coords = tuple(round(n*source.width/64) for n in box)
                require(mask(source.crop(coords)).getextrema() == (255, 255), 'Unpainted sherd ' + str(box))
            views.extend(project(bits, source, self.size, yaw, 30) for yaw in [0, 30, 162, -78])
        self.board('shards', views, 4)

    def bindings(self, vanilla):
        # Preserve every property of the jar's custom loader except the two physically open variants.
        key = 'lootr_barrel_open'
        expected = deepcopy(self.models[key])
        for field in ('unopened', 'opened'):
            require(expected[field] == self.models['lootr_barrel'][field], 'Upstream fix, remove override')
            expected[field]['parent'] += '_open'
        require(self.changes == {key: expected}, 'Unexpected binding changes')
        for name, vanilla_path in [('backing', 'block/item_frame'), ('player', 'entity/player/wide/steve')]:
            image = load(BytesIO(vanilla.read('assets/minecraft/textures/'+vanilla_path+'.png')))
            self.sprites['block/'+name] = image, image
        for key in ('item_frame', 'item_frame_open'):
            slots = self.models[key]['textures']
            wood = slots['wood'][6:]
            original, target = self.sprites[wood]
            # Preserve fractional template UVs when sampling the 16px reference in the projection.
            self.sprites[wood] = original.resize(target.size, 0), target
            require(slots['back'] == 'minecraft:block/item_frame', key)
            slots['back'] = self.slot+'backing'
        trophy = self.models['trophy']['textures']
        require(trophy['0'] == 'minecraft:entity/player/wide/steve', 'Changed player')
        trophy['0'] = self.slot+'player'
        for field in ('1', 'missing'):
            require(trophy[field] == 'lootr:chest_opened', 'Trophy binding')
            trophy[field] = self.slot+'prize'
        self.sprites['block/prize'] = self.sprites['chest_opened']

    def pots(self, vanilla):
        # Approximate the closed vanilla pot with its neck, collar, caps and independently selected sides.
        side = load(BytesIO(vanilla.read('assets/minecraft/textures/entity/decorated_pot/decorated_pot_side.png')))
        self.sprites['block/pot'] = self.sprites['entity/loot_pot']
        self.sprites['block/normal'] = side, side
        self.sprites['block/custom'] = self.sprites['entity/decorated_pot/loot_pottery_pattern']
        for name in ('normal', 'custom'):
            parts = []
            for low, high, width, v in [(0, 16, 14, 13), (16, 17, 6, 11), (17, 20, 8, 8)]:
                a, b = 8-width/2, 8+width/2
                faces = {}
                for i, direction in enumerate(['north', 'east', 'south', 'west']):
                    if low == 0:
                        faces[direction] = {'uv': [1, 0, 15, 16], 'texture': self.slot+name}
                    else:
                        uv = [i*width, v, (i+1)*width, v+high-low]
                        faces[direction] = {'uv': [x/2 for x in uv], 'texture': self.slot+'pot'}
                if low != 16:
                    for direction, x in [('up', 0 if not low else 8), ('down', 14 if not low else 16)]:
                        y = 13 if not low else 0
                        faces[direction] = {'uv': [j/2 for j in (x, y, x+width, y+width)],
                                            'texture': self.slot+'pot'}
                parts.append({'from': [a, low, a], 'to': [b, high, b], 'faces': faces})
            self.models[name+'_pot'] = {'elements': parts}

    def barrels(self):
        variants = self.states['lootr_barrel']['variants']
        require(len(variants) == 12, 'Expected all six facings with both physical transitions')
        states = []
        for opened in ['false', 'true']:
            keys = {r['model'].removeprefix(self.slot) for k, r in variants.items() if k.endswith('open='+opened)}
            key, = keys
            fields = self.models[key]
            require(fields['loader'] == 'lootr:barrel', 'Expected barrel selector')
            tail = '_open' if opened == 'true' else ''
            require(fields['vanilla']['parent'] == 'minecraft:block/barrel'+tail, 'Vanilla fallback')
            for style in ('', 'old_'):
                for used in (False, True):
                    choice = style+('opened' if used else 'unopened')
                    name = fields[choice]['parent'].removeprefix(self.slot)
                    prefix = self.slot+style+('opened_' if used else '')+'barrel_'
                    for part in ('top', 'side', 'bottom'):
                        expected = prefix+part+(tail if part == 'top' else '')
                        require(self.models[name]['textures'][part] == expected, choice+' wrong '+part)
                    states.append(name)
        require(len(set(states)) == 8, 'Duplicated state')
        self.pairs('barrels', states, (-20, 127))
        self.board('bottoms', [self.project(k, stock, 22, -46) for k in states[:4] for stock in [True, False]], 4)

    def terrain(self, vanilla):
        for kind in ('sand', 'gravel'):
            key = 'suspicious_'+kind
            fields = self.models[key]
            require(fields['loader'] == 'lootr:brushable', 'Brushable selector')
            require(fields['opened']['parent'] == self.slot+key+'_open', key)
            steps = []
            for i in range(4):
                parent = fields['stage_'+str(i)]['parent']
                require(parent == 'block/'+key+'_'+str(i), key+' stage selection')
                source = load(BytesIO(vanilla.read('assets/minecraft/textures/'+parent+'.png')))
                steps.append(source.resize((self.size, self.size), 0))
            a, b = self.sprites['block/'+key+'_open']
            steps.extend((a.resize(b.size, 0), b))
            self.board(kind, steps, 6)
            mosaic = Image.new('RGBA', (3*self.size, 3*self.size))
            for n in range(9):
                tile = b if n in [0, 1, 3, 4] else steps[0]
                mosaic.paste(tile, (self.size*(n % 3), self.size*(n // 3)))
            self.board(kind+'_field', [mosaic], 1)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('render', type=Path)
    cli.add_argument('mods', type=Path)
    cli.add_argument('vanilla', type=Path)
    cli.add_argument('--proof', type=Path)
    args = cli.parse_args()
    with reference(args.mods, JAR, SHA) as source, ZipFile(args.vanilla) as parent:
        for size in (128, 64):
            Loot('lootr', source, size, args.render, args.proof).inspect(parent)
