"""Raster checks common to blocks with JSON geometry and out-of-folder renderer assets."""
from hashlib import sha256
from io import BytesIO
from math import pi
import json
from zipfile import ZipFile

from PIL import Image

from kitchen_models import Kitchen
from check_pilot import load, mask, require
from monument_models import Box, Model, project


def reference(mods, name, digest):
    path = mods / name
    require(sha256(path.read_bytes()).hexdigest() == digest, 'Unexpected source ' + name)
    return ZipFile(path)


def implicit(part, side):
    x, y, z = part['from']
    a, b, c = part['to']
    return {'down': [x, 16-c, a, 16-z], 'up': [x, z, a, c], 'north': [16-a, 16-b, 16-x, 16-y],
            'south': [x, 16-b, a, 16-y], 'west': [z, 16-b, c, 16-y], 'east': [16-c, 16-b, 16-z, 16-y]}[side]


def uvbox(part, side, face):
    u, v, a, b = face.get('uv', implicit(part, side))
    return min(u, a), min(v, b), max(u, a), max(v, b)


def single_chest(source, resolution, openness):
    # Single CHEST net. The lid and lock share a hinge and cubic easing.
    model = Model.__new__(Model)
    model.extent = (64, 64)
    model.parent = {}
    model.offset = {'bottom': (0, 0, 0), 'lid': (0, 9, 1), 'lock': (0, 9, 1)}
    turn = (-pi * (1-(1-openness)**3)/2, 0, 0)
    model.rotation = {'lid': turn, 'lock': turn}
    model.boxes = [
        Box('bottom', (0, 19), (1, 0, 1, 14, 10, 14, 0), False),
        Box('lid', (0, 0), (1, 0, 0, 14, 5, 14, 0), False),
        Box('lock', (0, 0), (7, -2, 14, 2, 4, 1, 0), False)]
    return project(model, source, resolution, 154, -25).transpose(Image.Transpose.FLIP_TOP_BOTTOM)


