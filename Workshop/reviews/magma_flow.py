"""Verify the moving windows used by Create Abyss 3.4.8 without retaining the native frame stacks."""
from io import BytesIO
from sys import argv
from zipfile import ZipFile
import json

import numpy as np
from PIL import Image


def check(path, strips, exported):
    with ZipFile(path) as archive:
        images = [np.asarray(Image.open(BytesIO(archive.read(
            'assets/create_abyss/textures/block/' + name + '.png'))).convert('RGBA')) for name in strips]
    base, glow = images
    height, width, _ = base.shape
    assert width == 8 * height and glow.shape == base.shape
    assert height in (16, 32) and base[:, :, 3].min() == 255
    assert 0.2 < (glow[:, :, 3] >= 128).mean() < 0.8
    for image in images:
        for axis in (0, 1):
            data = image.astype(float)
            delta = np.abs(data - np.roll(data, 1, axis=axis))
            if exported:
                assert delta.take(0, axis=axis).mean() <= delta.mean() * 2
        for sign in (1, -1):
            # Negative-facing blocks invert the coordinate and subtract one before floorMod.
            starts = [(pos if sign == 1 else -pos - 1) % 8 * height for pos in range(-8, 8)]
            if sign < 0:
                starts.reverse()
            for frame in range(width + 1):
                columns = [(start + np.arange(height) - frame) % width for start in starts]
                assembled = image[:, np.concatenate(columns)]
                expected = np.roll(image, frame, axis=1)
                assert np.array_equal(assembled, np.tile(expected, (1, 2, 1)))
    print(path, width, 'phases, both directions, both layers, two full periods')


with ZipFile(argv[1]) as jar:
    sources = json.loads(jar.read('assets/minecraft/atlases/blocks.json'))['sources']
    flows = [s for s in sources if s['type'] == 'create_abyss:magma_flow']
    assert len(flows) == 2 and all(s['tiles'] == 8 and s['frametime'] == 20 for s in flows)
    strips = [s['strip'].split('/')[-1] for s in flows]
    assert strips == ['magma', 'magma_glow']
for filename in argv[1:]:
    check(filename, strips, filename != argv[1])
