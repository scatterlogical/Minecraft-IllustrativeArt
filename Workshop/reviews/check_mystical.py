"""Compare Mystical Agriculture 8.0.29 block textures with both releases, including two Scatternauts flowers."""
from functools import lru_cache
from hashlib import sha256
from io import BytesIO
import argparse
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_pilot import load, mask, require
from kitchen_models import Kitchen


NAMESPACE = 'mysticalagriculture'
JAR = 'MysticalAgriculture-1.21.1-8.0.29.jar'
# KubeJS assets at scatterlogical/Minecraft-Scatternauts 047153af9a357c9a2bc79775c22a8b42898fa2da
CUSTOM = {
    'flower/entro_flower': 'f68e39527178d60c2403d66b9dd1309ab65aad2a593b3b1470432a9c140b6c00',
    'flower/xychorium_gem_flower': '3d640e76228474e14a9c2f0bbcfc4375c4ad980ef8e7e6e80eb2a261409f2c33',
}
CUSTOM_META = {'flower/xychorium_gem_flower': {'animation': {'frametime': 20, 'interpolate': True}}}
DEVICES = ('furnace', 'harvester', 'soul_extractor', 'seed_reprocessor', 'soulium_spawner')


def tint(source, color):
    return ImageChops.multiply(source, Image.new('RGBA', source.size, color))


def chunk(source, x, y, w):
    return source.crop((x * w, y * w, (x + 1) * w, (y + 1) * w))


