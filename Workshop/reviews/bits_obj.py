"""Orthographic UV inspection of the pinned BnB giant wheel. Requires Pillow and NumPy."""
from argparse import ArgumentParser
import json
from pathlib import Path

import numpy as np
from PIL import Image

from check_railways import require


def resource(assets, key, folder='', extension=''):
    namespace, relative = key.split(':', 1)
    return assets / namespace / folder / (relative + extension)


def read_model(assets):
    files = assets / 'bits_n_bobs/models'
    item = json.loads((files / 'item/gigantic_cogwheel.json').read_text())
    require(item['parent'] == 'bits_n_bobs:block/gigantic_cogwheel/cogwheel', 'Changed item')
    model = json.loads(resource(assets, item['parent'], 'models', '.json').read_text())
    require(model.get('flip_v') and model['loader'] == 'neoforge:obj', 'Changed OBJ sampler')
    return model


def read_mesh(file):
    positions = []
    texcoords = []
    faces = []
    for line in file.read_text().splitlines():
        parts = line.split()
        if not parts:
            continue
        if parts[0] == 'v':
            positions.append([float(v) for v in parts[1:4]])
        if parts[0] == 'vt':
            u, v = map(float, parts[1:3])
            texcoords.append([u, 1.0 - v])
        if parts[0] == 'usemtl':
            material = parts[1]
        if parts[0] == 'f':
            points, coords = [], []
            for corner in parts[1:]:
                pos, uv = map(int, corner.split('/')[:2])
                points.append(positions[pos - 1])
                coords.append(texcoords[uv - 1])
            faces.append((material, np.array(points), np.array(coords)))
    return faces


def project(mesh, images, size, tilt):
    spin = np.radians(-24)
    angle = np.radians(tilt)
    ex = np.array([-np.cos(spin), 0, -np.sin(spin)])
    ez = np.array([np.sin(spin) * np.cos(angle), np.sin(angle), -np.cos(spin) * np.cos(angle)])
    basis = np.array([ex, np.cross(ex, ez), ez]).T
    z_buffer = np.full((size, size), -np.inf)
    pixels = np.full((size, size, 3), (45, 51, 58), dtype=np.uint8)
    for material, points, texcoords in mesh:
        projected = (points - 0.5) @ basis
        projected[:, :2] = projected[:, :2] * (size * 0.188) + size * 0.5
        normal = np.cross(points[1] - points[0], points[2] - points[0])
        length = np.linalg.norm(normal)
        if length < 1e-10:
            continue
        light = 0.52 + 0.48 * abs(normal @ [-0.24, 0.92, -0.29]) / length
        sprite = images[material]
        for i in range(2, len(points)):
            indices = [0, i - 1, i]
            a, b, c = projected[indices]
            lo = np.floor(np.minimum(np.minimum(a, b), c)).astype(int).clip(0, size)
            hi = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int).clip(0, size)
            y, x = np.mgrid[lo[1]:hi[1], lo[0]:hi[0]]
            matrix = np.array([b[:2] - a[:2], c[:2] - a[:2]])
            if abs(np.linalg.det(matrix)) < 1e-9:
                continue
            offsets = np.column_stack([x.ravel(), y.ravel()]) + 0.5 - a[:2]
            uv = offsets @ np.linalg.inv(matrix)
            weights = np.column_stack([1 - uv.sum(axis=1), uv])
            depth = weights @ projected[indices, 2]
            keep = (weights.min(axis=1) >= -1e-7) & (depth >= z_buffer[y, x].ravel())
            if not keep.any():
                continue
            st = weights[keep] @ texcoords[indices]
            dims = np.array(sprite.shape[:2][::-1])
            u, v = np.floor(st * dims).astype(int).clip(0, dims - 1).T
            samples = sprite[v, u]
            visible = samples[:, 3] >= 128
            rows, cols = y.ravel()[keep][visible], x.ravel()[keep][visible]
            z_buffer[rows, cols] = depth[keep][visible]
            pixels[rows, cols] = samples[visible, :3] * light
    return Image.fromarray(pixels)


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    for arg in ['assets', 'output', 'proof']:
        parser.add_argument(arg, type=Path)
    args = parser.parse_args()
    model = read_model(args.assets)
    mesh = read_mesh(resource(args.assets, model['model']))
    args.proof.mkdir(parents=True, exist_ok=True)
    size = 560
    result = Image.new('RGB', (3 * size, 2 * size))
    for column, tree in enumerate([args.assets] + [args.output / 'png' / str(n) / 'assets' for n in (128, 64)]):
        images = {}
        for material, name in model['textures'].items():
            png = resource(tree, name, 'textures', '.png')
            images[material] = np.asarray(Image.open(png).convert('RGBA'))
        for row, tilt in enumerate((76, 22)):
            result.paste(project(mesh, images, size, tilt), (column * size, row * size))
    result.save(args.proof / 'giant.png')
    print(model['model'], len(mesh), 'faces')
