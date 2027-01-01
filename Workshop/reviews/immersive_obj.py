"""Offline IE geometry inspection. This reads authored OBJ coordinates, not a baked client model."""
from collections import defaultdict
from functools import lru_cache
from io import BytesIO
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ASSETS = 'assets/immersiveengineering/'
BLOCK = ASSETS + 'textures/block/'


def objects(node):
    if isinstance(node, list):
        for child in node:
            yield from objects(child)
    if isinstance(node, dict):
        yield node
        for child in node.values():
            yield from objects(child)


def bindings(archive):
    found = defaultdict(list)
    for name in archive.namelist():
        if not (name.startswith(ASSETS + 'models/') and name.endswith('.json')):
            continue
        for model in objects(json.loads(archive.read(name))):
            reference = model.get('model')
            if not isinstance(reference, str) or ':models/block/' not in reference:
                continue
            if not reference.endswith(('.obj', '.obj.ie')):
                continue
            if model.get('loader') == 'neoforge:obj' and not model['flip_v']:
                raise ValueError('Unexpected UV orientation ' + name)
            mesh = reference.split(':')[1]
            found[mesh].append((name, model.get('textures', {})))
    return found


def materials(archive, filename, aliases):
    result = {}
    for row in archive.read(ASSETS + filename).decode().splitlines():
        tokens = row.split()
        if not tokens:
            continue
        if tokens[0] == 'newmtl':
            name = tokens[-1]
        if tokens[0] == 'map_Kd':
            texture = tokens[-1]
            if texture.startswith('#'):
                texture = aliases.get(texture[1:], texture)
            result[name] = texture
    return result


def geometry(archive, mesh, aliases):
    # Saw and wheel faces can forward-reference UVs. Load both vertex streams first.
    rows = [line.split() for line in archive.read(ASSETS + mesh).decode().splitlines() if line.strip()]
    positions = [None] + [tuple(map(float, row[1:4])) for row in rows if row[0] == 'v']
    coordinates = [None] + [(float(row[1]), 1 - float(row[2])) for row in rows if row[0] == 'vt']
    lookup = {}
    section = ''
    for row in rows:
        if row[0] == 'mtllib':
            name = mesh.rsplit('/', 1)[0] + '/' + row[1]
            lookup.update(materials(archive, name, aliases))
        elif row[0] in ('g', 'o') and len(row) > 1:
            section = row[1]
        elif row[0] == 'usemtl':
            texture = lookup.get(row[1], row[1])
        elif row[0] == 'f':
            face = []
            for token in row[1:]:
                vertex, uv = token.split('/')[:2]
                if not uv:
                    break
                face.append(positions[int(vertex)] + coordinates[int(uv)])
            if len(face) >= 3:
                yield texture, section, np.asarray(face)


