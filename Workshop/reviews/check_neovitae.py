"""Verify the NeoVitae production archives, dynamic textures, UV regions and state families."""
from argparse import ArgumentParser
from collections import defaultdict
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

import numpy as np
from PIL import Image

from check_railways import ROOT, require

JAR = 'neovitae-1.21.1-1.1.48.jar'
PREFIX = 'assets/neovitae/textures/'
EXTRA = set(json.loads((ROOT / 'Packs/neovitae/placed-textures.json').read_text()))


def faces(stock):
    models = {}
    for name in stock.namelist():
        if name.startswith('assets/neovitae/models/') and name.endswith('.json'):
            models['neovitae:' + name.split('/models/')[1][:-5]] = json.loads(stock.read(name))

    def resolve(model):
        parent = models.get(model.get('parent'))
        base = resolve(parent) if parent else {}
        return {**base, **model, 'textures': {**base.get('textures', {}), **model.get('textures', {})}}

    uv = defaultdict(set)
    for definition in models.values():
        model = resolve(definition)
        for element in model.get('elements', ()):
            for face in element.get('faces', {}).values():
                texture = face['texture']
                for _ in range(8):
                    if not texture.startswith('#'):
                        break
                    texture = model['textures'].get(texture[1:], texture)
                if texture.startswith('neovitae:block/') and face.get('uv'):
                    a, b, c, d = face['uv']
                    if a != c and b != d:
                        uv[texture[9:]].add((min(a, c), min(b, d), max(a, c), max(b, d)))
    geo = json.loads(stock.read('assets/neovitae/geo/block/ara_vitae.geo.json'))['minecraft:geometry'][0]
    for bone in geo['bones']:
        for part in bone.get('cubes', []):
            for face in part['uv'].values():
                x, y = face['uv']
                w, h = face['uv_size']
                box = (min(x, x+w)/4, min(y, y+h)/4, max(x, x+w)/4, max(y, y+h)/4)
                uv['block/altar'].add(box)
                if bone['name'].startswith('rod'):
                    uv['block/altar_glow'].add(box)
    return uv


def frame(art, index):
    w = art.width
    return art.crop((0, index*w, w, (index+1)*w))


def extract(art, rect):
    return art.crop(tuple(round(v * art.width / 16) for v in rect))


