"""Offline single-deck PackerMotion poses. Expects extracted assets/gastronomancy and output tree."""
import json
from pathlib import Path
from sys import argv

import numpy as np
from PIL import Image
from scipy.spatial.transform import Rotation
from bits_obj import project


def parse(file):
    def read(count):
        return int.from_bytes(file.read(count), 'big')
    assert read(4) == 1196444977
    groups = {}
    for _ in range(read(4)):
        name = file.read(read(2)).decode()
        data = np.frombuffer(file.read(92 * read(4)), dtype='>f4').reshape(-1, 23)[:, 3:]
        groups[name] = data.reshape(-1, 4, 5)
    assert not file.read() and all(np.isfinite(a).all() for a in groups.values())
    return groups


def draw(groups, clips, intake, phase, delivery, packed, yaw):
    mesh = []
    camera = Rotation.from_euler('y', yaw, degrees=True)

    def part(name, position=(0, 0, 0), orientation=(0, 0, 0, 1)):
        local = Rotation.from_quat(orientation)
        for quad in groups[name]:
            points = local.apply(quad[:, :3]) + position - [0, 14, 0]
            mesh.append((0, camera.apply(points) / 8.7 + 0.5, quad[:, 3:]))

    def sample(clip, name, time):
        keys = np.asarray(clips[clip][name])
        pose = [np.interp(time, keys[:, 0], column) for column in keys.T[1:]]
        part(name, pose[:3], pose[3:])

    part('cabinet')
    part('console.green' if 1.78 <= delivery < 5.12 else 'console.off', (5.12, 12.2, 7.56))
    for i in range(9):
        state = 'off' if delivery >= 5.12 else 'green' if i < packed else 'orange'
        part('indicator.' + state, ((i - 4) * 1.19, 14.51, 7.66))
    for name in clips['dispense']:
        if name in ('box', 'lid') or name.startswith('spark.') and not 5.12 <= delivery < 5.41:
            continue
        sample('dispense', name, delivery)
    for name in ('hatch.upper', 'hatch.lower'):
        sample('intake', name, intake)
    if delivery < 5.12:
        for name in ('box', 'lid'):
            sample('intake' if intake < 1.8 else 'dispense', name, intake if intake < 1.8 else delivery)
    for name in clips['pack']:
        if name.endswith('.food'):
            continue
        side = int(name.startswith('right.'))
        index = side + 2 * int((phase - side) // 2)
        active = intake >= 1.8 and not delivery and side <= phase < 10 and index < 9
        sample('pack', name, phase - index if active else 0)
    return mesh


if __name__ == '__main__':
    source = Path(argv[1])
    with (source / 'packer/mesh.bin').open('rb') as stream:
        groups = parse(stream)
    clips = json.loads((source / 'packer/motion.json').read_text())
    assert clips['format'] == 2
    print(len(groups), sum(map(len, groups.values())))
    poses = [(0.8, 0, 0, 0, 180), (1.8, 3.7, 0, 3, 225), (1.8, 9, 2.71, 9, 180),
             (1.8, 9, 5.21, 9, 145), (1.8, 4, 0, 3, 0)]
    for size in ['stock', '128', '64']:
        root = source if size == 'stock' else Path(argv[2]) / 'png' / size / 'assets/gastronomancy'
        texture = np.asarray(Image.open(root / 'textures/block/packer_sheet.png').convert('RGBA'))
        result = Image.new('RGB', (5 * 342, 342))
        for i, pose in enumerate(poses):
            result.paste(project(draw(groups, clips, *pose), {0: texture}, 342, 19), (i * 342, 0))
        result.save(argv[3] + size + '.png')
