"""Compare the mounted TireLike partials and the separate inventory OBJs. Stage Create beside Offroad."""
from pathlib import Path
from sys import argv

import numpy as np
from PIL import Image
from track_obj import load_mesh, resource, project


def proof(stage, inventory):
    root = stage / 'stock'
    names = ['small_tire', 'tire', 'large_tire', 'monstrous_tire']
    models = ['item/' + name + '/' + ('item' if inventory else name) for name in names]
    models += ['block/rockcutting_wheel/' + ('item' if inventory else 'wheel')]
    size = 207
    result = Image.new('RGB', (len(models) * size, size * 3))
    for col, model in enumerate(models):
        mesh = load_mesh(root, root / 'offroad/models' / (model + '.json'))
        assert mesh
        for row, folder in enumerate(['stock', '128', '64']):
            images = {key: np.asarray(Image.open(resource(stage / folder, key, 'textures', '.png')).convert('RGBA'))
                      for key in {name for name, _, _ in mesh}}
            result.paste(project(mesh, images, size, 24 if inventory else 43), (size * col, size * row))
    return result


if __name__ == '__main__':
    for mode in ('mounted', 'inventory'):
        proof(Path(argv[1]), mode == 'inventory').save(Path(argv[2]) / ('offroad-' + mode + '.png'))
