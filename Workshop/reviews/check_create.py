"""Compare Create's rendered PNG tree to the pinned JARs. Optionally assemble proof sheets."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import subprocess
from zipfile import ZipFile

from PIL import Image
from check_railways import mask, require, ROOT

CREATE = 'create-1.21.1-6.0.10.jar'
SEATS = 'Design-n-Decor-1.21.1-2.2b.jar'
PREFIX = 'assets/create/textures/'
OMNI = [[21, 58, 13], [42, 54, 34], [20, 50, 12]]
RECTANGLE = [[1, 2, 3], [5, 6, 7], [9, 10, 11]]


def verify_pitch(archive):
    # The model has a beam spanning two opposite teeth. UVs lay timber on these physical beams.
    for name, length, count in [('cogwheel', 18, 8), ('large_cogwheel', 30, 16)]:
        model = json.loads(archive.read('assets/create/models/block/' + name + '.json'))
        angles = []
        for element in model['elements']:
            width, _, depth = [end - start for start, end in zip(element['from'], element['to'])]
            if max(width, depth) != length:
                continue
            require(min(width, depth) == 3, name + ' tooth thickness')
            turn = element.get('rotation', {})
            require(turn.get('axis', 'y') == 'y', name + ' shaft')
            angle = turn.get('angle', 0) + (90 if depth == length else 0)
            angles.extend([angle % 360, (angle + 180) % 360])
        pitch = 360 / count
        require(sorted(angles) == [step * pitch for step in range(count)], name + ' pitch')
        # KineticBlockEntityVisual.rotationOffset along the two axes perpendicular to the shaft.
        even = 22.5
        odd = 11.25 if count == 16 else 0
        require((even - odd) % pitch == pitch / 2, name + ' phase')


def verify_slots(key, original, result, scale):
    step = 8 if key == 'block/pipes_connected' else 16
    for y in range(0, original.height, step):
        for x in range(0, original.width, step):
            box = (x, y, x + step, y + step)
            occupied = original.crop(box).getbbox()
            actual = result.crop(tuple(i * scale for i in box)).getbbox()
            require(bool(occupied) == bool(actual), key + ' slot ' + str(box))


def verify_states(base):
    groups = [
        ['sequenced_gearshift'] + ['sequenced_gearshift_' + str(index) for index in range(1, 6)],
        ['threshold_switch/level_' + str(index) for index in range(6)],
        ['rose_quartz_lamp', 'rose_quartz_lamp_dim', 'rose_quartz_lamp_powered'],
        ['hatch_open', 'hatch_closed'], ['packager_iris_open', 'packager_iris_closed'],
    ]
    for power in base.rglob('*_powered.png'):
        name = power.relative_to(base).as_posix().removesuffix('_powered.png')
        for idle in [name, name + '_unpowered']:
            if (base / (idle + '.png')).is_file():
                groups.append([idle, name + '_powered'])
    for group in groups:
        states = [(base / (name + '.png')).read_bytes() for name in group]
        require(len(states) == len(set(states)), 'Indistinguishable ' + str(group))
    return len(groups)


def inspect(directory, stock, decor, size, evidence, timeline):
    pack = json.loads((ROOT / 'Packs/create/pack.json').read_text())
    backlog = json.loads((ROOT / 'Backlog/wave6d.json').read_text())['create']
    keys = sorted(key for key in backlog if key.startswith('block/') and key not in pack['native'])
    require(len(keys) == 977, 'Review updated path inventory')
    base = directory / 'png' / str(size) / PREFIX
    fingerprint = sha256()
    footprints = connected = seats = belts = 0
    animated = {}
    for key in keys:
        name = key + '.png'
        path = PREFIX + name
        archive = stock if path in stock.NameToInfo else decor
        if archive is decor:
            require(key.startswith('block/seat/top_'), key + ' from Design n Decor')
            seats += 1
        source = Image.open(BytesIO(archive.read(path))).convert('RGBA')
        data = (base / name).read_bytes()
        result = Image.open(BytesIO(data)).convert('RGBA')
        fingerprint.update(name.encode() + b'\0' + sha256(data).digest())
        require(result.size == tuple(length * size // 16 for length in source.size), key + ' UV scale')
        if mask(source).tobytes() == mask(result.resize(source.size, Image.Resampling.NEAREST)).tobytes():
            footprints += 1
        if key.endswith('_connected') or key.startswith('block/vault/') and not key.endswith('_small'):
            connected += 1
            verify_slots(key, source, result, size // 16)
        if key.endswith('_scroll') and 'belt' in key:
            belts += 1
            shift = (3 * size // 4) if 'diagonal' in key else size
            first = result.crop((0, 0, size, result.height - shift))
            second = result.crop((0, shift, size, result.height))
            require(first.tobytes() == second.tobytes(), key + ' scroll period')
        if path + '.mcmeta' in archive.NameToInfo:
            animated[key] = json.loads(archive.read(path + '.mcmeta'))['animation']
            frames = [result.crop((0, y, result.width, y + result.width))
                      for y in range(0, result.height, result.width)]
            require(all(frame.getbbox() for frame in frames), key + ' empty frame')
            require(len({frame.tobytes() for frame in frames}) > 1, key + ' static strip')
    require(animated == timeline and len(animated) == 4, 'Animation metadata')
    require(seats == 16, 'Unexpected Design n Decor inventory')
    groups = verify_states(base / 'block')
    print(size, len(keys), 'paths', footprints, 'matching centre masks', connected, 'CT sheets',
          groups, 'state groups', belts, 'belts', len(animated), 'animations', fingerprint.hexdigest())
    if evidence:
        assemble(base / 'block', evidence, size)


def assemble(base, evidence, size):
    evidence.mkdir(exist_ok=True, parents=True)
    proof = Image.new('RGBA', (9 * size, 8 * size), '#474955')

    def image(name):
        return Image.open(base / (name + '.png')).convert('RGBA')

    def place(x, y, image):
        require(image.getbbox(), 'Missing proof cell ' + str((x, y)))
        proof.alpha_composite(image, (x * size, y * size))

    for left, top, key, cells in [
        (0, 0, 'andesite_casing_connected', OMNI),
        (3, 0, 'fluid_tank_connected', RECTANGLE),
        (6, 0, 'vault/vault_front_large', RECTANGLE),
        (0, 3, 'palettes/industrial_iron_window_connected', RECTANGLE),
        (3, 3, 'palettes/stone_types/alternatives/ochrum_cut_herring', [[0] * 3] * 3),
        (6, 3, 'palettes/stone_types/cap/crimsite_cut_cap_connected', OMNI),
    ]:
        source = image(key)
        width = source.width // size
        for y, row in enumerate(cells):
            for x, index in enumerate(row):
                u, v = index % width * size, index // width * size
                place(left + x, top + y, source.crop((u, v, u + size, v + size)))
    for x, name in enumerate(['andesite', 'brass', 'copper', 'train', 'glass']):
        place(x, 6, image(name + '_door_top'))
        place(x, 7, image(name + '_door_bottom'))
    for x, key in enumerate(['controller_rail', 'content_observer', 'adjustable_chain_gearshift', 'rose_quartz_lamp']):
        place(5 + x, 6, image(key))
        place(5 + x, 7, image(key + '_powered'))
    proof.save(evidence / ('create-' + str(size) + '.png'))


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    parser.add_argument('--evidence', type=Path)
    args = parser.parse_args()
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    for name in [CREATE, SEATS]:
        require(sha256((args.jars / name).read_bytes()).hexdigest() == pins[name][0], 'Unverified ' + name)
    command = """
    const {recipes}=require('./Workshop/blocks/recipes.cjs');
    const records=recipes('create',undefined,'plan');
    console.log(JSON.stringify(Object.fromEntries([...records].map(([key,v])=>[key,v.trace.checks.animation]))));
    """
    timeline = json.loads(subprocess.check_output(['node', '-e', command], cwd=ROOT))
    with ZipFile(args.jars / CREATE) as stock, ZipFile(args.jars / SEATS) as decor:
        verify_pitch(stock)
        for size in (128, 64):
            inspect(args.folder, stock, decor, size, args.evidence, timeline)