class Mystical(Kitchen):
    def __init__(self, ns, archive, size, render, proof, vanilla, originals=None):
        super().__init__(ns, archive, size, render, proof)
        self.vanilla = vanilla
        self.originals = originals
        self.ns = ns
        self.root = self.prefix + 'textures/block/'
        self.overlay = CUSTOM if ns == NAMESPACE else {}
        self.paths = {p[len(self.root):-4] for p in archive.namelist()
                      if p.startswith(self.root) and p.endswith('.png')} | self.overlay.keys()
        self.colors = {}
        self.frames = []
        self.exports = {}
        with ZipFile(render / 'dist' / f'Illustrated-{ns}-{size}x.zip') as export:
            for key in export.namelist():
                if key.startswith(self.root):
                    self.exports[key] = export.read(key)
        for name in self.overlay:
            crop = name[7:-7] + '_crop'
            self.models[crop] = {'parent': self.slot + 'mystical_resource_crop_7',
                                 'textures': {'flower': self.slot + name}}

    @lru_cache(None)
    def sheet(self, name, stock=False):
        if name.startswith('block/'):
            return load(self.vanilla / 'assets/minecraft/textures' / (name + '.png'))
        path = self.root + name + '.png'
        if stock:
            if name in self.overlay:
                data = (self.originals / path).read_bytes()
                require(sha256(data).hexdigest() == CUSTOM[name], name + ' source changed')
            else:
                data = self.archive.read(path)
        else:
            data = self.exports[path]
        return load(BytesIO(data))

    def read(self, name, stock=False):
        im = self.sheet(name, stock)
        return chunk(im, 0, 0, im.width)

    def state(self, name):
        return json.loads(self.archive.read(self.prefix + 'blockstates/' + name + '.json'))['variants']

    def inventory(self, count):
        require(len(self.paths) == count, 'Original coverage')
        expected = set()
        for name in sorted(self.paths):
            path = self.root + name + '.png'
            expected.add(path)
            source = self.sheet(name, True)
            target = self.sheet(name)
            require(self.exports[path] == (self.render / 'png' / str(self.size) / path).read_bytes(), name)
            multiple = 4 if name == 'enchanter' else 2 if name.endswith('_ctm') else 1
            width = self.size * multiple
            frames = source.height // source.width
            require(target.size == (width, frames * width), 'Unexpected scale for ' + name)
            if source.getchannel('A').getextrema() == (255, 255):
                require(target.getchannel('A').getextrema() == (255, 255), name + ' no longer solid')
            meta = path + '.mcmeta'
            record = json.loads(self.archive.read(meta)) if meta in self.archive.namelist() else CUSTOM_META.get(name)
            if record is not None:
                expected.add(meta)
                require(json.loads(self.exports[meta]) == record, name + ' metadata')
            if frames > 1:
                require(record['animation']['frametime'] > 0, name)
                frameset = [chunk(target, 0, i, width) for i in range(frames)]
                for frame, previous in zip(frameset, frameset[-1:] + frameset[:-1]):
                    require(frame.tobytes() != previous.tobytes(), name + ' frozen boundary')
                    require(mask(frame).tobytes() == mask(previous).tobytes(), name + ' flicker')
                    self.frames.append(frame)
        require(expected == self.exports.keys(), 'Unexpected exported block member')
        self.board('timeline-' + self.ns, self.frames, min(7, len(self.frames)))

    def devices(self, names):
        pictures = []
        for name in names:
            states = self.state(name)
            require(len(states) == 8, name + ' states')
            for facing, yaw in [('north', 0), ('east', 90), ('south', 180), ('west', 270)]:
                for running in ['false', 'true']:
                    variant = states['facing=' + facing + ',running=' + running]
                    suffix = '_on' if running == 'true' else ''
                    require(variant['model'] == self.slot + name + suffix and variant.get('y', 0) == yaw, name)
                    model = self.models[name + suffix]
                    require(model['parent'] == 'block/orientable', name)
                    slots = model['textures']
                    require(slots['front'] == self.slot + name + '_front' + suffix, name)
                    if name != 'soulium_spawner':
                        require(slots['side'] == slots['top'] == NAMESPACE + ':block/machine_side', name)
            for stock in [True, False]:
                for suffix in ['', '_on']:
                    pictures.append(self.read(name + '_front' + suffix, stock).resize((self.size,) * 2, 0))
        self.board('states-' + self.ns, pictures, 4)

    def flowers(self):
        heads = set()
        samples = []
        stems = []
        for kind in ('resource', 'mob'):
            for i in range(8):
                name = f'mystical_{kind}_crop_{i}'
                stage = self.read(name)
                require(mask(stage).getbbox()[3] == self.size, name + ' root')
                stems.extend([self.read(name, True).resize(stage.size, 0), stage])
        self.board('seedlings', stems, 8)
        for key in sorted(self.models):
            if not key.endswith('_crop') and not key.startswith('flower_'):
                continue
            parent = self.models[key].get('parent', '')
            if not parent.endswith('_crop_7'):
                continue
            if not key.startswith('flower_') and key not in ('entro_crop', 'xychorium_gem_crop'):
                states = self.state(key)
                for age in range(8):
                    model = self.slot + key if age == 7 else parent[:-1] + str(age)
                    require(states['age=' + str(age)]['model'] == model, key + ' age ' + str(age))
            slots, parts = self.resolve(key)
            stem = slots['stem'][len(self.slot):]
            head = slots['flower'][len(self.slot):]
            heads.add(head)
            require(parent == self.slot + stem and len(parts) == 4, key + ' layers')
            for i, part in enumerate(parts):
                require(part['rotation']['angle'] == 45 and part['rotation']['rescale'], key)
                for face in part['faces'].values():
                    require(face['texture'] == ('#stem' if i < 2 else '#flower'), key)
                    require(face['uv'] == [0, 0, 16, 16] and face.get('tintindex') == (None if i < 2 else 0), key)
            a = self.read(stem)
            for i in range(self.sheet(head).height // self.size):
                b = chunk(self.sheet(head), 0, i, self.size)
                contact = ImageChops.darker(mask(a), mask(b)).getbbox()
                require(contact is not None, 'Detached ' + key)
            for stock in [True, False]:
                leaf = self.read(stem, stock).resize((self.size, self.size), 0)
                flower = self.read(head, stock).resize(leaf.size, 0)
                tone = self.colors.get(self.ns + ':' + key[:-5] + '_essence', '#ffffff')
                samples.append(Image.alpha_composite(leaf, tint(flower, tone)))
        require(heads == {p for p in self.paths if p.startswith('flower')}, 'Missing flower variant')
        for i in range(0, len(samples), 100):
            self.board('mature-' + str(i // 100), samples[i:i+100], 10)
        print(len(heads), 'flower textures across', len(samples) // 2, 'mature and fallback models')

    def wet(self):
        pictures = []
        tile = self.read('essence_vessel_contents')
        require(tile.convert('RGB').convert('L').convert('RGB').tobytes() == tile.convert('RGB').tobytes(),
                'Vessel contents must be neutral')
        for color in self.colors.values():
            fill = tint(tile, color)
            for quantity in (0.25, 0.5, 1):
                x = round(self.size * (16-11*quantity) / 16)
                h = round(self.size * 0.4 * quantity)
                w = round(self.size * 0.60)
                for axis in [fill, fill.transpose(Image.Transpose.TRANSPOSE)]:
                    face = axis.crop((0, x, self.size, self.size)).resize((w, h))
                    rim = self.read('essence_vessel_side').crop((0, 0, self.size * 10 // 16, self.size * 7 // 16))
                    result = Image.new('RGBA', rim.size)
                    result.paste(face, ((rim.width - w) // 2, rim.height - h - self.size // 32))
                    result.alpha_composite(rim)
                    pictures.append(result)
        self.board('vessel', pictures, 6)

    def masonry(self):
        pictures = []
        for name in ('inferium_ore', 'prosperity_ore', 'deepslate_inferium_ore', 'deepslate_prosperity_ore',
                     'soulium_ore'):
            slots, parts = self.resolve(name)
            base = slots['all'].removeprefix(self.slot)
            overlay = slots['overlay'].removeprefix(self.slot)
            require(len(parts) == 2 and all(len(p['faces']) == 6 for p in parts), name)
            for stock in [True, False]:
                ground = self.read(base, stock).resize((self.size,) * 2, 0)
                crystals = self.read(overlay, stock).resize(ground.size, 0)
                pictures.append(Image.alpha_composite(ground, crystals))
        self.board('deposits', pictures, 4)
        repeats = []
        for key in ('soulstone', 'soulstone_smooth', 'soulstone_smooth_slab_side', 'soulstone_cobble',
                    'soulstone_bricks', 'soulstone_cracked_bricks', 'witherproof_block', 'witherproof_bricks',
                    'supremium_block', 'supremium_ingot_block', 'soulium_gemstone_block',
                    'imperium_growth_accelerator'):
            view = Image.new('RGBA', (2 * self.size,) * 2)
            for x in [0, self.size]:
                for y in [0, self.size]:
                    view.paste(self.read(key), (x, y))
            repeats.append(view)
        self.board('masonry', repeats, 4)

    def glass(self):
        windows = []
        side = self.size
        for name in ('soul_glass', 'witherproof_glass'):
            base = self.read(name)
            tiles = self.sheet(name + '_ctm')
            views = [base] + [chunk(tiles, i % 2, i // 2, side) for i in range(4)]
            for pic, edges in zip(views, ['1111', '0000', '0101', '1010', '0000']):
                alpha = pic.getchannel('A')
                require(0 < alpha.getpixel((side // 2, side // 2)) < 200, name)
                require((alpha.getpixel((1, 1)) == 255) == (pic is not views[1]), name + ' corner')
                for i in range(4):
                    require((alpha.rotate(90 * i).getpixel((side // 2, 1)) == 255) == (edges[i] == '1'), name)
            windows.extend(views)
            # Draw a connected three by three wall using the stock half-tile orientation.
            wall = Image.new('RGBA', (3 * side,) * 2)
            for x in range(6):
                for y in range(6):
                    source = views[0 if x in (0, 5) and y in (0, 5) else
                                   2 if x in (0, 5) else 3 if y in (0, 5) else 1]
                    wall.paste(chunk(source, x % 2, y % 2, side // 2), (x * side // 2, y * side // 2))
            self.board(name + '-joined', [wall], 1)
        self.board('panes', windows, 5)

    def faces(self, key):
        slots, parts = self.resolve(key)
        names = {'north': 'front', 'east': 'side', 'west': 'side', 'south': 'side', 'up': 'top', 'down': 'bottom'}
        if self.models[key].get('parent') == 'block/orientable':
            if not parts:
                faces = {side: {'texture': '#' + slot} for side, slot in names.items() if side != 'down'}
                parts = [{'from': [0, 0, 0], 'to': [16, 16, 16], 'faces': faces}]
            slots = {**slots, **{side: '#' + slot for side, slot in names.items()}}
        for part in parts:
            for side, face in part['faces'].items():
                path = face['texture']
                while path.startswith('#'):
                    path = slots[path[1:]]
                name = path.removeprefix(self.slot)
                if 'uv' not in face:
                    x, y, z = part['from']
                    a, b, c = part['to']
                    uv = {'up': [x, z, a, c], 'down': [x, 16-c, a, 16-z], 'west': [z, 16-b, c, 16-y],
                          'east': [16-c, 16-b, 16-z, 16-y], 'north': [16-a, 16-b, 16-x, 16-y],
                          'south': [x, 16-b, a, 16-y]}[side]
                    face = dict(face, uv=uv)
                yield part, side, face, name

    def workstations(self):
        boards = []
        keys = ('infusion_altar', 'infusion_pedestal', 'awakening_altar', 'awakening_pedestal', 'tinkering_table',
                'essence_vessel', 'enchanter', *DEVICES)
        for key in keys:
            for _, _, face, name in self.faces(key):
                u, v, a, b = face['uv']
                coords = min(u, a), min(v, b), max(u, a), max(v, b)

                def bounds(stock):
                    pic = self.read(name, stock)
                    return mask(pic).crop(tuple(round(n * pic.width / 16) for n in coords)).getextrema()

                if bounds(True) == (255, 255):
                    require(bounds(False) == (255, 255), name + ' lost opaque UV ' + str(coords))
            for stock in [True, False]:
                boards.append(self.project(key, stock, yaw=-30, elevation=24))
        self.board('workstations', boards, 6)
        atlas = self.read('enchanter')
        for _, _, face, _ in self.faces('enchanter'):
            x, y, a, b = (round(value * atlas.width / 16) for value in face['uv'])
            crop = mask(atlas).crop((min(x, a), min(y, b), max(x, a), max(y, b)))
            require(crop.getextrema() == (255, 255), 'Enchanter void')
        require(mask(atlas).tobytes() == mask(self.read('enchanter', True).resize(atlas.size, 0)).tobytes(),
                'Enchanter atlas extent')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('originals', type=Path)
    parser.add_argument('vanilla', type=Path)
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    if args.proof:
        args.proof.mkdir(parents=True, exist_ok=True)
    with ZipFile(args.mods / JAR) as jar:
        for resolution in [128, 64]:
            run = Mystical(NAMESPACE, jar, resolution, args.render, args.proof, args.vanilla, args.originals)
            run.colors = json.loads(jar.read('data/mysticalagriculture/mysticalagriculture/essence_vessel_colors.json'))
            run.inventory(230)
            run.devices(DEVICES)
            run.flowers()
            run.wet()
            run.masonry()
            run.glass()
            run.workstations()
            print(NAMESPACE, resolution, 'verified', len(run.paths), 'paths and', len(run.frames), 'animation frames')
