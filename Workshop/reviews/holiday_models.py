"""Archive checks and UV projection helpers for the seasonal decoration packs."""
from collections import defaultdict
from functools import lru_cache
from hashlib import sha256
from io import BytesIO
import json

from PIL import Image


def check(valid, message):
    if not valid:
        raise ValueError(message)


def region(image, uv):
    a, b, c, d = uv
    coords = (min(a, c), min(b, d), max(a, c), max(b, d))
    return image.crop(tuple(round(v * s / 16) for v, s in zip(coords, image.size * 2)))


def resources(archive, ns, folder):
    root = f'assets/{ns}/{folder}/'
    return {path[len(root):-5]: json.loads(archive.read(path))
            for path in archive.namelist() if path.startswith(root) and path.endswith('.json')}


class Models:
    def __init__(self, archive, ns):
        self.prefix = ns + ':block/'
        self.item_prefix = ns + ':item/'
        self.models = resources(archive, ns, 'models/block')
        self.states = resources(archive, ns, 'blockstates')
        self.rectangles = defaultdict(set)
        for name in self.models:
            model = self.resolve(name)
            for element in model.get('elements', []):
                for face in element.get('faces', {}).values():
                    ref = self.texture(model, face)
                    if ref and 'uv' in face:
                        self.rectangles[ref].add(tuple(face['uv']))

    @lru_cache(None)
    def resolve(self, name):
        model = self.models[name]
        parent = model.get('parent', '')
        base = self.resolve(parent[len(self.prefix):]) if parent.startswith(self.prefix) else {}
        return {**base, **model, 'textures': {**base.get('textures', {}), **model.get('textures', {})}}

    def texture(self, model, face):
        tex = face['texture']
        seen = set()
        while tex.startswith('#') and tex not in seen:
            seen.add(tex)
            tex = model['textures'].get(tex[1:], tex)
        if tex.startswith(self.prefix):
            return tex[len(self.prefix):]
        if tex.startswith(self.item_prefix):
            return 'item/' + tex[len(self.item_prefix):]

    def view(self, name, facing, tiles, size, pad=0):
        """Draw the axis-aligned faces using their source UVs, including UV rotations and flips."""
        model = self.resolve(name)
        axis = {'north': 2, 'south': 2, 'east': 0, 'west': 0, 'up': 1, 'down': 1}[facing]
        result = Image.new('RGBA', (size + 2 * pad, size + 2 * pad))

        def project(x, y, z):
            u, v = {'north': (16 - x, 16 - y), 'south': (x, 16 - y), 'east': (16 - z, 16 - y),
                    'west': (z, 16 - y), 'up': (x, z), 'down': (x, 16 - z)}[facing]
            return pad + round(u * size / 16), pad + round(v * size / 16)

        for element in sorted(model['elements'], key=lambda e: e['from'][axis], reverse=facing in ('north',
                              'west', 'down')):
            face = element.get('faces', {}).get(facing)
            if not face or 'uv' not in face:
                continue
            key = self.texture(model, face)
            if key not in tiles:
                continue
            a, b = project(*element['from'])
            c, d = project(*element['to'])
            uv = face['uv']
            tile = region(tiles[key], uv)
            if not tile.getbbox() or a == c or b == d:
                continue
            if uv[2] < uv[0]:
                tile = tile.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            if uv[3] < uv[1]:
                tile = tile.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
            tile = tile.rotate(-face.get('rotation', 0), expand=True)
            tile = tile.resize((abs(c - a), abs(d - b)), Image.Resampling.NEAREST)
            position = (min(a, c), min(b, d))
            rotation = element.get('rotation', {})
            if rotation.get('angle') and rotation.get('axis') == 'z' and facing in ('north', 'south'):
                plane = Image.new('RGBA', result.size)
                plane.alpha_composite(tile, position)
                angle = rotation['angle'] * (-1 if facing == 'north' else 1)
                result.alpha_composite(plane.rotate(angle, center=project(*rotation['origin'])))
            else:
                result.alpha_composite(tile, position)
        return result


def inspect(archive, ns, pack, models, size, skipped, items=()):
    prefix = f'assets/{ns}/textures/block/'
    extra = {f'assets/{ns}/textures/{item}.png': item for item in items}
    images, originals, animations = {}, {}, {}

    def paths(z):
        return {key for key in z.namelist() if key in extra or (
            key.startswith(prefix) and not key.endswith(('/', '/desktop.ini')))}

    wanted = paths(archive) - {prefix + name + '.png' for name in skipped}
    check(paths(pack) == wanted, 'Block inventory changed')
    digest = sha256()
    checked = matched = 0
    for key in sorted(wanted):
        data = pack.read(key)
        digest.update(key.encode() + b'\0' + sha256(data).digest())
        if not key.endswith('.png'):
            check(json.loads(data) == json.loads(archive.read(key)), key + ' animation timing')
            continue
        name = extra.get(key, key[len(prefix):-4])
        source = Image.open(BytesIO(archive.read(key))).convert('RGBA')
        atlas = Image.open(BytesIO(data)).convert('RGBA')
        check(atlas.size == tuple(v * size // 16 for v in source.size), name + ' layout')
        if key + '.mcmeta' in wanted:
            n = atlas.height // atlas.width
            frames = [atlas.crop((0, i * atlas.width, atlas.width, (i + 1) * atlas.width)) for i in range(n)]
            check(n == 1 or len({frame.tobytes() for frame in frames}) > 1, name + ' no animation')
            animations[name] = frames
            atlas = frames[0]
            source = source.crop((0, 0, source.width, source.width))
        originals[name] = source
        images[name] = atlas
        alpha = source.getchannel('A').resize(atlas.size, Image.Resampling.NEAREST)
        actual = atlas.getchannel('A')
        check(actual.getextrema() == alpha.getextrema(), name + ' transparency')
        matched += int(actual.tobytes() == alpha.tobytes())
        for uv in models.rectangles[name]:
            if region(alpha, uv).getbbox():
                check(region(actual, uv).getbbox(), (name, uv))
                checked += 1
    print(ns, size, len(wanted), 'members,', checked, 'UVs,', matched, 'exact masks,', digest.hexdigest())
    return originals, images, animations


def views(models, samples, textures, size, destination):
    sheet = Image.new('RGB', (size * 6, size * ((len(samples) + 5) // 6)), '#757580')
    for i, (key, side) in enumerate(samples):
        sample = models.view(key, side, textures, size)
        check(sample.getbbox(), 'Empty view ' + key + ' ' + side)
        sheet.paste(sample, (i % 6 * size, i // 6 * size), sample)
    sheet.save(destination)