class Placed(Kitchen):
    def __init__(self, namespace, archive, size, folder, proof):
        super().__init__(namespace, archive, size, folder, proof)
        if proof:
            proof.mkdir(parents=True, exist_ok=True)
        self.ns = namespace
        self.root = self.prefix + 'textures/'
        self.states = {k.split('/')[-1][:-5]: json.loads(archive.read(k)) for k in archive.namelist()
                       if k.startswith(self.prefix + 'blockstates/') and k.endswith('.json')}
        self.sprites = {}
        self.timelines = {}
        self.changes = {}
        self.tick = 0
        with ZipFile(folder / 'dist' / f'Illustrated-{namespace}-{size}x.zip') as pack:
            for name in pack.namelist():
                if name.startswith(self.prefix + 'models/block/'):
                    self.changes[name.removeprefix(self.prefix + 'models/block/')[:-5]] = json.loads(pack.read(name))
        self.cubes = {'block/cube_all', 'block/cube', 'block/cube_column', 'block/orientable',
                      'block/cube_bottom_top', 'block/orientable_with_bottom'}

    def inventory(self, count, extras, sizes=None, native=()):
        sizes = sizes or {}
        block = self.root + 'block/'
        paths = {p.removeprefix(self.root)[:-4] for p in self.archive.namelist()
                 if p.startswith(block) and p.endswith('.png')}
        require(set(native) <= paths, 'Missing native map')
        paths -= set(native)
        require(len(paths) == count, 'Block inventory')
        with ZipFile(self.render / 'dist' / f'Illustrated-{self.ns}-{self.size}x.zip') as pack:
            exported = {p.removeprefix(self.root)[:-4] for p in pack.namelist()
                        if p.startswith(block) and p.endswith('.png')}
            require(exported == paths, 'Unexpected exported block maps ' + str(exported ^ paths))
            for key in sorted(paths | set(extras)):
                path = self.root + key + '.png'
                source = load(BytesIO(self.archive.read(path)))
                a = pack.read(path)
                require(a == (self.render / 'png' / str(self.size) / path).read_bytes(), path + ' ZIP mismatch')
                target = load(BytesIO(a))
                self.sprites[key] = source, target
                extent = sizes.get(key, source.size)
                require(target.size == tuple(round(n*self.size/16) for n in extent), key + ' extent')
                if source.getchannel('A').getextrema() == (255, 255):
                    require(target.getchannel('A').getextrema() == (255, 255), key + ' lost opacity')
                meta = path + '.mcmeta'
                if meta not in self.archive.namelist():
                    require(meta not in pack.namelist(), key + ' extra playback')
                    continue
                data = json.loads(self.archive.read(meta))
                require(data == json.loads(pack.read(meta)), key + ' metadata')
                if 'animation' not in data:
                    continue
                self.timelines[key] = data['animation']
                self.timeline(key, target)
        print(self.ns, self.size, 'checked', len(paths), 'block +', len(extras), 'renderer sprites')

    def timeline(self, key, target):
        frames, remainder = divmod(target.height, target.width)
        require(remainder == 0 and frames > 1, key + ' invalid strip')
        time = self.timelines[key]
        indices = []
        for entry in time.get('frames', range(frames)):
            if isinstance(entry, int):
                entry = {'index': entry}
            require(0 <= entry['index'] < frames, key + ' invalid index')
            indices.extend([entry['index']] * entry.get('time', time.get('frametime', 1)))
        require(len(indices) > 1, key + ' empty timeline')
        step = target.width
        raster = [target.crop((0, i*step, step, (i+1)*step)) for i in range(frames)]
        image_bytes = [frame.tobytes() for frame in raster]
        for i, j in zip(indices, indices[1:]+indices[:1]):
            if i != j:
                require(image_bytes[i] != image_bytes[j], key + ' repeated at ' + str(i))
        cols = 4 if step >= 200 else 8
        self.board(key.split('/')[-1], raster, min(cols, frames))

    def frame(self, key, stock=False, index=0):
        sheet = self.sprites[key][0 if stock else 1]
        step = sheet.width
        return sheet.crop((0, step*index, step, step*(index+1)))

    def read(self, name, stock=False):
        return self.frame('block/' + name, stock, self.tick if 'block/'+name in self.timelines else 0)

    def prepare(self, vanilla):
        # Prefer the active pack's supplied parent, including its own elements and UVs.
        original = self.slot
        for k, model in list(self.models.items()):
            parent = model.get('parent', '').removeprefix('minecraft:')
            if not parent.startswith('block/'):
                continue
            target = 'assets/minecraft/models/' + parent + '.json'
            if target in vanilla.namelist():
                base = json.loads(vanilla.read(target))
                if base.get('elements'):
                    model['elements'] = model.get('elements', base['elements'])
                    model['textures'] = {**base.get('textures', {}), **model.get('textures', {})}
                    continue
            if parent in self.cubes and 'elements' not in model:
                # The game supplies these full-face parents. Reconstruct their named texture slots.
                slots = model['textures']
                north = ('front' if 'front' in slots else 'side')
                faces = {}
                for side in ['up', 'down', 'north', 'south', 'east', 'west']:
                    default = {'up': 'top', 'down': 'bottom', 'north': north}.get(side, 'side')
                    if side in ('up', 'down') and 'end' in slots:
                        default = 'end'
                    if side == 'down' and default not in slots:
                        default = 'top'
                    if default not in slots:
                        default = 'all'
                    slots.setdefault(side, '#' + default)
                    faces[side] = {'texture': '#' + side, 'uv': [0, 0, 16, 16]}
                model['elements'] = [{'from': [0, 0, 0], 'to': [16, 16, 16], 'faces': faces}]
        self.models.update(self.changes)
        for model in self.models.values():
            for part in model.get('elements', []):
                for side, face in part['faces'].items():
                    face.setdefault('uv', implicit(part, side))
        self.resolve.cache_clear()
        bound = []
        for state in self.states.values():
            entries = list(state.get('variants', {}).values()) + [p['apply'] for p in state.get('multipart', [])]
            for entry in entries:
                for ref in entry if isinstance(entry, list) else [entry]:
                    if ref['model'].startswith(original):
                        name = ref['model'].removeprefix(original)
                        require(name in self.models, name + ' model missing')
                        bound.append(name)
        print(len(self.states), 'state files with', len(bound), 'local model references')

    def check_regions(self):
        regions = set()
        for key in self.models:
            for part, side, face, name in self.faces(key):
                region = uvbox(part, side, face)
                if (name, region) in regions:
                    continue
                regions.add((name, region))
                require('block/'+name in self.sprites, key + ' unknown texture ' + name)
                a, b = self.read(name, True), self.read(name)
                if key in self.changes:
                    continue
                for image in (a, b):
                    box = tuple(round(n*image.width/16) for n in region)
                    if image is a:
                        solid = mask(image.crop(box)).getextrema() == (255, 255)
                    elif solid:
                        require(mask(image.crop(box)).getextrema() == (255, 255), f'{name} lost face {region}')
        print(len(regions), 'distinct UV regions')

    def pairs(self, name, keys, views=(-25, 151)):
        images = []
        for key in keys:
            for stock in [True, False]:
                for view in views:
                    images.append(self.project(key, stock, view, 24))
        self.board(name, images, 2 * len(views))