def projections(faces, sample, size, angle):
    # Orthographic depth buffer. Defer transparent triangles until the shell is in place.
    yaw = np.radians(angle)
    pitch = np.radians(22)
    right = np.array([np.cos(yaw), 0, -np.sin(yaw)])
    up = np.array([-np.sin(yaw) * np.sin(pitch), np.cos(pitch), -np.cos(yaw) * np.sin(pitch)])
    camera = np.stack([right, -up, np.cross(right, up)], axis=1)
    points = np.vstack([face for _, _, face in faces])[:, :3] @ camera
    lower, upper = points.min(axis=0), points.max(axis=0)
    scale = (size - 8) / (upper - lower)[:2].max()
    origin = (lower + upper) / 2
    image = np.full((size, size, 3), [39, 43, 51], dtype=np.uint8)
    depth = np.full((size, size), -np.inf)
    partial = []
    for texture, _, face in faces:
        pixels = sample(texture)
        if pixels is None:
            continue
        screen = (face[:, :3] @ camera - origin) * scale + size / 2
        for i in range(1, len(face) - 1):
            triangle = screen[[0, i, i + 1]]
            left, top, _ = np.maximum(np.floor(triangle.min(0)).astype(int), 0)
            right, bottom, _ = np.minimum(np.ceil(triangle.max(0)).astype(int), size)
            start, end, tip = triangle
            a, b = end - start, tip - start
            normal = np.cross(a, b)
            if abs(normal[2]) < 1e-8:
                continue
            lighting = 0.73 + 0.28 * abs(normal @ np.array([0.33, 0.66, -0.67]) / np.linalg.norm(normal))
            grid_y, grid_x = np.ogrid[top:bottom, left:right]
            x = grid_x + 0.5 - start[0]
            y = grid_y + 0.5 - start[1]
            u = (x * b[1] - y * b[0]) / normal[2]
            v = (y * a[0] - x * a[1]) / normal[2]
            z = start[2] + u * a[2] + v * b[2]
            visible = (u >= 0) & (v >= 0) & (u + v <= 1) & (z > depth[top:bottom, left:right])
            if not visible.any():
                continue
            rows, cols = np.nonzero(visible)
            weights = np.stack([1 - u[visible] - v[visible], u[visible], v[visible]], axis=1)
            uv = weights @ face[[0, i, i + 1], 3:]
            height, width = pixels.shape[:2]
            sx, sy = (uv * [width, height]).astype(int).T
            paint = pixels[sy.clip(0, height - 1), sx.clip(0, width - 1)]
            solid = paint[:, 3] >= 248
            row, col = rows + top, cols + left
            rgb = (paint[:, :3] * lighting).clip(0, 255)
            image[row[solid], col[solid]] = rgb[solid]
            depth[row[solid], col[solid]] = z[visible][solid]
            glass = (~solid) & (paint[:, 3] > 0)
            if glass.any():
                partial.append((z[visible][glass], row[glass], col[glass], rgb[glass], paint[glass, 3:4] / 255))
    for distances, row, col, color, opacity in sorted(partial, key=lambda layer: np.mean(layer[0])):
        visible = distances > depth[row, col]
        result = color * opacity + image[row, col] * (1 - opacity)
        image[row[visible], col[visible]] = result[visible]
    return Image.fromarray(image)


def compare(archive, directory, evidence, angles=(34,)):
    @lru_cache(maxsize=128)
    def sample(texture, size):
        if not texture.startswith('immersiveengineering:block/'):
            return None
        name = BLOCK + texture.split(':block/')[1] + '.png'
        if size:
            path = directory / 'png' / str(size) / name
            data = path.read_bytes()
        else:
            data = archive.read(name)
        image = Image.open(BytesIO(data)).convert('RGBA')
        if name + '.mcmeta' in archive.NameToInfo:
            image = image.crop((0, 0, image.width, image.width))
        return np.asarray(image)

    inventory = bindings(archive)
    sheets = []
    excluded = set()
    keys = set()
    count = 0
    for mesh, choices in sorted(inventory.items()):
        variants = set()
        for name, aliases in choices:
            faces = list(geometry(archive, mesh, aliases))
            sources = tuple(sorted({texture for texture, _, _ in faces}))
            if not faces or sources in variants:
                continue
            variants.add(sources)
            for source in sources:
                if source.startswith('immersiveengineering:block/'):
                    keys.add(source)
                else:
                    excluded.add(source)
            if not any(source.startswith('immersiveengineering:block/') for source in sources):
                continue
            count += 1
            for angle in angles:
                side = 336 if '_multiblock/' in mesh else 224
                card = Image.new('RGB', (3 * side, side + 15), '#232433')
                for j, resolution in enumerate([0, 128, 64]):
                    proof = projections(faces, lambda key: sample(key, resolution), side, angle)
                    card.paste(proof, (j * side, 0))
                label = Path(mesh).name + ' ' + Path(name).name + ' ' + str(angle)
                ImageDraw.Draw(card).text((3, side), label, fill='#ffcf96')
                sheets.append(card)
    print(len(inventory), 'OBJ paths', count, 'distinct bindings', len(keys), 'textures', sorted(excluded))
    for j in range(0, len(sheets), 6):
        batch = sheets[j:j + 6]
        result = Image.new('RGB', (max(card.width for card in batch), sum(card.height for card in batch)))
        offset = 0
        for card in batch:
            result.paste(card, (0, offset))
            offset += card.height
        result.save(evidence / ('mesh-%02d.png' % (j // 6)))
