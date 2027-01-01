"""Check AdvancedAE and ExtendedAE atlases and create orthographic model and connection proofs."""
import argparse
import json
from io import BytesIO
from math import cos, radians, sin
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops, ImageOps

from check_pilot import load, mask, require
from check_uv import inspect

PACKS = {
    'advanced_ae': ('AdvancedAE-1.6.12-1.21.1.jar', 41, 64),
    'extendedae': ('ExtendedAE-1.21-2.2.35-neoforge.jar', 113, 7),
}
# The silhouette may differ only within the model's available space. Coordinates are model units.
WINDOWS = {
    'assembler_matrix/glass/face_a': (0, 0, 16, 16),
    'assembler_matrix/glass/face_b': (0, 0, 16, 16),
    'assembler_matrix/glass/face_c': (0, 0, 16, 16),
    'assembler_matrix/glass/full': (2, 2, 14, 14),
    'ex_molecular_assembler': (2, 2, 14, 14),
    'ingredient_buffer': (5, 5, 11, 11),
    'circuit_cutter/frame': (1, 8, 7, 11),
    'circuit_cutter/saw_on': (0, 0, 10, 6),
    'circuit_cutter/saw_off': (0, 0, 10, 6),
    'small_entro_bud': (0, 10, 16, 16),
    'medium_entro_bud': (0, 8, 16, 16),
    'large_entro_bud': (0, 6, 16, 16),
    'entro_cluster': (0, 1, 16, 16),
}
for figure in ('fishbig', 'mddyue'):
    WINDOWS[figure + '/hair'] = (0, 0, 10, 4.5)
    WINDOWS[figure + '/hair2'] = (0, 0, 8.5, 6.5)


