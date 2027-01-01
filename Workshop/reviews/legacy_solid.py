"""Check five dedicated production archives including the Silent Gear hidden column tails."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import Path as ZipPath, ZipFile

from PIL import Image

from check_uv import inspect
from check_railways import ROOT, require


FILES = {
    'create_enchantment_industry': 'create-enchantment-industry-2.5.4b.jar',
    'createthrusters': 'gadgets-and-gizmos-bundled-2.0-pre-release-4.jar',
    'oritech': 'oritech-neoforge-1.21.1-1.2.13.jar',
    'silentgear': 'silent-gear-1.21.1-neoforge-4.2.1.1.jar',
    'sophisticatedstorage': 'sophisticatedstorage-1.21.1-1.6.10.2206.jar'
}


def columns(stock, packs):
    base = 'assets/silentgear/'
    # UV u increases toward the interior along each post. Check the entire overshooting strip,
    # including the endpoints, on all four posts of both variants against the enclosing drum.
    positive = {'south': 0, 'west': 2}
    angles = {'north': 0, 'south': 0, 'east': 2, 'west': 2}
    for name in ('recrystallizer', 'recrystallizer_on'):
        model = json.loads(stock.read(base + 'models/block/' + name + '.json'))
        boxes = model['elements']
        core = next(b for b in boxes if b['from'] == [3, 4, 3] and b['to'] == [13, 10, 13])
        require(model['render_type'] == 'cutout', name)
        require(all(core['faces'][s] == {'uv': [0, 0, 10, 6], 'texture': '#3'} for s in angles), 'Core faces')
        require(model['textures']['0'] == 'silentgear:block/azure_electrum_block', 'Alloy')
        for y, normal in ((0, 'up'), (10, 'down')):
            cover = next(b for b in boxes if b['from'] == [1, y, 1] and b['to'] == [15, y+4, 15])
            require(cover['faces'][normal]['texture'] == '#1' and model['textures']['1'] == 'block/gold_block',
                    'Gold cap')
        found = set()
        for box in boxes:
            for face, definition in box['faces'].items():
                if max(definition['uv']) <= 16:
                    continue
                require(definition == {'uv': [14, 0, 16.5, 6], 'texture': '#0'}, 'Unexpected excess UV')
                require(box.get('rotation', {}).get('angle', 0) == 0, 'Rotation')
                horizontal = angles[face]
                orthogonal = 2 - horizontal
                start, end = box['from'], box['to']
                u = start[horizontal] if face in positive else end[horizontal]
                v = end[horizontal] if face in positive else start[horizontal]
                edge = u + (v - u) * (16 - 14) / (16.5 - 14)
                normal = end if face in ('south', 'east') else start
                require(3 < min(edge, v, normal[orthogonal]) and max(edge, v, normal[orthogonal]) < 13,
                        'Column visible outside drum')
                require(start[1] == 4 and end[1] == 10, 'Column beyond caps')
                found.add(face)
        require(found == set(angles), 'Four pillars')
        for package in packs:
            key = model['textures']['3'].split(':')[1]
            image = Image.open(BytesIO(package.read(base + 'textures/' + key + '.png'))).convert('RGBA')
            unit = image.width // 16
            for y in range(0, image.height, image.width):
                region = image.crop((0, y, unit*10, y + unit*6))
                require(region.getchannel('A').getextrema() == (255, 255), 'Core has holes')


def verify(ns, stock, packages):
    issues = inspect(ns, stock, [ZipPath(z) for z in packages])
    if ns == 'silentgear':
        columns(stock, packages)
        expected = ('silentgear:block/recrystallizer', 'block/azure_electrum_block', (14, 0, 16.5, 6))
        require(not issues or issues == [expected], 'Unexpected Silent Gear UV issue')
        print('Silent Gear overrun enclosed in both states and every core frame')
    else:
        require(not issues, 'Lost solid UVs')
    contract = json.loads((ROOT / f'Packs/{ns}/block-contracts.json').read_text())
    prefix = f'assets/{ns}/textures/'
    for scale, pack in zip((128, 64), packages):
        fingerprint = sha256()
        for key in sorted(contract):
            name = key + '.png'
            data = pack.read(prefix + name)
            fingerprint.update(name.encode() + b'\0' + sha256(data).digest())
            if ns == 'createthrusters' and key == 'block/vector_bearing':
                require(Image.open(BytesIO(data)).width == 2*scale, 'Bearing collapsed')
        print(ns, scale, len(contract), fingerprint.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('jars', type=Path)
    parser.add_argument('release', type=Path)
    args = parser.parse_args()
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    for namespace, filename in FILES.items():
        raw = (args.jars / filename).read_bytes()
        require(sha256(raw).hexdigest() == pins[filename][0], filename)
        if namespace == 'createthrusters':
            with ZipFile(BytesIO(raw)) as bundle:
                raw = bundle.read('META-INF/jarjar/createthrusters-2.0-pre-release-4.jar')

        def path(size):
            file = f'Illustrated-{namespace}-{size}x.zip'
            if (args.release / file).is_file():
                return args.release / file
            return args.release / f'{size}x' / file

        with ZipFile(BytesIO(raw)) as source, ZipFile(path(128)) as hi, ZipFile(path(64)) as lo:
            verify(namespace, source, [hi, lo])
