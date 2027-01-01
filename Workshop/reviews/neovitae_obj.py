"""Project the OBJ samplers in NeoVitae at rest using a binary cutout preview."""
from argparse import ArgumentParser
import json
from pathlib import Path
import re

import numpy as np
from PIL import Image

from bits_obj import project, read_mesh
from check_railways import require


def scenes(assets):
    root = assets / 'neovitae/models/block'
    for model in ['crystallarium_maleficum', 'spira_infernalis', 'vas_maleficum', 'hellfire_forge',
                  'incense_altar', 'tabula_vitae_block']:
        definition = json.loads((root / (model + '.json')).read_text())
        require(definition['flip_v'] and definition['loader'] == 'neoforge:obj', model)
        yield [assets / 'neovitae' / definition['model'].split(':')[1]], None
    for prefix in ['input', 'master', 'output', '']:
        name = prefix + 'routingnode'
        meshes = []
        for variant in ['base', 'core', 'combined']:
            model = json.loads((root / (name + variant + '.json')).read_text())
            require(model['flip_v'] and model['loader'] == 'neoforge:obj', name)
            meshes.append(assets / 'neovitae' / model['model'].split(':')[1])
        yield meshes[:2], None
        yield meshes[2:], None
    for pigment in ['raw', 'invictus', 'ruina', 'nihilum', 'vindicta']:
        key = pigment + '_spiritus_crystal'
        if pigment != 'raw':
            key = 'spiritus_' + key
        yield [root / f'crystal/crystal{n}.obj' for n in range(1, 8)], key


def compare(assets, folder, proof):
    entries = list(scenes(assets))
    roots = [assets] + [folder / 'png' / str(scale) / 'assets' for scale in (128, 64)]
    side = 232
    for index, (files, crystal) in enumerate(entries):
        mesh = []
        for file in files:
            material = re.search(r'map_Kd (.+)', file.with_suffix('.mtl').read_text())[1]
            key = crystal if material == '#crystal' else material.removeprefix('neovitae:block/')
            require(material == '#crystal' or material == 'neovitae:block/' + key, str(file))
            mesh.extend((key, xyz, uv) for _, xyz, uv in read_mesh(file))
        coordinates = np.concatenate([xyz for _, xyz, _ in mesh])
        center = (coordinates.min(0) + coordinates.max(0)) / 2
        span = max(coordinates.max(0) - coordinates.min(0))
        mesh = [(k, (v - center)*3.4/span + .5, uv) for k, v, uv in mesh]
        images = []
        for path in roots:
            photos = {}
            for k in {k for k, _, _ in mesh}:
                source = path / 'neovitae/textures/block' / (k + '.png')
                photos[k] = np.asarray(Image.open(source).convert('RGBA'))
            images.append(photos)
        for key, _, uv in mesh:
            for source, rendered in [(images[0][key], im[key]) for im in images[1:]]:
                def sample(image):
                    w = image.shape[1]
                    x, y = (uv.min(0)*w).round().astype(int)
                    u, v = (uv.max(0)*w).round().astype(int)
                    return image[y:v, x:u, 3]
                original = sample(source)
                if original.any():
                    result = sample(rendered)
                    require(result.any(), key + ' blank OBJ polygon')
                    if (original < 128).all():
                        require((result < 128).all(), key + ' glass became opaque')
                    if (original >= 128).all():
                        require((result >= 128).any(), key + ' solid face missing')
        row = index % 8
        if row == 0:
            board = Image.new('RGB', (side*6, side*4))
        for n, surfaces in enumerate(images):
            board.paste(project(mesh, surfaces, side, 27), ((row % 2 * 3 + n)*side, row // 2 * side))
        if row == 7 or index == len(entries)-1:
            board.save(proof / f'obj-{index // 8}.png')
    print(len(entries), 'OBJ scenes with source and both exports')


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    for arg in ['assets', 'output', 'proof']:
        parser.add_argument(arg, type=Path)
    args = parser.parse_args()
    args.proof.mkdir(exist_ok=True, parents=True)
    compare(args.assets, args.output, args.proof)
