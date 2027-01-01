"""Check actual packaged UVs for dripping amber, the transmitter cap and the nine blueprint positions."""
from argparse import ArgumentParser
from io import BytesIO
import json
from pathlib import Path
from zipfile import Path as ZipPath, ZipFile

from PIL import Image

from check_pilot import load, require
from check_uv import inspect
from placed_models import Placed, reference

JARS = {
    'productivetrees': ('productivetrees-1.21.1-1.1.1.jar',
                        'ee33ae3aabc8ff592509662f2f5a84d8f39d3cde80904949130c0354f6619b1b'),
    'refinedstorage': ('refinedstorage-neoforge-2.0.9.jar',
                       'a1947e315ee8e4f1d4c552aecc14cb977272bee1895340558f222fa5596fe9f8'),
    'immersiveengineering': ('ImmersiveEngineering-1.21.1-12.4.2-194.jar',
                             '45942985a4a4aebf265b8e22a0c54a96208637471f36f2532ff5d4911322debc')
}


class Repairs(Placed):
    def read(self, name, stock=False):
        if name not in self.sprites:
            path = self.root+'block/'+name+'.png'
            data = self.pack.read(path)
            require(data == (self.render / 'png' / str(self.size) / path).read_bytes(), 'PNG mismatch '+name)
            before = load(BytesIO(self.archive.read(path)))
            after = load(BytesIO(data))
            self.sprites[name] = before.resize(after.size, 0), after
        return self.sprites[name][0 if stock else 1]

    def amber(self):
        slot = 'leaves/brown_amber'
        source, target = self.read(slot, True), self.read(slot)
        for picture in [source, target]:
            require(picture.getchannel('A').getextrema() == (179, 179), 'Amber must be continuous')
        self.board('resin', [source, target], 2)
        mosaic = Image.new('RGBA', (self.size*2, self.size*2))
        for x in (0, self.size):
            for y in (0, self.size):
                mosaic.paste(target, (x, y))
        self.board('puddle', [mosaic], 1)
        stages, levels = [], []
        for index in range(8):
            tip = self.states['brown_amber_fruit']['variants'][f'age={index}']['model'].removeprefix(self.slot)
            stages.append(tip)
            faces = list(self.faces(tip))
            require(faces and all(face[-1] == slot for face in faces), 'Drip slot '+tip)
            level = self.states['brown_amber_puddle']['variants'][f'layers={index+1}']['model']
            key = level.removeprefix(self.slot)
            levels.append(key)
            model = self.models[key]
            height = 2*(index+1)
            if index < 7:
                require(model['parent'] == 'block/snow_height'+str(height), 'Puddle layer '+key)
                require(model['textures']['texture'] == self.slot+slot, 'Puddle slot')
            else:
                require(key == slot and model['textures']['all'] == self.slot+slot, 'Foliage slot')
                require(self.states['brown_amber_leaves']['variants']['']['model'] == level, 'Leaf alias')
            # Reconstruct the game snow-height parent and full leaf cube for the translucent proofs.
            sides = {d: {'texture': self.slot+slot, 'uv': [0, 0 if d in ('up', 'down') else 16-height, 16, 16]}
                     for d in ['north', 'east', 'south', 'west', 'up', 'down']}
            model['elements'] = [{'from': [0, 0, 0], 'to': [16, height, 16], 'faces': sides}]
        self.resolve.cache_clear()
        self.pairs('resin_drips', stages, (18, 150))
        self.pairs('resin_layers', levels, (23,))

    def transmitter(self):
        direction = 'wireless_transmitter/'
        keys = sorted(k for k in self.states if k.endswith('wireless_transmitter'))
        require(len(keys) == 16, 'Transmitter inventory')
        models, crops = set(), []
        for name in keys:
            state = self.states[name]['variants']
            item = json.loads(self.archive.read(self.prefix+'models/item/'+name+'.json'))
            require(len(state) == 12, name+' states')
            for condition, variant in state.items():
                key = variant['model'].removeprefix(self.slot)
                models.add(key)
                active = 'active=true' in condition
                if active:
                    require(self.resolve(key)[0]['cutout'] == item['textures']['cutout'], name+' item colour')
                else:
                    require(key == direction+'inactive', 'Power-off transmitter')
        require(len(models) == 17, 'Missing transmitter colour')
        for key in sorted(models):
            cutout = self.resolve(key)[0]['cutout'].removeprefix(self.slot)
            t = self.size // 16
            for stock in [True, False]:
                cap = self.read(cutout, stock).crop((7*t, 6*t, 9*t, 8*t))
                require(cap.getchannel('A').getextrema() == (255, 255), key+' cap corner')
                crops.append(cap.resize((64, 64), 0))
        self.board('cap', crops, 10)
        self.pairs('transmitters', sorted(models), (23, 145))

    def roll(self):
        prefix = 'blueprint_shelf/'
        parts = self.states['blueprint_shelf']['multipart']
        names = [prefix+'blueprint_'+str(i) for i in range(9)]
        require(len(parts) == 60, 'Expected six shelf orientations, nine slots each')
        for name in names:
            flag = name.split('/')[-1]
            choices = [p for p in parts if p['apply']['model'] == self.slot+name]
            require(len(choices) == 6 and all(p['when'][flag] == 'true' for p in choices), name)
        blank = self.models[prefix+'frame']
        for n in [1, 5, 9]:
            elements = blank['elements']+sum((self.models[k]['elements'] for k in names[:n]), [])
            self.models['filled'+str(n)] = {'elements': elements,
                                           'textures': {**blank['textures'], **self.models[names[0]]['textures']}}
        key = 'wooden_device/blueprint_roll'
        source, target = self.read(key, True), self.read(key)
        require(source.getchannel('A').tobytes() == target.getchannel('A').tobytes(), 'Roll aperture')
        self.board('roll', [source, target], 2)
        self.pairs('shelf', ['filled1', 'filled5', 'filled9'], (11, 146))


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path)
    parser.add_argument('jars', type=Path)
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    for ns, method in [('productivetrees', Repairs.amber), ('refinedstorage', Repairs.transmitter),
                       ('immersiveengineering', Repairs.roll)]:
        root = args.output / ns
        with reference(args.jars, *JARS[ns]) as original:
            with ZipFile(root / 'dist' / f'Illustrated-{ns}-128x.zip') as large, \
                    ZipFile(root / 'dist' / f'Illustrated-{ns}-64x.zip') as small:
                require(not inspect(ns, original, [ZipPath(large), ZipPath(small)]), 'Lost model regions')
                for size, pack in [(128, large), (64, small)]:
                    view = Repairs(ns, original, size, root, args.proof)
                    view.pack = pack
                    method(view)
                    print(ns, size, 'verified selected UVs')
