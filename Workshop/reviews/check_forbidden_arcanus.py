"""Forbidden & Arcanus 2.6.2. Compare the packaged textures against the pinned JSON and renderer geometry."""
from argparse import ArgumentParser
from io import BytesIO
import json
from pathlib import Path
import re
from subprocess import run
from tempfile import TemporaryDirectory
from zipfile import ZipFile

import numpy as np
from PIL import Image, ImageOps

from check_pilot import load, mask, require
from monument_models import Box, Model, coordinates, project
from placed_models import Placed, reference

NS = 'forbidden_arcanus'
SHA = 'b6a37ddceb2d1a4260f2463983c4c24f0835244de4bdcb040027dca89d70772d'
JAR = 'forbidden_arcanus-1.21.1-2.6.2.jar'
NATIVE = 'block/hephaestus_forge/tier_1/cloth_side'
BOOK = 'entity/forbiddenomicon'
SOUL = 'entity/lost_soul/lost_soul'
INJECTOR = 'entity/quantum_injector'
INDICATOR = 'effect/magic_circle/valid_ritual_indicator'
ROOT = 'com/stal111/forbidden_arcanus/'
MODEL = ROOT + 'client/model/'
RENDERER = ROOT + 'client/renderer/block/'


def classes(archive, cfr):
    names = ['AbstractForbiddenomiconModel', 'QuantumInjectorModel', 'LostSoulModel', 'UtremJarSoulsModel']
    with TemporaryDirectory() as directory:
        base = Path(directory)
        with ZipFile(base / 'models.jar', 'w') as subset:
            for path in [MODEL+n for n in names]+[RENDERER+'ObsidianSkullRenderer']:
                subset.writestr(path+'.class', archive.read(path+'.class'))
        run(['java', '-Xmx300m', '-jar', str(cfr), str(base / 'models.jar'), '--silent', 'true',
             '--outputdir', str(base)], check=True)
        raw = {p.stem: p.read_text() for p in base.rglob('*.java')}
    models = {key: read_parts(raw[name]) for key, name in zip([BOOK, INJECTOR, SOUL, 'jar'], names)}
    require(len(models[INJECTOR].boxes) == 12, 'Missing moving parts')
    soul = models[SOUL].boxes
    layout = lambda b: (b.uv, b.bounds, b.mirror)
    require(list(map(layout, models['jar'].boxes)) == list(map(layout, soul))*2, 'Jar soul map changed')
    skull = raw['ObsidianSkullRenderer']
    for detail in [False, True]:
        shape = Model.__new__(Model)
        shape.parent, shape.rotation, shape.offset = {}, {}, {'head': (0, 0, 0)}
        shape.extent = (64 if detail else 32, 16)
        shape.boxes = extract_boxes(skull, 'head')[:1+detail]
        require(len(shape.boxes) == 1+detail, 'Missing skull layer')
        models['detailed' if detail else 'basic'] = shape
    return models


def extract_boxes(line, name):
    boxes = []
    parts = re.split(r'\.texOffs\(', line)[1:]
    for segment in parts:
        texture, rest = segment.split(')', 1)
        numbers = re.search(r'\.addBox\(([^)]*)\)', rest)
        if not numbers:
            continue
        values = coordinates(numbers[1].replace('new CubeDeformation(', ''))
        values += (0,)*(7-len(values))
        boxes.append(Box(name, tuple(map(int, texture.split(','))), values, '.mirror()' in rest.split('.addBox')[0]))
    return boxes


def read_parts(source):
    shape = Model.__new__(Model)
    shape.parent, shape.rotation, shape.offset, shape.boxes = {}, {}, {}, []
    extent = re.search(r'LayerDefinition.create\(.*?\(int\)(\d+), \(int\)(\d+)', source)
    shape.extent = tuple(map(int, extent.groups()))
    # Use the Java local name for parent references, including the numeric bone named "0".
    for line in source.splitlines():
        found = re.search(r'(?:PartDefinition (\w+) = )?(\w+)\.addOrReplaceChild\("(\w+)"', line)
        if not found:
            continue
        local, parent, child = found.groups()
        name = local or child
        if parent in shape.offset:
            shape.parent[name] = parent
        placement = line.split('PartPose.')[-1].replace('(float)', '')
        pose = coordinates(placement.split('(')[1].split(')')[0]) if placement.startswith('offset') else (0, 0, 0)
        shape.offset[name] = pose[:3]
        if len(pose) == 6:
            shape.rotation[name] = pose[3:]
        shape.boxes.extend(extract_boxes(line, name))
    require(len(shape.boxes) == source.count('.addBox(') > 0, 'Unparsed custom geometry')
    return shape


