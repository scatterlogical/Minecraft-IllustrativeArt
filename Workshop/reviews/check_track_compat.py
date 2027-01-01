"""Resolve Steam 'n' Rails states, dynamic partials and parent geometry against packaged material sheets."""
from argparse import ArgumentParser
from collections import defaultdict
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile
import json

from PIL import Image, ImageChops

from check_biomesoplenty import JARS, materials, require

SETS = {'blue_skies': 6, 'byg': 28, 'create_dd': 4, 'natures_spirit': 12, 'tfc': 20}
BASE = 'assets/railways/'


def resolve(archives, ns):
    rail = archives['railways']
    start = 'assets/' + ns + '/textures/'
    keys = {p[len(start):-4] for p in rail.namelist() if p.startswith(start + 'block/track/') and p.endswith('.png')}
    trees = sorted({k.split('/')[2] for k in keys})
    require(len(trees) == SETS[ns], 'Registration changed ' + ns)
    models, parents, regions = {}, {}, defaultdict(set)
    for tree in trees:
        for gauge in ['', '_narrow', '_wide']:
            stem = tree + gauge
            path = BASE + 'blockstates/track_' + ns + '_' + stem + '.json'
            states = json.loads(rail.read(path))['variants']
            base = 'railways:block/track/compat/' + ns + '/' + stem + '/'
            names = {entry['model'] for entry in states.values()} - {'minecraft:block/air'}
            names.update(base + p for p in ['tie', 'segment_left', 'segment_right'])
            require(len(names) == 15 and all(n.startswith(base) for n in names), 'State mapping ' + stem)
            for name in names:
                model = json.loads(rail.read(BASE + 'models/' + name.split(':')[1] + '.json'))
                owner, key = model['parent'].split(':')
                if model['parent'] not in parents:
                    archive = archives[owner]
                    doc = json.loads(archive.read('assets/' + owner + '/models/' + key + '.json'))
                    parents[model['parent']] = doc, list(materials(doc, archive))
                geometry, faces = parents[model['parent']]
                models[stem, name.split('/')[-1]] = geometry, model['textures']
                for slot, (u, v, s, t) in faces:
                    ref = model['textures'].get(slot, '')
                    if ref.startswith(ns + ':'):
                        texture = ref.split(':')[1]
                        require(texture in keys and texture.split('/')[2] == tree, 'Wrong wood ' + ref)
                        region = min(u, s), min(v, t), max(u, s), max(v, t)
                        regions[texture].add(tuple(round(x * 2, 3) for x in region))
    unused = {f'block/track/olive/{tree}/portal_track{mip}_{tree}'
              for tree in ['aspen', 'cypress', 'ghaf', 'maple']
              for mip in ['', '_mip']} if ns == 'natures_spirit' else set()
    require(keys - regions.keys() == unused and len(parents) == 45, 'Unexpected unused sheets or parents')
    print(ns, len(keys), 'sheets', len(models), 'models', sum(map(len, regions.values())), 'UVs')
    return keys, unused, models, regions


def project(models, tree, read, size):
    count = 5 if tree.endswith('_wide') else 3
    margin = (count - 1) * size // 2
    result = Image.new('RGBA', (size * (4 + 2 * count), size * count), '#555e62')
    for row, part in enumerate(['x_ortho', 'cross_ortho', 'teleport']):
        model, textures = models[tree, part]
        for element in sorted(model['elements'], key=lambda e: e['to'][1]):
            face = element['faces'].get('up')
            if not face:
                continue
            sprite = read(textures[face['texture'][1:]].split(':')[1])
            u, v, s, t = (round(n * sprite.width / 16) for n in face['uv'])
            patch = sprite.crop((min(u, s), min(v, t), max(u, s), max(v, t)))
            if u > s:
                patch = patch.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            if v > t:
                patch = patch.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
            patch = patch.rotate(-face.get('rotation', 0), expand=True)
            x, _, y = [margin + round(n * size / 16) for n in element['from']]
            r, _, b = [margin + round(n * size / 16) for n in element['to']]
            patch = patch.resize((r - x, b - y), Image.Resampling.NEAREST)
            shifts = range(-margin // size, 4 - margin // size) if row == 0 else [4 + (row - 1)*count]
            for shift in shifts:
                result.alpha_composite(patch, (x + shift * size, y))
    return result


def check(rail, ns, info, folder, size, evidence):
    keys, unused, models, regions = info
    prefix = 'assets/' + ns + '/textures/'
    digest = sha256()
    with ZipFile(next((folder / ns / 'dist').glob('*-' + str(size) + 'x.zip'))) as bundle:
        require({p for p in bundle.namelist() if p.startswith(prefix + 'block/') and p.endswith('.png')} ==
                {prefix + k + '.png' for k in keys}, 'Inventory ' + ns)
        for key in sorted(keys):
            name = prefix + key + '.png'
            meta = name + '.mcmeta'
            raw = bundle.read(name)
            digest.update(name.encode() + sha256(raw).digest())
            if key in unused:
                other = name.replace('/olive/', '/')
                for z in [rail, bundle]:
                    require(z.read(name) == z.read(other), 'Misplaced duplicate ' + name)
            src = Image.open(BytesIO(rail.read(name))).convert('RGBA')
            dst = Image.open(BytesIO(raw)).convert('RGBA')
            require(dst.size == tuple(n * size // 16 for n in src.size), 'Dimensions ' + key)
            frames = src.height // src.width
            require((meta in bundle.namelist()) == (meta in rail.namelist()) == (frames > 1), 'Timeline ' + key)
            if frames > 1:
                require(json.loads(bundle.read(meta)) == json.loads(rail.read(meta)), 'Playback ' + key)
                digest.update(sha256(bundle.read(meta)).digest())
                require(len({dst.crop((0, i * dst.width, dst.width, (i + 1) * dst.width)).tobytes()
                             for i in range(frames)}) == frames, 'Frozen frames ' + key)
            mask = dst.getchannel('A').resize(src.size, Image.Resampling.NEAREST)
            diff = ImageChops.difference(src.getchannel('A').point(lambda n: 255 if n >= 128 else 0),
                                         mask.point(lambda n: 255 if n >= 128 else 0))
            for i in range(frames):
                for rect in regions[key]:
                    a, b, c, d = map(round, rect)
                    require(not diff.crop((a, b + 32*i, c, d + 32*i)).getbbox(), 'UV ' + key + str(rect))
        if evidence:
            sample = dict(blue_skies='dusk', byg='rainbow_eucalyptus', create_dd='spirit',
                          natures_spirit='olive', tfc='kapok')[ns]
            for z, label in [(rail, 'stock'), (bundle, str(size))]:
                def read(key):
                    return Image.open(BytesIO(z.read(prefix + key + '.png'))).convert('RGBA')
                for gauge in ['', '_wide', '_narrow']:
                    view = project(models, sample + gauge, read, size)
                    view.save(evidence / (ns + gauge + '-' + label + '.png'))
    print(size, digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('jars', type=Path)
    parser.add_argument('out', type=Path)
    parser.add_argument('--evidence', type=Path)
    args = parser.parse_args()
    if args.evidence:
        args.evidence.mkdir(parents=True, exist_ok=True)
    with ZipFile(args.jars / JARS['railways']) as rail, ZipFile(args.jars / JARS['create']) as create:
        for ns in SETS:
            info = resolve(dict(railways=rail, create=create), ns)
            for size in [64, 128]:
                check(rail, ns, info, args.out, size, args.evidence)
