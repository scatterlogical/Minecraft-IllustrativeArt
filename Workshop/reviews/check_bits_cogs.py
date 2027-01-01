"""Measure the giant-cog conflict. Pass the same extracted assets folder as bits_obj.py."""
from argparse import ArgumentParser
import json
from pathlib import Path

import numpy as np

from bits_obj import read_model, read_mesh, resource
from check_railways import require


def cuboids(assets, key):
    data = json.loads(resource(assets, key, 'models', '.json').read_text())
    edges = []
    for box in data['elements']:
        x, y, z = np.array(box['from']) - 8
        u, v, w = np.array(box['to']) - 8
        if min(y, v) > 0 or max(y, v) < 0:
            continue
        points = np.array([[x, z], [u, z], [u, w], [x, w]])
        transform = box.get('rotation', {})
        angle = np.radians(transform.get('angle', 0))
        if angle:
            require(transform['axis'] == 'y', key)
            pivot = np.array(transform['origin'])[::2] - 8
            c, s = np.cos(angle), np.sin(angle)
            points = (points - pivot) @ np.array([[c, -s], [s, c]]) + pivot
        edges.extend(zip(points, np.roll(points, -1, axis=0)))
    return edges


def sections(mesh):
    edges = []
    for _, points, _ in mesh:
        crossing = []
        for p, q in zip(points, np.roll(points, -1, axis=0)):
            if (p[1] > 0.5) != (q[1] > 0.5):
                hit = p + (0.5 - p[1]) / (q[1] - p[1]) * (q - p)
                crossing.append((hit[::2] - 0.5) * 16)
        if len(crossing) == 2:
            edges.append(crossing)
    return edges


def radii(edges, degrees):
    # Outermost intersection along each ray in the plane through the shaft midpoint.
    theta = np.radians(degrees)
    x, z = np.cos(theta), np.sin(theta)
    result = np.zeros_like(theta)
    with np.errstate(divide='ignore', invalid='ignore'):
        for (a, b), (u, v) in edges:
            determinant = x * (v - b) - z * (u - a)
            distance = (a * v - b * u) / determinant
            fraction = (a * z - b * x) / determinant
            valid = (fraction >= -1e-8) & (fraction <= 1 + 1e-8) & (np.abs(determinant) > 1e-9)
            result = np.maximum(result, np.where(valid, distance, 0))
    return result


def pitch(edges, threshold, count):
    radii_by_angle = radii(edges, np.arange(7200) / 20)
    raised = radii_by_angle > threshold
    starts, = np.where(raised & ~np.roll(raised, 1))
    require(len(starts) == count, 'Unexpected number of tips')
    spacing = np.diff(np.append(starts, starts[0] + len(raised))) / 20
    require(abs(spacing - 360 / count).max() < 0.11, 'Uneven tip pitch')
    require(np.all(raised[::7200 // count]), 'Unexpected tooth phase')
    return radii_by_angle


def measure(assets):
    model = read_model(assets)
    filename = 'bits_n_bobs:models/block/gigantic_cogwheel/slightly_less_gigantic_cogwheel.obj'
    require(model['model'] == filename, 'Recheck OBJ selection')
    states = json.loads((assets / 'bits_n_bobs/blockstates/gigantic_cogwheel.json').read_text())['variants']
    require(set(states) == {'axis=' + axis for axis in 'xyz'}, 'Changed axes')
    require({s['model'] for s in states.values()} == {'bits_n_bobs:block/gigantic_cogwheel/cogwheel'}, 'Model')
    giant = pitch(sections(read_mesh(resource(assets, filename))), 39, 32)
    profiles = {}
    for prefix in ('create:block/', 'bits_n_bobs:block/material_cogwheel/'):
        for size in ('', 'large_'):
            for suffix in ('', '_shaftless'):
                key = prefix + size + 'cogwheel' + suffix
                profile = pitch(cuboids(assets, key), 14.5 if size else 8.8, 16 if size else 8)
                print(key, 'teeth', 16 if size else 8, 'tip', profile[0], 'gap', profile[225 if size else 450])
                if not size:
                    profiles[key] = profile
    for key in ['small_cogwheel', 'encased_cogwheel']:
        edges = cuboids(assets, 'bits_n_bobs:block/flanged_gear/' + key)
        profiles[key] = radii(edges, np.arange(7200) / 20)
        print(key, 'cardinal', profiles[key][0], 'half pitch', profiles[key][450])
    # 7200 giant positions at 0.05 degree increments, five reverse pinion turns. The giant's
    # offsets are 22.5 and 0. The pinion is three steps away, hence the opposite parity.
    print('giant tip centres', giant[::225].min(), giant[::225].max())
    for name, profile in profiles.items():
        collisions = []
        for offset in (0, 450):
            for direction in range(0, 7200, 1800):
                time = np.arange(7200)
                radius = giant[(direction + offset + time) % 7200]
                facing = profile[(direction + 3600 + (450 - offset) - 5 * time) % 7200]
                collisions.append(radius + facing - 48)
        overlap = np.array(collisions)
        count = (overlap > 0).sum(axis=1)
        print(name, 'centreline overlap samples', count.min(), count.max(), '/7200', 'worst signed', overlap.max())
        if name.startswith(('small_', 'encased_')):
            require(overlap.max() < 0, 'Flange gap has changed')
        else:
            require(count.min() > 0, 'Ordinary collision changed')
    # At each 40-tooth tip, the normal pinion would be midway between its teeth.
    # Compare the same ray for the flanged variant at exactly the same position.
    for key in ['bits_n_bobs:block/material_cogwheel/cogwheel', 'small_cogwheel', 'encased_cogwheel']:
        face = profiles[key]
        print(key, 'clearance to shaft at 0 and 22.5 degrees', 48 - face[0], 48 - face[450])
    # Verify pitch and contact phase independently of radius. Angles below use Create's positive
    # spin convention. Adjacent cogs have opposite parity, diagonal small/large pairs equal parity.
    for even in (True, False):
        small = 22.5 if even else 0
        large = 22.5 if even else 11.25
        opposite = 0 if even else 22.5
        for direction in (0, 90, 180, 270):
            for tick in np.arange(0, 360, 0.125):
                def phased(pitch_a, pitch_b, a, b, ray):
                    return ((ray - a) / pitch_a + (ray + 180 - b) / pitch_b) % 1
                require(abs(phased(45, 45, small + tick, opposite - tick, direction) - 0.5) < 1e-8,
                        'Adjacent small cogs')
                require(abs(phased(22.5, 45, large + tick, small - 2 * tick, direction + 45) - 0.5) < 1e-8,
                        'Diagonal large and small cogs')
                require(abs(phased(9, 45, small + tick, opposite - 5 * tick, direction) - 0.5) < 1e-8,
                        'Hypothetical 40 to 8 phase')
    print('Ratio requires', 5 * 8, 'tips. Existing OBJ tips', 32)


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('assets', type=Path)
    measure(parser.parse_args().assets)
