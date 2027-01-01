"""Independent AdvancedModelBox source inspection and orthographic UV checks for Cataclysm 3.33."""
from dataclasses import dataclass
from math import cos, sin, radians
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZipFile

import numpy as np
from PIL import Image

from check_pilot import require


NAMES = {
    'Abyssal_Egg': 'abyssal_egg',
    'Altar_of_Abyss': 'altar_of_abyss',
    'Altar_of_Amethyst': 'altar_of_amethyst',
    'Altar_of_Fire': 'altar_of_fire/altar_of_fire',
    'Altar_of_Void': 'altar_of_void',
    'Boss_Respawn_Spawner': 'boss_respawner',
    'Cursed_Tombstone': 'cursed_tombstone_off',
    'Door_Of_Seal': 'door_of_seal',
    'EMP': 'emp',
    'Goddess_Statue': 'goddess_statue',
    'Mechanical_Anvil': 'mechanical_fusion_anvil',
}


def transform(x, y, z, rx=0, ry=0, rz=0):
    a, b, c, d, e, f = cos(rx), sin(rx), cos(ry), sin(ry), cos(rz), sin(rz)
    return np.array([[e*c, e*d*b-f*a, e*d*a+f*b, x],
                     [f*c, f*d*b+e*a, f*d*a-e*b, y],
                     [-d, c*b, c*a, z],
                     [0, 0, 0, 1]])


def coordinates(text):
    return tuple(float(n.strip().removesuffix('f')) for n in text.split(','))


@dataclass
class Box:
    name: str
    uv: tuple
    bounds: tuple
    mirror: bool

    def faces(self, matrix):
        u, v = self.uv
        x, y, z, w, h, d, delta = self.bounds
        a, b, c = x+w+delta, y+h+delta, z+d+delta
        x, y, z = x-delta, y-delta, z-delta
        if self.mirror:
            x, a = a, x
        # Each triple is the upper left, upper right and lower left in the unfolded face.
        sides = [
            (u+d, v, w, d, [(x, y, c), (a, y, c), (x, y, z)]),
            (u+d+w, v, w, d, [(x, b, c), (a, b, c), (x, b, z)]),
            (u, v+d, d, h, [(x, y, c), (x, y, z), (x, b, c)]),
            (u+d, v+d, w, h, [(x, y, z), (a, y, z), (x, b, z)]),
            (u+d+w, v+d, d, h, [(a, y, z), (a, y, c), (a, b, z)]),
            (u+2*d+w, v+d, w, h, [(a, y, c), (x, y, c), (a, b, c)])]
        for s, t, i, j, corners in sides:
            if not i or not j:
                continue
            points = [(matrix @ np.array([*xyz, 1]))[:3] for xyz in corners]
            yield tuple(map(int, (s, t, s+i, t+j))), np.array(points)


class Model:
    def __init__(self, source):
        self.offset = {name: coordinates(args) for name, args in re.findall(
            r'this\.(\w+)\.setRotationPoint\(([^)]+)\)', source)}
        self.rotation = {name: coordinates(args) for name, args in re.findall(
            r'this\.setRotationAngle\(this\.(\w+), ([^)]+)\)', source)}
        self.parent = {child: parent for parent, child in re.findall(
            r'this\.(\w+)\.addChild\(\(BasicModelPart\)this\.(\w+)\)', source)}
        self.boxes = []
        for name, u, v, args, mirror in re.findall(
                r'this\.(\w+)\.setTextureOffset\((\d+), (\d+)\)\.addBox\(([^)]+), (true|false)\)', source):
            self.boxes.append(Box(name, (int(u), int(v)), coordinates(args), mirror == 'true'))
        require(len(self.boxes) == source.count('.addBox(') > 0, 'Unparsed model geometry')
        self.extent = tuple(int(s) for s in re.findall(r'this\.tex(?:Width|Height) = (\d+);', source))
        if 'sub_gear' in self.offset:
            require('this.gear.rotateAngleZ -= ageInTicks * 0.1f' in source, 'Changed gear drive')
            for gear in ['sub_gear', 'sub_gear2']:
                require(f'this.{gear}.rotateAngleZ += ageInTicks * 0.2f' in source, 'Changed pinion drive')

    def faces(self, elapsed=0):
        def pose(name):
            point = self.offset[name]
            a, b, c = self.rotation.get(name, (0, 0, 0))
            if name == 'gear':
                c -= elapsed * 0.1
            if name.startswith('sub_gear'):
                c += elapsed * 0.2
            if name == 'fetus':
                b -= elapsed * 0.01
            matrix = transform(*point, a, b, c)
            return pose(self.parent[name]) @ matrix if name in self.parent else matrix

        for box in self.boxes:
            yield from box.faces(pose(box.name))


