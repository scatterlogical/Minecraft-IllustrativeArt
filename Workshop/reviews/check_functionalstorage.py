"""Compare Functional Storage exports with the model children, UVs and drawer renderer windows."""
from copy import deepcopy
from io import BytesIO
import argparse
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageOps

from check_pilot import load, mask, require
from placed_models import Placed, reference

JAR = 'functionalstorage-1.21.1-1.5.8.jar'
SHA = 'e3e7368c28a24e7de5b877988aa92cc94ca7417c8f60b7d28e7f584a94a51147'


class Storage(Placed):
    def inspect(self, vanilla):
        self.inventory(67, [], native=['block/placeholder'])
        require(not self.changes and len(self.timelines) == 6, 'Changes to bindings or playback')
        for key, (source, target) in self.sprites.items():
            if key != 'block/lock':
                expected = mask(source).resize(target.size, 0)
                require(expected.tobytes() == mask(target).tobytes(), key + ' alpha changed')
        self.prepare(vanilla)
        self.collect()
        self.check_regions()
        sampled = {name for key in self.models for _, _, _, name in self.faces(key)}
        require('placeholder' not in sampled, 'Unresolved child materials')
        spare = set(self.sprites) - {'block/'+n for n in sampled}
        require(spare == {'block/indicator', 'block/ender_front'}, 'Unresolved models ' + str(spare))
        self.timber()
        self.controllers(vanilla)
        self.overlays()
        self.tanks()

    def collect(self):
        # Resolve composite and dynamically retextured child slots independently. Preserve the original UVs.
        self.children = {}
        for key, state in self.states.items():
            parts = state['multipart']
            locks = [v for v in parts if v['apply']['model'] == self.slot+'lock']
            for lock in locks:
                when = dict(lock['when'])
                require(when.pop('locked') == 'true', 'Unexpected lock condition')
                match, = [v['apply'] for v in parts if v['when'] == when]
                require(match == {**lock['apply'], 'model': self.slot+key}, 'Lock rotation mismatch ' + key)
            source = self.models[key]
            specs = source.get('children', {'body': source})
            self.children[key] = {}
            for child, spec in specs.items():
                parent = spec['parent'].removeprefix(self.slot)
                slots, elements = self.resolve(parent)
                slots = {**slots, **spec.get('textures', {})}
                geometry = deepcopy(elements)
                for part in geometry:
                    for face in part['faces'].values():
                        selector = face['texture']
                        if selector.startswith('#'):
                            selector = slots[selector[1:]]
                        require(selector.startswith(self.slot), selector)
                        face['texture'] = selector
                self.children[key][child] = geometry
        lock = self.models['lock']
        self.models = {k: {'elements': sum(children.values(), [])} for k, children in self.children.items()}
        self.models['lock'] = lock
        self.resolve.cache_clear()
        print(len(self.models), 'placed meshes including lock')

    def timber(self):
        names = sorted(k.rsplit('_', 1)[0] for k in self.models
                       if k.endswith('_1') and 'fluid' not in k and not k.startswith('framed'))
        require(len(names) == 10, 'Expected ten wooden drawers')
        for n, wood in enumerate(names):
            keys = [wood+'_'+str(count) for count in [1, 2, 4]]
            self.pairs('wood'+str(n), keys)
        self.pairs('metal', ['armory_cabinet', 'compacting_drawer', 'simple_compacting_drawer'])
        self.pairs('framed', ['framed_1', 'framed_2', 'framed_4', 'compacting_framed_drawer',
                               'framed_simple_compacting_drawer'])
        geometry = self.models['oak_4']['elements'] + self.models['lock']['elements']
        self.models['locked'] = {'elements': geometry, 'textures': self.models['lock']['textures']}
        self.pairs('locked', ['locked'], (0, 29))
        size = self.size
        start = size // 4
        banks = []
        for stock in (True, False):
            bank = Image.new('RGBA', (4*size, 2*size))
            for i, key in enumerate(['oak_1', 'oak_2', 'locked', 'oak_4', 'birch_4', 'cherry_2',
                                     'simple_compacting_drawer', 'storage_controller']):
                panel = self.project(key, stock, 0, 0).crop((start, start, start+size, start+size))
                bank.alpha_composite(panel, ((i % 4)*size, (i // 4)*size))
            banks.append(bank)
        self.board('bank', banks, 1)

    def controllers(self, vanilla):
        # The frame model replaces front, side and front_divider with user-selected materials.
        # The display child and tank mesh do not change with the selected face material.
        for name in ('storage_controller', 'controller_extension', 'fluid_4', '4'):
            texture = load(BytesIO(vanilla.read('assets/minecraft/textures/block/oak_planks.png')))
            self.sprites['block/sample'] = texture, texture
            original = self.children['framed_'+name]
            copied = deepcopy(original)
            for child in ['front', 'side', 'front_divider']:
                for part in copied.get(child, []):
                    for face in part['faces'].values():
                        face['texture'] = self.slot + 'sample'
            self.models['sample_'+name] = {'elements': sum(copied.values(), [])}
        self.pairs('styled', ['sample_4', 'sample_fluid_4', 'sample_controller_extension', 'sample_storage_controller'])
        for suffix in ['controller_front', 'controller_extension']:
            key = 'storage_controller' if suffix == 'controller_front' else suffix
            images = []
            for frame in range(4):
                self.tick = frame
                for prefix in ['', 'framed_']:
                    for stock in [True, False]:
                        images.append(self.project(prefix+key, stock, -18, 15))
                a, b = [self.read(prefix+suffix) for prefix in ('', 'framed_')]
                selected = mask(b)
                for x in range(self.size):
                    for y in range(self.size):
                        if selected.getpixel((x, y)):
                            require(a.getpixel((x, y)) == b.getpixel((x, y)), 'Display offset')
            self.board(suffix+'_views', images, 4)
        images = []
        for i in range(8):
            self.tick = i
            for stock in (True, False):
                images.append(self.project('ender_drawer', stock, -30, 24))
        self.tick = 0
        self.board('glow', images, 4)

    def overlays(self):
        panels = []
        for name, points in [('oak_1', [(0.5, 0.5)]), ('spruce_2', [(0.5, 0.27), (0.5, 0.77)]),
                             ('cherry_4', [(x, y) for x in (0.25, 0.75) for y in (0.27, 0.77)]),
                             ('compacting_drawer', [(0.75, 0.27), (0.25, 0.27), (0.5, 0.77)])]:
            scale = 1 if len(points) == 1 else 0.5
            for stock in [True, False]:
                for progress in [0, 0.5, 1]:
                    s = self.size
                    image = self.project(name, stock, 0, 0)
                    sprite = self.read('indicator', stock)
                    for x, y in points:
                        left = round(s*(0.25+x-0.25*scale))
                        top = round(s*(1.25-y+0.3375*scale))
                        for offset, ratio in [(0, 1), (0.5, progress)]:
                            if ratio == 0:
                                continue
                            area = tuple(round(n*sprite.width) for n in (0, offset, ratio/2, offset+0.125))
                            bar = ImageOps.flip(sprite.crop(area))
                            require(mask(bar).getextrema() == (255, 255), 'Indicator strip hole')
                            width, height = round(s*scale*ratio/2), round(s*scale*0.078125)
                            image.alpha_composite(bar.resize((width, height), 0), (left, top))
                    panels.append(image)
        self.board('progress', panels, 6)

    def tanks(self):
        images = []
        for count in (1, 2, 4):
            for prefix in ('', 'framed_'):
                key = prefix+'fluid_'+str(count)
                for stock in [True, False]:
                    for ratio in (0, 0.5, 1):
                        elements = deepcopy(self.models[key]['elements'])
                        self.sprites['block/water'] = (Image.new('RGBA', (16, 16), '#4788cb'),)*2
                        if ratio:
                            for row in range(1 if count == 1 else 2):
                                for col in range(2 if count == 4 else 1):
                                    left = 1+8*col
                                    bottom = 1.25+row*8
                                    height = ratio*(12.5 if count == 1 else 5.5)
                                    elements.append({'from': [left, bottom, 1],
                                                     'to': [left+(7 if count == 4 else 14), bottom+height, 15],
                                                     'faces': {'north': {'uv': [0, 0, 16, 16],
                                                                         'texture': self.slot+'water'}}})
                        self.models['level'] = {'elements': elements}
                        self.resolve.cache_clear()
                        images.append(self.project('level', stock, 0, 0))
        self.board('tanks', images, 6)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('render', type=Path)
    cli.add_argument('mods', type=Path)
    cli.add_argument('vanilla', type=Path)
    cli.add_argument('--proof', type=Path)
    args = cli.parse_args()
    with reference(args.mods, JAR, SHA) as source, ZipFile(args.vanilla) as parent:
        for size in (128, 64):
            Storage('functionalstorage', source, size, args.render, args.proof).inspect(parent)