def check(jar, root, ns, read, size, catalogue):
    rows = {r['key'][6:]: r for r in catalogue if r['ns'] == ns and r['key'].startswith('block/')}
    expected = {p[len(root):-4] for p in jar.namelist() if p.startswith(root) and p.endswith('.png')}
    require(expected == rows.keys() and len(rows) == PACKS[ns][1], ns + ' inventory')
    frames = 0
    for name, row in rows.items():
        path = root + name + '.png'
        orig = load(BytesIO(jar.read(path)))
        image = read(name)
        require(image.size == (size, size * orig.height // orig.width), path + ' scale')
        data = json.loads(jar.read(path + '.mcmeta')) if path + '.mcmeta' in jar.namelist() else {}
        require((row.get('mcmeta') or {}) == data, path + ' playback')
        original = orig.resize(image.size, Image.Resampling.NEAREST)
        diff = ImageChops.difference(mask(image), mask(original))
        count = image.height // size
        if 'animation' in data:
            frames += count
            distinct = {image.crop((0, i * size, size, (i + 1) * size)).tobytes() for i in range(count)}
            require(len(distinct) == count, path + ' duplicated frames')
        if name in WINDOWS:
            bounds = [round(n * size / 16) for n in WINDOWS[name]]
            for i in range(count):
                x, y, w, h = bounds
                box = (x, y + i * size, w, h + i * size)
                require(mask(image).crop(box).getbbox(), path + ' empty window')
                diff.paste(0, box)
        require(not diff.getbbox(), path + ' change outside permitted area')
        if ns == 'advanced_ae':
            actual_alpha = image.getchannel('A')
            alpha = ImageChops.difference(actual_alpha, original.getchannel('A'))
            require(alpha.getextrema()[1] <= 1, path + ' opacity')
    require(frames == PACKS[ns][2], ns + ' frame count')
    if ns == 'extendedae':
        for key in ('wireless_connect', 'wireless_hub'):
            states = json.loads(jar.read('assets/extendedae/blockstates/' + key + '.json'))['multipart']
            images = set()
            for state in states:
                model = state['apply']['model'].split(':')[1]
                raw = json.loads(jar.read('assets/extendedae/models/' + model + '.json'))
                textures = set(raw['textures'].values())
                require(len(textures) == 1, key + ' ambiguous material')
                images.add(read(textures.pop().split('block/')[1]).tobytes())
            require(len(images) == len(states) == 18, key + ' repeated or missing colour')
    print(ns, size, len(rows), 'paths checked,', frames, 'animation frames')


def joins(read, faces, sides, size, frame=0):
    """Mirror each corner selected by the two renderer classes on a wall with a missing corner."""
    wall = Image.new('RGBA', (size * 3, size * 3), '#394858')
    occupied = {(x, y) for y in range(3) for x in range(3)} - {(2, 0)}
    edge = read(sides).crop((0, frame * size, size, (frame + 1) * size))
    half = size // 2
    cases = set()
    for x, y in sorted(occupied):
        slot = faces[(x ^ y) % len(faces)]
        base = read(slot).crop((0, 0, size, size))
        for dx in (-1, 1):
            for dy in (-1, 1):
                horizontal = (x + dx, y) in occupied
                vertical = (x, y + dy) in occupied
                if horizontal and vertical and (x + dx, y + dy) in occupied:
                    continue
                kind = {(False, False): 0, (True, True): 1, (False, True): 2, (True, False): 3}[horizontal, vertical]
                cases.add(kind)
                u, v = kind % 2 * half, kind // 2 * half
                part = edge.crop((u, v, u + half, v + half))
                if dx > 0:
                    part = ImageOps.mirror(part)
                if dy > 0:
                    part = ImageOps.flip(part)
                base.alpha_composite(part, (half if dx > 0 else 0, half if dy > 0 else 0))
        wall.alpha_composite(base, (x * size, y * size))
    require(len(cases) == 4, sides + ' missing quadrant')
    return wall


def north(jar, ns, model, read, size):
    """North orthographic preview of local elements. Omit missing, external and hidden faces."""
    def resolve(path):
        data = json.loads(jar.read('assets/' + ns + '/models/' + path + '.json'))
        parent = data.get('parent', '')
        textures, boxes = resolve(parent.split(':')[1]) if parent.startswith(ns + ':') else ({}, [])
        return {**textures, **data.get('textures', {})}, data.get('elements', boxes)

    textures, boxes = resolve('block/' + model)
    width = size * 3 // 2
    pixels = size / 16
    output = Image.new('RGBA', (width, width))
    layers = []
    for element in boxes:
        left, bottom, near = element['from']
        right, top, far = element['to']
        rot = element.get('rotation', {})
        axis = rot.get('axis')
        degrees = rot.get('angle', 0)
        c, s = cos(radians(degrees)), sin(radians(degrees))
        ox, oy, oz = rot.get('origin', [0, 0, 0])

        def project(x, y, z):
            if axis == 'y':
                x, z = ox + (x - ox) * c + (z - oz) * s, oz + (z - oz) * c - (x - ox) * s
            elif axis == 'z':
                x, y = ox + (x - ox) * c - (y - oy) * s, oy + (y - oy) * c + (x - ox) * s
            return (20 - x) * pixels, (21 - y) * pixels, z

        for side, points in {
            'north': [(right, near), (left, near)],
            'east': [(right, far), (right, near)],
            'west': [(left, near), (left, far)],
        }.items():
            face = element['faces'].get(side, {})
            tex = textures.get(face.get('texture', '')[1:], '')
            if not tex.startswith(ns + ':block/') or 'uv' not in face:
                continue
            (x, z), (x1, z1) = points
            a, b, depth = project(x, top, z)
            r, t, depth2 = project(x1, top, z1)
            u, v, _ = project(x, bottom, z)
            dx, dy, ex, ey = r - a, t - b, u - a, v - b
            det = dx * ey - dy * ex
            if det < 0.0001:
                continue
            x0, y0, x1, y1 = [round(n * pixels) for n in face['uv']]
            bounds = (min(x0, x1), min(y0, y1), max(x0, x1), max(y0, y1))
            if not (bounds[0] < bounds[2] and bounds[1] < bounds[3]):
                continue
            crop = read(tex.split(':block/')[1]).crop(bounds)
            if x0 > x1:
                crop = ImageOps.mirror(crop)
            if y0 > y1:
                crop = ImageOps.flip(crop)
            crop = crop.rotate(-face.get('rotation', 0), expand=True)
            fx, fy = crop.width / det, crop.height / det
            affine = (ey * fx, -ex * fx, (ex * b - ey * a) * fx, -dy * fy, dx * fy, (dy * a - dx * b) * fy)
            layer = crop.transform(output.size, Image.Transform.AFFINE, affine)
            layers.append(((depth + depth2) / 2, layer))
    for _, layer in sorted(layers, key=lambda pair: -pair[0]):
        output.alpha_composite(layer)
    require(output.getbbox(), model + ' empty model projection')
    return output


def drive_banks(jar, read, size, front):
    """An example load for both banks with a lit LED on the lower left of each label."""
    unit = size // 16
    cells = []
    for cell in ('infinity_water', 'infinity_cobblestone', 'void'):
        model = json.loads(jar.read('assets/extendedae/models/block/drive/' + cell + '_cell.json'))
        faces = model['elements'][0]['faces']
        x, y, u, v = faces['north']['uv']
        require(faces['up']['uv'] == faces['down']['uv'] == [u, y, x, v], cell + ' label UV')
        block = read(model['textures']['cell'].split(':block/')[1])
        insert = block.crop((x * unit, y * unit, u * unit, v * unit))
        require(insert.size == (6 * unit, 2 * unit) and insert.getchannel('A').getextrema()[0] == 255, cell)
        cells.append(insert)
    board = Image.new('RGBA', (size * 2, size), '#394858')
    for bank in range(2):
        board.alpha_composite(front, (bank * size, 0))
        for i in range(10):
            x = bank * size + (1 + 8 * (i % 2)) * unit
            y = (1 + 3 * (i // 2)) * unit
            board.alpha_composite(cells[(i + bank * 10) % 3], (x, y))
            board.paste('#80ff30', (x + unit, y + unit, x + 2 * unit, y + 2 * unit))
    return board


def repeats(read, names, size):
    board = Image.new('RGBA', (size * 2 * len(names), size * 2))
    for index, name in enumerate(names):
        face = read(name).crop((0, 0, size, size))
        for x in range(2):
            for y in range(2):
                board.alpha_composite(face, ((2 * index + x) * size, y * size))
    return board


def proof(jar, root, ns, size, folder, read, ae2_front):
    def stock(name):
        img = load(BytesIO(jar.read(root + name + '.png')))
        return img.resize((size, size * img.height // img.width), Image.Resampling.NEAREST)

    if ns == 'advanced_ae':
        repeated = ['quantum_alloy_block' + suffix for suffix in ('', '_center', '_empty', '_h', '_v')]
        models = ['reaction_chamber', 'reaction_chamber_on', 'quantum_core', 'quantum_core_formed_on']
        outer, inner = 'crafting/quantum_structure_', 'crafting/quantum_internal_'
        walls = [joins(read, [outer + 'formed_face'], outer + 'formed_sides', size),
                 joins(read, [outer + 'formed_face'], outer + 'powered_sides', size, 5),
                 joins(read, [inner + 'powered_animation'], inner + 'powered_sides', size, 1),
                 joins(read, [inner + 'powered_animation_tb'], inner + 'powered_sides', size)]
    else:
        repeated = ['silicon_block', 'entro_block', 'entro_budding_fully']
        if ae2_front.exists():
            drive_banks(jar, read, size, load(ae2_front)).save(folder / f'{ns}-drive-{size}.png')
        models = ['fishbig', 'mddyue', 'caner', 'circuit_cutter_on', 'crystal_fixer', 'ex_charger', 'ex_inscriber']
        glass = 'assembler_matrix/glass/'
        walls = [joins(read, [glass + 'face_' + v for v in 'abc'], glass + 'sides', size)]
    repeats(read, repeated, size).save(folder / f'{ns}-repeat-{size}.png')
    window = 3 * size // 2
    board = Image.new('RGBA', (window * len(models), window * 2), '#495467')
    for x, model in enumerate(models):
        for y, source in enumerate((stock, read)):
            board.alpha_composite(north(jar, ns, model, source, size), (window * x, window * y))
    board.save(folder / f'{ns}-north-{size}.png')
    for i, wall in enumerate(walls):
        wall.save(folder / f'{ns}-wall-{i}-{size}.png')


def run(render, mods, pack, output):
    file = mods / PACKS[pack][0]
    with ZipFile(file) as jar:
        folders = [render / 'png' / str(res) for res in (128, 64)]
        require(not inspect(pack, jar, folders), pack + ' solid UV was cut')
        root = 'assets/' + pack + '/textures/block/'
        for size, folder in zip((128, 64), folders):
            def read(name):
                return load(folder / (root + name + '.png'))

            check(jar, root, pack, read, size, json.loads((render / 'catalog.json').read_text()))
            if output:
                front = folder / 'assets/ae2/textures/block/drive/drive_front.png'
                proof(jar, root, pack, size, output, read, front)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--pack', choices=PACKS)
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    if args.proof:
        args.proof.mkdir(parents=True, exist_ok=True)
    for pack in [args.pack] if args.pack else PACKS:
        run(args.render, args.mods, pack, args.proof)
