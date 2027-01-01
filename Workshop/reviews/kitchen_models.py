"""Read local JSON model parents and make flat UV previews with element rotations and clipped faces."""
from functools import lru_cache
from io import BytesIO
import json
from math import cos, radians, sin

from PIL import Image, ImageOps

from check_pilot import load, mask, require


class Kitchen:
    def __init__(self, namespace, archive, size, render, proof):
        self.prefix = f'assets/{namespace}/'
        self.slot = namespace + ':block/'
        self.archive = archive
        self.size = size
        self.render = render
        self.proof = proof
        root = self.prefix + 'models/block/'
        self.models = {path[len(root):-5]: json.loads(archive.read(path)) for path in archive.namelist()
                       if path.startswith(root) and path.endswith('.json')}

    @lru_cache(None)
    def resolve(self, key):
        model = self.models[key]
        parent = model.get('parent', '')
        slots, parts = self.resolve(parent[len(self.slot):]) if parent.startswith(self.slot) else ({}, [])
        return {**slots, **model.get('textures', {})}, model.get('elements', parts)

    @lru_cache(None)
    def read(self, name, stock=False):
        path = self.prefix + 'textures/block/' + name + '.png'
        if stock:
            source = load(BytesIO(self.archive.read(path)))
            size = self.size * source.width // 16, self.size * source.height // 16
            return source.resize(size, Image.Resampling.NEAREST)
        return load(self.render / 'png' / str(self.size) / path)

    def faces(self, key):
        slots, parts = self.resolve(key)
        for part in parts:
            for side, face in part['faces'].items():
                selector = face['texture']
                lookup = set()
                while selector.startswith('#'):
                    require(selector not in lookup, key + ' unresolved texture ' + selector)
                    lookup.add(selector)
                    selector = slots.get(selector[1:], '')
                if selector.startswith(self.slot):
                    yield part, side, face, selector[len(self.slot):]

    def verify(self, count):
        root = self.prefix + 'textures/block/'
        paths = {p[len(root):-4] for p in self.archive.namelist() if p.startswith(root) and p.endswith('.png')}
        rows = {r['key'][6:]: r for r in json.loads((self.render / 'catalog.json').read_text())
                if r['key'].startswith('block/') and r['ns'] + ':block/' == self.slot}
        require(paths == rows.keys() and len(rows) == count, 'Block inventory')
        for key, row in rows.items():
            orig, result = self.read(key, True), self.read(key)
            require(orig.size == result.size, key + ' dimensions')
            path = root + key + '.png.mcmeta'
            metadata = json.loads(self.archive.read(path)) if path in self.archive.namelist() else {}
            require(metadata == (row.get('mcmeta') or {}), key + ' playback')
        visited = set()
        solid = 0
        for model in self.models:
            if model.startswith('template_'):
                continue
            for part, side, face, name in self.faces(model):
                if 'uv' not in face:
                    continue
                x, y, a, b = face['uv']
                region = min(x, a), min(y, b), max(x, a), max(y, b)
                if (name, region) in visited or a == x or b == y:
                    continue
                visited.add((name, region))

                def opaque(stock):
                    tile = self.read(name, stock)
                    box = tuple(round(v * tile.size[i % 2] / 16) for i, v in enumerate(region))
                    return mask(tile).crop(box).getextrema() == (255, 255)

                if opaque(True):
                    require(opaque(False), f'{model} {name} lost solid {region}')
                    solid += 1
        print(self.slot, self.size, count, 'paths and', solid, 'solid UV regions')

    def board(self, key, pictures, columns):
        if not self.proof:
            return
        width = max(pic.width for pic in pictures)
        height = max(pic.height for pic in pictures)
        rows = (len(pictures) + columns - 1) // columns
        out = Image.new('RGBA', (columns * width, rows * height), '#424352')
        for i, pic in enumerate(pictures):
            out.alpha_composite(pic, (i % columns * width, i // columns * height))
        out.save(self.proof / f'{key}-{self.size}.png')

    def project(self, key, stock=False, yaw=-26, elevation=46):
        """Approximate visibility by sorting face centres. All distances are in model units."""
        scale = self.size / 16
        width = self.size * 3 // 2
        out = Image.new('RGBA', (width, width))
        layers = []
        for part, side, face, name in self.faces(key):
            if not face.get('uv'):
                continue
            x, y, z = part['from']
            a, b, c = part['to']
            corners = {
                'north': [(a, b, z), (x, b, z), (a, y, z)],
                'south': [(x, b, c), (a, b, c), (x, y, c)],
                'east': [(a, b, c), (a, b, z), (a, y, c)],
                'west': [(x, b, z), (x, b, c), (x, y, z)],
                'up': [(x, b, z), (a, b, z), (x, b, c)],
                'down': [(x, y, c), (a, y, c), (x, y, z)],
            }
            rotation = part.get('rotation', {})

            def project(point):
                ox, oy, oz = rotation.get('origin', [0, 0, 0])
                u, v, w = (n - origin for n, origin in zip(point, (ox, oy, oz)))
                angle = radians(rotation.get('angle', 0))
                ca, sa = cos(angle), sin(angle)
                if rotation.get('axis') == 'x':
                    v, w = v * ca - w * sa, w * ca + v * sa
                elif rotation.get('axis') == 'z':
                    u, v = u * ca - v * sa, v * ca + u * sa
                elif rotation.get('axis') == 'y':
                    u, w = u * ca + w * sa, w * ca - u * sa
                u, v, w = u + ox - 8, v + oy - 8, w + oz - 8
                az, el = radians(yaw), radians(elevation)
                h, d = -u * cos(az) + w * sin(az), u * sin(az) + w * cos(az)
                return (12 + h) * scale, (12 - v * cos(el) - d * sin(el)) * scale, d * cos(el) - v * sin(el)

            (left, top, _), (right, t, near), (u, bottom, far) = map(project, corners[side])
            dx, dy, ex, ey = right - left, t - top, u - left, bottom - top
            det = dx * ey - dy * ex
            if det < 0.001:
                continue
            atlas = self.read(name, stock)
            x, y, a, b = [round(v * atlas.size[i % 2] / 16) for i, v in enumerate(face['uv'])]
            if a == x or b == y:
                continue
            region = atlas.crop((min(x, a), min(y, b), max(x, a), max(y, b)))
            if x > a:
                region = ImageOps.mirror(region)
            if y > b:
                region = ImageOps.flip(region)
            region = region.rotate(-face.get('rotation', 0), expand=True)
            sx, sy = region.width / det, region.height / det
            tx = (ex * top - ey * left) * sx
            ty = (dy * left - dx * top) * sy
            affine = ey * sx, -ex * sx, tx, -dy * sy, dx * sy, ty
            layers.append((near + far, region.transform(out.size, Image.Transform.AFFINE, affine)))
        for _, layer in sorted(layers, key=lambda pair: -pair[0]):
            out.alpha_composite(layer)
        require(out.getbbox(), 'Empty model ' + key)
        return out
