"""Inspect both UV conventions for the two anchor OBJs, which omit flip_v."""
from pathlib import Path
from sys import argv

import numpy as np
from PIL import Image
from bits_obj import project, read_mesh, resource
import json


stage = Path(argv[1])
result = Image.new('RGB', (880, 660))
for index, key in enumerate(['anchor', 'anchor_rope']):
    source = stage / 'stock/create_high_seas/models/block/anchor'
    data = json.loads((source / (key + '.json')).read_text())
    path = resource(stage / 'stock', data['model'])
    maps = [line.split()[1] for line in path.with_suffix('.mtl').read_text().splitlines()
            if line.startswith('map_Kd ')]
    assert maps == [data['textures']['particle']]
    faces = read_mesh(path)
    for col in range(2):
        mesh = [(name, (pos - [0.5, 0.75, 0.5]) * 3 + 0.5,
                 uv if not col else np.abs(uv - [0, 1])) for name, pos, uv in faces]
        for row, version in enumerate(['stock', '128', '64']):
            image = np.asarray(Image.open(resource(stage / version, maps[0], 'textures', '.png')).convert('RGBA'))
            images = {name: image for name, _, _ in mesh}
            result.paste(project(mesh, images, 220, 15), ((2 * index + col) * 220, row * 220))
result.save(argv[2])
