"""Check Twilight Forest and Railways source inventories, animation timing, cutouts and assembled cases."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import subprocess
from zipfile import ZipFile

from PIL import Image, ImageChops
from check_railways import ROOT, FILENAME as TRACKS, mask, require

FOREST = 'twilightforest-1.21.1-4.8.3345-universal.jar'
PACK = ROOT / 'Packs/twilightforest'
BLOCK = 'assets/twilightforest/textures/block/'
BOSSES = ['naga', 'hydra', 'lich', 'snow_queen', 'ur-ghast']
CONNECTED = [('arctic_fur_block', 'arctic_fur_block_ctm'), ('auroralized_glass', 'auroralized_glass_ct'),
             ('castle_door_rune_corners', 'castle_door_rune_ctm'), ('coronation_carpet', 'coronation_carpet_ctm'),
             ('ironwood_frame', 'ironwood_frame_ctm'), ('thick_castle_brick', 'thick_castle_brick_ct'),
             ('fiery_block_inner', 'fiery_block_inner_ctm')]
NEAREST = Image.Resampling.NEAREST


def distinct(keys):
    groups = [[key[6:] for key in row] for row in json.loads((PACK / 'distinct.json').read_text())
              if row[0].startswith('block/')]
    for key in keys:
        if key.endswith('_ripe'):
            groups.append([key, key[:-5]])
        if key.endswith('_off'):
            groups.append([key, key[:-4] + '_on'])
        if key.endswith('_log_core'):
            groups.append([key, key + '_on'])
        if key.startswith('wood/planks_') and key.endswith('_0'):
            groups.append([key[:-1] + str(number) for number in range(4)])
    groups.append(['towerdev_builder_' + state for state in ['on', 'off', 'timeout']])
    for postfix in ['', '_flat', '_latent', '_glow']:
        groups.append(['pedestal/' + name + postfix for name in BOSSES])
    for prefix in ['etched_nagastone_', 'spiral_inner_']:
        groups.append([prefix + name for name in ['left', 'up', 'right', 'down']])
    groups.append([key for key in keys if key.startswith('nagastone_') and 'pillar' not in key])
    groups.append([key for key in keys if key.startswith('terrorcotta_')])
    groups.append([key for key in keys if key.endswith('_sapling')])
    groups.append(['trollsteinn', 'trollsteinn_light'])
    groups.append(['castle_door', 'castle_door_active'])
    return groups


def sprite(raw):
    return Image.open(BytesIO(raw)).convert('RGBA')


def connected(name, sheet, load, size):
    # ConnectionLogic.of(). In an upright front view the first direction is up or down.
    base = load(name).resize((size, size), NEAREST)
    atlas = load(sheet)
    require(atlas.size == (2 * size, 2 * size), sheet + ' sheet size')
    cells = {(x, y) for y in range(3) for x in range(4)} - {(2, 0), (3, 0), (2, 1)}
    # Restore the tip of the right arm to form two internal corners.
    cells.add((3, 0))
    canvas = Image.new('RGBA', (size * 4, size * 3))
    half = size // 2
    hits = set()
    for x, y in cells:
        for i, step_x in enumerate([-1, 1]):
            for j, step_y in enumerate([-1, 1]):
                up = (x, y + step_y) in cells
                across = (x + step_x, y) in cells
                corner = up and across and (x + step_x, y + step_y) in cells
                slot = (0, 0) if corner else (int(up), int(across)) if up or across else None
                hits.add(slot)
                sx, sy = slot or (0, 0)
                u, v = sx * size + i * half, sy * size + j * half
                art = (atlas if slot else base).crop((u, v, u + half, v + half))
                canvas.paste(art, (x * size + i * half, y * size + j * half))
    require(len(hits) == 5, sheet + ' missing neighbour case')
    return canvas


def packaged(directory, jar, size, keys, animations):
    models = 'assets/twilightforest/models/block/'
    with ZipFile(directory / 'dist' / f'Illustrated-twilightforest-{size}x.zip') as pack:
        names = [name for name in pack.namelist() if name.startswith(models)]
        require(sorted(names) == [models + key + '.json' for key in ['boss_spawner', 'sinister_spawner']],
                'Recheck spawner model scope')
        for name in names:
            stock, bound = (json.loads(source.read(name)) for source in (jar, pack))
            require(stock['parent'] == 'minecraft:block/spawner' and stock['render_type'] == 'minecraft:cutout',
                    name + ' stock material')
            require(bound == dict(stock, parent='minecraft:block/cube_all'), name + ' incorrect binding')
        for key in keys:
            path = BLOCK + key + '.png'
            require(pack.read(path) == (directory / 'png' / str(size) / path).read_bytes(), path + ' changed')
            if 'block/' + key in animations:
                meta = json.loads(pack.read(path + '.mcmeta'))['animation']
                require(meta == animations['block/' + key], path + ' playback changed')


def mixed_surfaces(load, size, evidence):
    woods = ['canopy', 'darkwood', 'mangrove', 'mine', 'sort', 'time', 'trans', 'twilight_oak']
    proof = Image.new('RGBA', (12 * size, 9 * size), '#343242')

    def paste(k, x, y):
        proof.alpha_composite(load(k), (x * size, y * size))

    for row, name in enumerate(woods):
        boards = ['wood/planks_' + name + '_' + str(i) for i in range(4)]
        for x in [0, 15 * size // 16]:
            box = (x, 0, x + size // 16, size)
            require(len({load(key).crop(box).tobytes() for key in boards}) == 1, name + ' board edges changed')
        for i, key in enumerate(boards):
            paste(key, i, row)
        for half, suffix in enumerate(['upper', 'lower']):
            paste('wood/door/' + name + '_' + suffix, 8 + row % 4, 2 * (row // 4) + half)
        paste('wood/trapdoor/' + name + '_trapdoor', 8 + row % 4, 4 + row // 4)
    for i, kind in enumerate(['castle_brick', 'mazestone_brick', 'underbrick']):
        for x, prefix in enumerate(['', 'cracked_', 'mossy_', '']):
            key = kind if not prefix or kind != 'mazestone_brick' else 'mazestone'
            for y in range(2):
                paste(prefix + key, 4 + x, 2 * i + y)
    segments = [['right_down', 'long_side', 'left_down'], ['long_vertical', None, 'long_vertical'],
                ['right_up', 'long_side', 'left_up']]
    for y, row in enumerate(segments):
        for x, segment in enumerate(row):
            if segment:
                paste('nagastone_' + segment, 5 + x, 6 + y)
    for x, key in enumerate(['wrought_iron', 'worn_castle_brick', 'ironwood_block', 'towerwood']):
        for y in range(3):
            paste(key, 8 + x, 6 + y)
    if evidence:
        proof.save(evidence / ('mixed-' + str(size) + '.png'))


def verify(directory, jars, size, playback, evidence):
    backlog = json.loads((ROOT / 'Backlog/wave5f.json').read_text())['twilightforest']
    native = json.loads((PACK / 'pack.json').read_text())['native']
    keys = sorted(k[6:] for k in backlog if k.startswith('block/') and k not in native)
    require(len(keys) == 540, 'Recheck inventory')
    folder = directory / 'png' / str(size) / BLOCK
    hashes, animations = {}, {}
    tracks = frames = masks = 0
    digest = sha256()
    exact = ('knightmetal_block', 'slider_h', 'slider_h_90', 'slider_top', 'slider_v', 'mayapple_side',
             'forcefield_top', 'forcefield_tint', 'forcefield_tint_ct', 'rope', 'rope_knot')
    for key in keys:
        jar = jars[int(key.startswith('track/'))]
        name = key + '.png'
        original = sprite(jar.read(BLOCK + name))
        data = (folder / name).read_bytes()
        art = sprite(data)
        digest.update(('block/' + name).encode() + b'\0' + sha256(data).digest())
        hashes[key] = sha256(art.tobytes()).digest()
        require(art.size == tuple(d * size // 16 for d in original.size), key + ' scale')
        require(bool(art.getbbox()) == bool(original.getbbox()), key + ' blank')
        if original.getchannel('A').getextrema() == (255, 255):
            require(art.getchannel('A').getextrema() == (255, 255), key + ' coverage')
        small = art.resize(original.size, NEAREST)
        delta = ImageChops.difference(mask(small), mask(original))
        masks += not delta.getbbox()
        if key in exact:
            require(not delta.getbbox(), key + ' UV boundary')
        if key.startswith('track/'):
            tracks += 1
            # A disconnected stock dot at (17,30) is outside the sleeper and rail slots.
            expected = (17, 30, 18, 31) if '/standard_track_' in key and not (
                'crossing_' in key or 'mip_' in key) else None
            require(delta.getbbox() == expected, key + ' track layout')
        if BLOCK + name + '.mcmeta' in jar.NameToInfo:
            info = json.loads(jar.read(BLOCK + name + '.mcmeta'))['animation']
            animations['block/' + key] = info
            strip = [art.crop((0, y, size, y + size)) for y in range(0, art.height, size)]
            require(all(frame.getbbox() for frame in strip), key + ' lost frame')
            require(len({frame.tobytes() for frame in strip}) == len(strip), key + ' frozen')
            require(set(info.get('frames', range(len(strip)))) == set(range(len(strip))), key + ' timeline')
            frames += len(strip)
    require(tracks == 40, 'Railways coverage')
    require(len(animations) == 36 and animations == playback and frames == 600, 'Playback data')
    packaged(directory, jars[0], size, keys, animations)
    groups = distinct(keys)
    for group in groups:
        require(len({hashes[k] for k in group}) == len(group), group[0] + ' state collision')
    require(len({hashes['aurora_block_' + str(i)] for i in range(16)}) == 1, 'Aurora phase art changed')

    def load(key):
        return sprite((folder / (key + '.png')).read_bytes())

    thickness = size * 3 // 16
    for half, y in (('upper', 0), ('lower', size - thickness)):
        face = load('wood/door/sort_' + half).getchannel('A').crop((0, y, size, y + thickness))
        require(face.getextrema() == (255, 255), 'Incomplete sorting door end rail ' + half)
    pane = load('canopy_window').getchannel('A')
    post = pane.crop((7 * size // 16, 0, 9 * size // 16, size))
    require(post.getextrema() == (255, 255), 'Pane post must fill the middle two texels')
    lily = load('huge_lily_pad')
    for i, q in enumerate([0, 1, 3, 2]):
        x, y = q % 2 * size, q // 2 * size
        part = load('huge_lily_pad_' + str(i))
        delta = ImageChops.difference(lily.crop((x, y, x + size, y + size)), part)
        require(max(high for _, high in delta.getextrema()) <= 4, 'Lily quadrant ' + str(i))
    for boss in BOSSES:
        x, y, u, v = load('pedestal/' + boss).getbbox()
        require(x >= size / 8 and y >= size * 3 / 16 and u <= size * 7 / 8 and v <= size * 13 / 16,
                boss + ' escaped pedestal')
    for kind in ['on', 'off']:
        badge = load('tower_device_level_1/towerdev_smoker_1')
        rim = load('tower_device_level_2/towerdev_smoker_' + kind + '_1')
        # The active model selects the fire jet base under the two smoker layers.
        base = load('towerdev_firejet_on' if kind == 'on' else 'towerdev_smoker_off')
        assembled = Image.alpha_composite(Image.alpha_composite(base, badge), rim)
        area = (size * 3 // 8, size * 3 // 8, size * 5 // 8, size * 5 // 8)
        require(assembled.crop(area).tobytes() == badge.crop(area).tobytes(), kind + ' smoke obscured')
    mixed_surfaces(load, size, evidence)
    previews = [connected(name, sheet, load, size) for name, sheet in CONNECTED]
    if evidence:
        proof = Image.new('RGBA', (12 * size, 9 * size), '#313944')
        for i, art in enumerate(previews):
            proof.alpha_composite(art, (4 * (i % 3) * size, 3 * (i // 3) * size))
        for i, key in enumerate(['castle_brick', 'mazestone_brick', 'underbrick', 'stone_tiles']):
            for x in range(2):
                for y in range(3):
                    proof.alpha_composite(load(key), ((4 + i * 2 + x) * size, (6 + y) * size))
        proof.save(evidence / ('connected-' + str(size) + '.png'))
    print(size, len(keys), 'paths', tracks, 'tracks', masks, 'matching centre masks', len(groups),
          'state groups', len(animations), 'animations', frames, 'frames', digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    parser.add_argument('--evidence', type=Path)
    args = parser.parse_args()
    if args.evidence:
        args.evidence.mkdir(parents=True, exist_ok=True)
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    for name in (FOREST, TRACKS):
        require(sha256((args.jars / name).read_bytes()).hexdigest() == pins[name][0], name + ' pin')
    cmd = """
    const {recipes}=require('./Workshop/blocks/recipes.cjs');
    const plan=recipes('twilightforest',undefined,'plan');
    if(plan.size!==540)throw Error('Unexpected recipe count');
    console.log(JSON.stringify(Object.fromEntries([...plan].map(([key,r])=>[key,r.trace.checks.animation]))));
    """
    metadata = json.loads(subprocess.check_output(['node', '-e', cmd], cwd=ROOT))
    with ZipFile(args.jars / FOREST) as main, ZipFile(args.jars / TRACKS) as rail:
        for resolution in (128, 64):
            verify(args.folder, (main, rail), resolution, metadata, args.evidence)