def verify(stock, pack, output, size, proof):
    def inventory(archive):
        return {k[len(PREFIX):-4] for k in archive.namelist() if k.startswith(PREFIX + 'block/') and k.endswith('.png')}

    keys = inventory(stock)
    require(len(keys) == 299 and keys == inventory(pack) and len(EXTRA) == 43, 'Inventory')
    regions = faces(stock)
    require(regions.keys() <= keys, 'Unresolved model UVs')
    digest = sha256()
    frames = timelines = 0
    results = {}
    for key in sorted(keys | EXTRA):
        path = PREFIX + key + '.png'
        data = pack.read(path)
        require(data == (output / 'png' / str(size) / path).read_bytes(), key + ' stale proof')
        digest.update((key + '.png').encode() + b'\0' + sha256(data).digest())
        original = Image.open(BytesIO(stock.read(path))).convert('RGBA')
        art = Image.open(BytesIO(data)).convert('RGBA')
        results[key] = art
        require(art.getbbox() and art.width >= size and art.width % size == 0, key + ' wrong size')
        require(art.height * original.width == art.width * original.height, key + ' aspect')
        if original.getchannel('A').getextrema() == (255, 255):
            require(art.getchannel('A').getextrema() == (255, 255), key + ' holes')
        if key in EXTRA:
            require(art.getchannel('A').getextrema() == (0, 255), key + ' painted background')
        for rect in regions[key]:
            raw = extract(original, rect)
            new = extract(art, rect)
            if raw.getbbox():
                require(new.getbbox(), f'{key} {rect} empty model sample')
            if raw.getchannel('A').getextrema() == (255, 255):
                require(new.getchannel('A').getextrema()[0] >= 128, f'{key} {rect} hole')
        if path + '.mcmeta' in stock.NameToInfo:
            timelines += 1
            require(json.loads(stock.read(path + '.mcmeta')) == json.loads(pack.read(path + '.mcmeta')), key)
            count = original.height // original.width
            slots = [frame(art, i) for i in range(count)]
            require(all(im.getbbox() for im in slots), key + ' empty animation cell')
            phases = {sha256(im.tobytes()).digest() for im in slots}
            require(len(phases) == (5 if key == 'block/ritual_anchor_glow' else count), key + ' motion')
            frames += count
        if key in {'block/altar', 'block/athanor'}:
            edge = 46 if key.endswith('altar') else 32
            require(art.getbbox()[3] <= edge * art.width // 64, key + ' island spill')
        if key in {'block/athanor_grill_glow', 'block/pillar_base_accent', 'block/pillar_mid_accent',
                   'block/ritual_anchor_glow'}:
            rgba = np.asarray(art)
            require((rgba[:, :, 0] == rgba[:, :, 1]).all() and (rgba[:, :, 1] == rgba[:, :, 2]).all(),
                    key + ' non-neutral tint')
        if key == 'block/blood_tank':
            opacity = np.asarray(extract(art, [1, 2, 4, 6]))[:, :, 3]
            require(0.03 < (opacity >= 128).mean() < .32, 'Tank window obscured')
        if key == 'block/blood_lantern':
            for i in range(count):
                cap = extract(frame(art, i), (12, 12, 16, 16))
                require(cap.getchannel('A').getextrema() == (255, 255), 'BDcraft lantern lid')
    require(timelines == 15, 'Unexpected playback')
    for key, art in results.items():
        if key.endswith('_e'):
            base = np.asarray(results[key[:-2]])
            emissive = np.asarray(art)
            visible = emissive[:, :, 3] == 255
            require(np.max(abs(base[visible].astype(int) - emissive[visible])) <= 2, key + ' glow offset')
    for key in ['block/strong_tau', 'block/weak_tau']:
        first = 2 if key.endswith('strong_tau') else 1
        require(results[key].tobytes() == results[key + '_' + str(first)].tobytes(), key + ' historical alias')
        for age in range(8):
            name = key[6:] + '_stage' + str(age)
            model = json.loads(stock.read('assets/neovitae/models/block/' + name + '.json'))
            require(model['textures']['cross'] == 'neovitae:' + key + '_' + str(max(first, age + 1)), name)
    for type_name in ['', 'swift_', 'hellforged_']:
        prefix = 'block/sanguine_crafter/' + type_name + 'sanguine_casing_'
        for key in keys:
            if key.startswith(prefix):
                edges = key[len(prefix):].split('_')[0]
                for side, box in zip('trbl', [(4, 0, 12, 1), (15, 4, 16, 12), (4, 15, 12, 16), (0, 4, 1, 12)]):
                    other = prefix + (side if side in edges else 'open')
                    expected = extract(results[other], box)
                    require(expected.tobytes() == extract(results[key], box).tobytes(), key + ' ' + side)
    repeat = Image.new('RGBA', (8*size, 6*size))
    names = ['dungeon/dungeon_' + k for k in ['stone', 'brick1', 'brick2', 'brick3', 'smallbrick', 'tile']]
    names += ['sands_of_vitae', 'bloodstone_brick', 'obsidian_tile_path', 'stone_brick_path', 'wood_tile_path',
              'worn_stone_brick_path']
    for index, name in enumerate(names):
        for y in range(2):
            for x in range(2):
                repeat.paste(results['block/' + name], ((2*(index % 4) + x)*size, (2*(index // 4) + y)*size))
    repeat.save(proof / f'repeats-{size}.png')
    print(size, len(results), 'paths', sum(map(len, regions.values())), 'regions', timelines, 'timelines',
          frames, 'frames', digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    for arg in ['jars', 'output', 'proof']:
        parser.add_argument(arg, type=Path)
    args = parser.parse_args()
    args.proof.mkdir(exist_ok=True, parents=True)
    source = args.jars / JAR
    pin = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public'][JAR][0]
    require(sha256(source.read_bytes()).hexdigest() == pin, 'Wrong JAR')
    with ZipFile(source) as original_jar:
        for resolution in (128, 64):
            with ZipFile(args.output / 'dist' / f'Illustrated-neovitae-{resolution}x.zip') as archive:
                verify(original_jar, archive, args.output, resolution, args.proof)