class Arcanus(Placed):
    def timeline(self, key, target):
        self.strip = key.replace('/', '_')
        super().timeline(key, target)
        self.strip = None

    def board(self, key, pictures, columns):
        super().board(getattr(self, 'strip', None) or key, pictures, columns)

    def inspect(self, vanilla, entities):
        data = 'data/forbidden_arcanus/forbidden_arcanus/'
        circles = {Path(f).stem: json.loads(self.archive.read(f)) for f in self.archive.namelist()
                   if f.startswith(data+'magic_circle/') and f.endswith('.json')}
        recipes = [json.loads(self.archive.read(f))['magic_circle'].split(':')[1] for f in self.archive.namelist()
                   if f.startswith(data+'hephaestus_forge/ritual/') and f.endswith('.json')]
        require(len(recipes) == 22 and set(recipes) == circles.keys(), 'Forge recipe bindings changed')
        paths = {key: [v.split('textures/')[1][:-4] for v in circle.values()] for key, circle in circles.items()}
        rings = {k for pair in paths.values() for k in pair} | {INDICATOR}
        extras = rings | {BOOK, SOUL, INJECTOR, INJECTOR+'_layer'}
        bindings = Path(__file__).resolve().parents[2] / 'Packs' / NS / 'placed-textures.json'
        require(extras == json.loads(bindings.read_text()).keys(), 'Check placed renderer bindings')
        self.inventory(193, extras, {k: (80, 80) for k in rings}, [NATIVE])
        require(len(self.timelines) == 26 and not self.changes, 'Playback count or model change')
        cloth = load(BytesIO(self.archive.read(self.root + NATIVE + '.png')))
        require(not cloth.getbbox(), 'Tier one is no longer empty')
        self.sprites[NATIVE] = cloth, cloth.resize((self.size, self.size))
        self.prepare(vanilla)
        self.check_regions()
        self.apparatus()
        self.assembly()
        self.renderers(entities)
        for name, (inside, outside) in paths.items():
            views = []
            for i in [0, 1]:
                inner, outer = self.sprites[inside][i], self.sprites[outside][i]
                if i == 0:
                    inner = inner.resize((self.size*5,)*2, 0)
                    outer = outer.resize(inner.size, 0)
                views.append(Image.alpha_composite(outer, inner))
            self.board(name, views, 2)

    def apparatus(self):
        self.pairs('forges', ['hephaestus_forge_tier_'+str(t) for t in range(1, 6)])
        self.pairs('lights', ['deorum_lantern', 'deorum_soul_lantern', 'deorum_lantern_hanging',
                              'deorum_soul_lantern_hanging', 'deorum_chain'])
        self.pairs('furniture', ['desk', 'research_desk', 'forbiddenomicon', 'utrem_jar', 'mortar'])
        self.pairs('obelisks', [prefix+'arcane_crystal_obelisk_'+part for prefix in ['', 'corrupted_']
                                 for part in ['upper', 'middle', 'lower']])
        self.pairs('stone', ['darkstone_pedestal', 'magnetized_darkstone_pedestal', 'arcane_dragon_egg',
                             'arcane_polished_darkstone_pillar', 'quantum_core', 'quantum_injector'])
        self.pairs('hollow', ['carved_edelwood_log_leaves', 'edelwood_branch', 'carved_edelwood_log', 'edelwood_log'])
        kinds = ['off', 'fire', 'soul_fire', 'enchanted_fire']
        self.pairs('kiln', ['clibano_center_front_'+k for k in kinds], (-25,))
        for axis in ['side_horizontal', 'side_vertical', 'center']:
            device = 'clibano_'+axis
            for state, value in self.states[device]['variants'].items():
                mode = dict(x.split('=') for x in state.split(','))['type']
                require(value['model'] == self.slot+device+'_'+mode, state)
            if axis != 'center':
                self.pairs(axis, [device+'_'+k for k in kinds], (25, -25))

        # North-facing front in CreateClibanoInteraction. Upper corners sample V in reverse.
        images = []
        for mode in kinds:
            for stock in [True, False]:
                def panel(name, slot):
                    texture = self.resolve('clibano_'+name)[0][slot]
                    return self.read(texture.split(':block/')[1], stock).resize((self.size,)*2, 0)
                base = panel('corner', 'texture')
                left = ImageOps.flip(base)
                upper = panel('side_vertical_'+mode, 'side')
                side = panel('side_horizontal_'+mode, 'side')
                inside = panel('center_front_'+mode, 'texture')
                rows = [[left, upper, ImageOps.mirror(left)],
                        [side.rotate(90), inside, side.rotate(-90)],
                        [base, ImageOps.flip(upper), ImageOps.mirror(base)]]
                front = Image.new('RGBA', (self.size*3,)*2)
                for y, row in enumerate(rows):
                    for x, panel_image in enumerate(row):
                        front.paste(panel_image, (x*self.size, y*self.size))
                images.append(front)
        self.board('clibano', images, 2)

    def assembly(self):
        pictures = []
        for material in ['arcane_edelwood', 'aurum', 'deorum', 'edelwood', 'fungyss']:
            for stock in (True, False):
                door = Image.new('RGBA', (self.size, self.size*2))
                for i, part in enumerate(['top', 'bottom']):
                    key = material+'_door_'+part
                    require(self.resolve(key+'_left')[0][part] == self.slot+key, 'Door reference ' + key)
                    panel = self.read(key, stock).resize((self.size, self.size), 0)
                    door.paste(panel, (0, i*self.size))
                pictures.append(door)
        self.board('doors', pictures, 10)
        inlays = []
        for key in self.sprites:
            if not key.endswith('_layer') or not ('_ore/' in key or '/runic_stone/' in key):
                continue
            for stock in (True, False):
                a, b = [self.frame(k, stock) for k in (key[:-6], key)]
                A, B = [np.asarray(p)[:, :, 3] for p in (a, b)]
                require(np.minimum(A, B).max() <= 128 and np.maximum(A, B).min() >= 128, key+' coverage')
                image = Image.composite(b, a, mask(b))
                image.putalpha(255)
                inlays.append(image.resize((self.size,)*2, 0))
        require(len(inlays) == 10, 'Unpaired inlays')
        self.board('inlays', inlays, 4)
        tiles = []
        for key in ['darkstone', 'polished_darkstone_bricks', 'cracked_polished_darkstone_bricks',
                    'soulless_sand', 'arcane_edelwood_planks', 'aurum_leaves', 'magical_farmland', 'deorum_chain']:
            tile = self.read(key)
            pair = Image.new('RGBA', (2*self.size, 2*self.size))
            for x in [0, self.size]:
                for y in [0, self.size]:
                    pair.paste(tile, (x, y))
            tiles.append(pair)
        self.board('repeats', tiles, 4)

    def renderers(self, entities):
        skulls = []
        for key in self.sprites:
            skull = key.startswith('block/obsidian_skull/')
            if not skull and key not in [SOUL, BOOK, INJECTOR]:
                continue
            variant = 'detailed' if self.sprites[key][0].width == 64 else 'basic'
            shape = entities[variant if skull else key]
            pictures = []
            for i, sheet in enumerate(self.sprites[key]):
                ghost = self.sprites[key+'_layer'][i] if key == INJECTOR else None
                for angle in [-20, 148]:
                    pictures.append(project(shape, sheet, self.size, angle, -24, ghost=ghost))
            if skull:
                skulls.extend(pictures)
            else:
                self.board(key.split('/')[-1]+'_net', pictures, 2)
            for bounds, points in shape.faces():
                a, b = self.sprites[key]
                original = mask(a.crop(bounds))
                box = tuple(round(v*b.width/a.width) for v in bounds)
                sample = mask(b.crop(box))
                if original.getextrema() == (255, 255):
                    require(sample.getextrema() == (255, 255), f'{key} missing patch {bounds}')
                require(bool(original.getbbox()) == bool(sample.getbbox()), f'{key} coverage change {bounds}')
        self.board('skulls', skulls, 4)


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    for name in ('render', 'jars', 'vanilla', 'cfr'):
        parser.add_argument(name, type=Path)
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    with reference(args.jars, JAR, SHA) as source, ZipFile(args.vanilla) as vanilla:
        entities = classes(source, args.cfr)
        for size in (128, 64):
            Arcanus(NS, source, size, args.render, args.proof).inspect(vanilla, entities)