def read_models(jar, cfr):
    """Use the provided local CFR jar to read only the constructors belonging to this pinned archive."""
    base = 'com/github/L_Ender/cataclysm/client/model/block/'
    with TemporaryDirectory() as temp:
        out = Path(temp)
        bundle = out / 'constructors.jar'
        with ZipFile(bundle, 'w') as classes:
            for name in NAMES:
                path = base + name + '_Model.class'
                classes.writestr(path, jar.read(path))
        subprocess.run(['java', '-Xmx384m', '-jar', str(cfr), str(bundle), '--outputdir', str(out),
                        '--silent', 'true'], check=True)
        return {key: Model((out / base / (name + '_Model.java')).read_text()) for name, key in NAMES.items()}


def project(model, source, resolution, yaw=28, pitch=-19, elapsed=0, ghost=None, depth_limit=None):
    """Per-pixel depth testing. Input atlases are sampled at their actual UVs without model lighting."""
    scale = resolution / 16
    texels = source.width / model.extent[0]
    orientation = transform(0, 0, 0, radians(pitch)) @ transform(0, 0, 0, 0, radians(yaw))
    view = scale * orientation[:3, :3]
    faces = [(box, points @ view.T) for box, points in model.faces(elapsed)]
    endpoints = np.vstack([np.vstack([p, p[1]+p[2]-p[0]]) for _, p in faces])
    lower = np.floor(endpoints.min(axis=0))
    w, h, _ = np.ceil(endpoints.max(axis=0)-lower).astype(int)
    depth = np.full((h, w), np.inf) if depth_limit is None else depth_limit.copy()
    rgba = np.zeros((h, w, 4), dtype='uint8')
    data = np.asarray(source)
    for (u, v, a, b), p in faces:
        origin = p[0]-lower
        dx, dy = p[1]-p[0], p[2]-p[0]
        corners = np.array([origin, origin+dx, origin+dy, origin+dx+dy])
        x, y, _ = np.maximum(0, np.floor(corners.min(axis=0)).astype(int))
        r, s, _ = np.ceil(corners.max(axis=0)).astype(int)
        det = dx[0]*dy[1]-dx[1]*dy[0]
        if abs(det) < 0.001:
            continue
        yy, xx = np.mgrid[y:min(s, h), x:min(r, w)]
        left, top = xx+0.5-origin[0], yy+0.5-origin[1]
        t = (left*dy[1]-top*dy[0])/det
        q = (top*dx[0]-left*dx[1])/det
        z = origin[2]+dx[2]*t+dy[2]*q
        valid = (t >= 0) & (q >= 0) & (t < 1) & (q < 1) & (depth[yy, xx] >= z)
        color = data[((v+(b-v)*q[valid])*texels).astype(int), ((u+(a-u)*t[valid])*texels).astype(int)]
        solid = color[:, 3] >= (128 if depth_limit is None else 1)
        row, col = yy[valid][solid], xx[valid][solid]
        rgba[row, col] = color[solid]
        depth[row, col] = z[valid][solid]
    result = Image.fromarray(rgba)
    if ghost is not None:
        # Approximate the translucent pass using the nearest shell fragment in front of the cutout.
        shell = project(model, ghost, resolution, yaw, pitch, elapsed, depth_limit=depth)
        result.alpha_composite(shell)
    return result
