"""Check standalone track OBJs. Netting is matted over slate to show its weave in the opaque probe."""
import json
from pathlib import Path
from sys import argv

import numpy as np
from PIL import Image
from bits_obj import read_mesh, project, resource


def load_mesh(root, name):
    model = json.loads(name.read_text())
    if 'loader' not in model:
        assert set(model['textures']) == {'particle'} and not model.get('elements')
        return []
    assert model['loader'] == 'neoforge:obj' and model['flip_v']
    file = resource(root, model['model'])
    bindings = {}
    material = next((line.split()[1] for line in file.read_text().splitlines() if line.startswith('mtllib ')), None)
    library = file.with_name(material) if material else file.with_suffix('.mtl')
    for line in library.read_text().splitlines():
        if line.startswith('newmtl '):
            group = line.split()[1]
        if line.startswith('map_Kd '):
            bindings[group] = model['textures'][line.split()[1].removeprefix('#')]
    return [(bindings[key], points, uv) for key, points, uv in read_mesh(file)]


def render(root, mesh):
    images = {}
    for key in {name for name, _, _ in mesh}:
        image = Image.open(resource(root, key, 'textures', '.png')).convert('RGBA')
        if key.endswith('track_netting'):
            assert image.getchannel('A').getextrema() == (100, 100)
            image = Image.alpha_composite(Image.new('RGBA', image.size, '#859399'), image)
        images[key] = np.asarray(image)
    return project(mesh, images, 310, 29)


if __name__ == '__main__':
    stage = Path(argv[1])
    base = stage / 'stock/coasterssimulatedextratypes/models/block/track'
    result = Image.new('RGB', (930, 930))
    for col, pattern in enumerate(['bm_steel_net/*tie.json', 'mack_bobsled/*.json', 'mack_bobsled_lifthill/*.json']):
        mesh = [face for name in sorted(base.glob(pattern)) for face in load_mesh(stage / 'stock', name)]
        assert mesh
        for row, variant in enumerate(['stock', '128', '64']):
            result.paste(render(stage / variant, mesh), (310 * col, 310 * row))
    result.save(argv[2])
