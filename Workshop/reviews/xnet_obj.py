"""Inspect XNet's three declared OBJ models with the stock and both Illustrated material maps."""
import json
import sys
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

import numpy as np
from PIL import Image
import immersive_obj as obj


def compare(jar, directory, evidence):
    obj.ASSETS = 'assets/xnet/'
    proof = Image.new('RGB', (3 * 192, 3 * 192))
    for i, key in enumerate(('antenna', 'antenna_base', 'antenna_dish')):
        model = json.loads(jar.read(obj.ASSETS + 'models/block/' + key + '.json'))
        assert model['loader'] == 'neoforge:obj' and model['flip_v']
        mesh = model['model'].split(':')[1]
        faces = list(obj.geometry(jar, mesh, {}))
        materials = {name for name, _, _ in faces}
        assert materials and materials <= {'xnet:block/antenna', 'xnet:block/antenna_dish'}
        for _, _, face in faces:
            assert (face[:, 3:] >= -0.0001).all() and (face[:, 3:] <= 1.0001).all()
        print(key, len(faces), materials)
        for j, scale in enumerate((0, 128, 64)):
            samples = {}
            for name in materials:
                png = obj.ASSETS + 'textures/' + name.split(':')[1] + '.png'
                pixels = (directory / str(scale) / png).read_bytes() if scale else jar.read(png)
                samples[name] = np.asarray(Image.open(BytesIO(pixels)).convert('RGBA'))
            proof.paste(obj.projections(faces, samples.get, 192, 32), (192 * i, 192 * j))
    proof.save(evidence)


if __name__ == '__main__':
    with ZipFile(sys.argv[1]) as archive:
        compare(archive, Path(sys.argv[2]), sys.argv[3])
