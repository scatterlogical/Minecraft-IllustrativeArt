"""Check packaged Supplementaries models, state selection, UV coverage and animation grids at both sizes."""
from argparse import ArgumentParser
from collections import defaultdict
from functools import lru_cache
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops, ImageStat


MOD = 'supplementaries'
BASE = 'assets/' + MOD + '/'
PREFIX = BASE + 'textures/block/'
POST = BASE + 'models/block/gold_bars_post.json'
JAR = 'supplementaries-1.21.1-4.0.2-neoforge.jar'
SOURCE = '2c2e0c98e0cc21874d8b2130bc773a2a5a6cadd854b9c8163d0e1f32e2ddffb0'
LUMI = 'lumisene/lumisene'
BARS = 'supplementaries:block/gold_bars'
DATA = 'bubble_block_colors'


def check(ok, message):
    if not ok:
        raise ValueError(message)


def image(data):
    return Image.open(BytesIO(data)).convert('RGBA')


def area(sprite, uv):
    x, y, right, bottom = uv
    return sprite.crop((round(min(x, right) * sprite.width / 16), round(min(y, bottom) * sprite.height / 16),
                        round(max(x, right) * sprite.width / 16), round(max(y, bottom) * sprite.height / 16)))


def model_uvs(archive, names):
    def resources(kind):
        folder = BASE + kind + '/'
        return {p[len(folder):-5]: json.loads(archive.read(p)) for p in archive.namelist()
                if p.startswith(folder) and p.endswith('.json')}

    models = resources('models')
    states = resources('blockstates')
    check(len(states) == 271, 'State count')
    for age in range(8):
        path = states['flax']['variants'][f'age={age},half=upper']['model']
        check(path == 'supplementaries:block/flax_' + ('seal' if age < 4 else 'top_' + str(age)), path)
    for n in range(16):
        display = states['crystal_display']['variants'][f'power={n},facing=north']['model']
        light = states['redstone_illuminator']['variants'][f'power={n}']['model']
        check(models[light.split(':')[1]]['textures']['all'].endswith('_' + str(n)), light)
        if n:
            check(models[display.split(':')[1]]['textures']['2'] == 'supplementaries:block/display_' + str(n), display)
    pieces = states['gold_bars']['multipart']
    check(pieces[0] == {'apply': {'model': BARS + '_post_ends'}}, 'Gold bar caps')
    check(pieces[1]['apply']['model'] == BARS + '_post' and set(pieces[1]['when'].values()) == {'false'}, 'Post')
    check(models['block/gold_bars_post']['parent'] == 'block/iron_bars_post', 'Post parent')
    check(models['block/raked_gravel_corner']['textures']['top'].endswith('/raked_gravel_curved'), 'Bend')
    for index, direction in enumerate(('south_east', 'south_west', 'north_west', 'north_east')):
        variant = states['raked_gravel']['variants']['shape=' + direction]
        check(variant.get('y', 0) == index * 90, direction)

    @lru_cache(None)
    def resolve(name):
        model = models[name]
        parent = model.get('parent', '')
        base = resolve(parent.split(':')[1]) if parent.startswith(MOD + ':') and parent.split(':')[1] in models else {}
        return {**base, **model, 'textures': {**base.get('textures', {}), **model.get('textures', {})}}

    boxes = defaultdict(set)
    for name in models:
        if not name.startswith(('block/', 'special_models/')):
            continue
        model = resolve(name)
        for element in model.get('elements', []):
            for face in element.get('faces', {}).values():
                ref = face['texture']
                seen = set()
                while ref.startswith('#') and ref not in seen:
                    seen.add(ref)
                    ref = model['textures'].get(ref[1:], ref)
                uv = face.get('uv')
                if ref.startswith(MOD + ':block/') and uv and min(uv) >= 0 and max(uv) <= 16:
                    key = ref.split(':block/')[1]
                    if key in names:
                        boxes[key].add(tuple(uv))
    return boxes


def projections(archive, images, size):
    """Flat north and south views of JAR UVs. Omit world lighting, element tilt and renderer-only geometry."""
    def resolve(key):
        model = json.loads(archive.read(BASE + 'models/block/' + key + '.json'))
        parent = model.get('parent', '')
        if parent.startswith(MOD + ':block/'):
            base = resolve(parent.split(':block/')[1])
            model = {**base, **model, 'textures': {**base['textures'], **model.get('textures', {})}}
        return model

    def view(model, facing):
        result = Image.new('RGBA', (size, size))
        entries = sorted(model['elements'], key=lambda e: e['from'][2], reverse=facing == 'north')
        for entry in entries:
            face = entry['faces'].get(facing)
            if not face:
                continue
            ref = face['texture']
            if ref.startswith('#'):
                ref = model['textures'][ref[1:]]
            if not ref.startswith(MOD + ':block/'):
                continue
            tile = images[ref.split(':block/')[1]]
            left, bottom, _ = entry['from']
            right, top, _ = entry['to']
            if facing == 'north':
                left, right = 16 - right, 16 - left
            x, y, r, b = [round(v * size / 16) for v in [left, 16 - top, right, 16 - bottom]]
            if r <= x or b <= y:
                continue
            uv = face.get('uv', [left, 16 - top, right, 16 - bottom])
            sample = area(tile, uv)
            if uv[2] < uv[0]:
                sample = sample.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            if uv[3] < uv[1]:
                sample = sample.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
            sample = sample.rotate(-face.get('rotation', 0), expand=True)
            result.alpha_composite(sample.resize((r - x, b - y), Image.Resampling.NEAREST), (x, y))
        return result

    models = ['sconce', 'sconce_off', 'sconce_wall', 'sconce_wall_lever', 'sconce_nether_brass', 'clock',
              'presents/present_closed_red', 'presents/trapped_present_closed_red', 'lunch_basket', 'jar_model',
              'cog_block_on', 'pancakes/pancake_8_jam', 'crystal_display_13', 'safe_open', 'faucet_model',
              'faucet_model_on', 'gold_gate_top', 'bamboo_spikes_tipped', 'cannonball_4', 'lunch_basket_open']
    result = Image.new('RGB', (8 * size, 5 * size), '#64666c')
    for index, key in enumerate(models):
        for offset, side in enumerate(['north', 'south']):
            sprite = view(resolve(key), side)
            check(sprite.getbbox(), key + ' ' + side + ' blank projection')
            result.paste(sprite, ((2 * (index % 4) + offset) * size, (index // 4) * size), sprite)
    return result


def validate_signals(images, size):
    def pixel(name, x, y):
        return images[name].getpixel((int(size * x / 16), int(size * y / 16)))

    for suffix in ('', '_nether_brass', '_ender', '_soul', '_green', '_glow'):
        name = 'sconce' + suffix
        # Both the wall and freestanding meshes must show the same wooden handle.
        check(pixel(name, 8, 10.5) == pixel(name, 11, 10.5), name + ' stem material')
    red, green, blue, _ = pixel('faucet', 13, 3)
    check(red > blue + 35, 'Tap handle material')
    red, green, blue, _ = pixel('faucet', 13.5, 9)
    check(max(red, green, blue) - min(red, green, blue) < 25, 'Tap body material')

    levels = [ImageStat.Stat(images[f'redstone_illuminator_{i}'].convert('L')).mean[0] for i in range(16)]
    check(all(a > b for a, b in zip(levels, levels[1:])), 'Illuminator brightness order')
    segments = ['bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg',
                'abcdef', 'g', 'beg', 'cfg', 'bcefg', 'adg']
    positions = [(8, 3), (12, 5), (12, 10), (8, 13), (4, 10), (4, 5), (8, 8)]
    for n, expected in enumerate(segments, 1):
        name = 'display_' + str(n)
        for layer in [name, name + '_e']:
            lit = ''.join(c for c, p in zip('abcdefg', positions) if pixel(layer, *p)[3] > 127)
            check(lit == expected, layer + ' segments')
        check(images[name].getchannel('A').tobytes() == images[name + '_e'].getchannel('A').tobytes(), name)
    for n in range(4, 8):
        top, bottom = images['flax_top_' + str(n)], images['flax_bottom_' + str(n)]
        check(min(top.getpixel((size // 2, size - 1))[3], bottom.getpixel((size // 2, 0))[3]) == 255, 'Flax stem')
    for name in ('gold_gate', 'iron_gate', 'salt/salt_flower_long'):
        upper = images[name + '_top'].getchannel('A').crop((0, size - 1, size, size))
        lower = images[name + '_bottom'].getchannel('A').crop((0, 0, size, 1))
        check(ImageStat.Stat(ImageChops.difference(upper, lower)).mean[0] < 16, name + ' horizontal join')
    for axis in (0, 1):
        for x in range(2, 16, 4):
            edge = 16 - 8 / size
            def intensity(value):
                pair = (value, edge) if axis else (edge, value)
                return sum(pixel('raked_gravel_curved', *pair)[:3])
            check(intensity(x) < min(intensity(x - 0.88), intensity(x + 0.88)), 'Missing gravel groove')
    check(area(images['gold_bars'], [7, 0, 9, 16]).getchannel('A').getextrema() == (255, 255), 'Upright coverage')
    for x, y in [(7, 7), (10.5, 10.5)]:
        check(pixel('cog_block_on_overlay', x, y)[3] == 255, 'Cog axle')
    fish = images['fishies']
    for shift in (0, 32):
        slots = []
        for i in range(48):
            x, y = shift + (i // 8) * 5, (i % 8) * 4
            slot = area(fish, (x / 4, y / 2, (x + 5) / 4, (y + 4) / 2))
            if slot.getbbox():
                slots.append(i)
        check(slots == ([12, 15, 24] if shift else list(range(45))), 'Placed jar fish atlas')


def fluid_edges(frames):
    side = frames[0].width
    columns = (0, side - 1)
    # Store only the boundary samples, in playback order.
    directions = []
    for y in (False, True):
        for offset in columns:
            edge = Image.new('RGB', (side, len(frames)))
            for i, frame in enumerate(frames):
                if y:
                    row = frame.crop((0, offset, side, offset + 1))
                else:
                    row = frame.crop((offset, 0, offset + 1, side)).transpose(Image.Transpose.TRANSPOSE)
                edge.paste(row, (0, i))
            directions.append(edge)
    return directions


def verify_edges(edges):
    peak = 0
    for flow in (False, True):
        stem = LUMI + ('_flowing' if flow else '')
        for width in (1, 2 if flow else 4):
            def slot(x, y):
                return edges[stem + ('_' + str(x % width + width * (y % width)) if width > 1 else '')]
            for y in range(width):
                for x in range(width):
                    frame = slot(x, y)
                    for a, b in [(frame[1], slot(x + 1, y)[0]), (frame[3], slot(x, y + 1)[2])]:
                        delta = ImageChops.difference(a, b).convert('L')
                        peak = max(peak, ImageStat.Stat(delta).mean[0])
    check(peak < 8, 'Lumisene edge discontinuity')
    return round(peak, 3)


def inspect(stock, pack, names, boxes, size, evidence):
    listed = {p[len(PREFIX):-4] for p in pack.namelist() if p.startswith(PREFIX) and p.endswith('.png')}
    check(names == listed, 'Block inventory changed')
    check({p for p in pack.namelist() if p.startswith(BASE + 'models/')} == {POST}, 'Unexpected models')
    check(not any('/blockstates/' in p for p in pack.namelist()), 'Unexpected state override')
    post = json.loads(pack.read(POST))
    check(post['textures']['bars'] == BARS, 'Wrong bar texture')
    rod, = post['elements']
    check(rod['from'] == [7, 0, 7] and rod['to'] == [9, 16, 9], 'Bar rod size')
    check(set(rod['faces']) == {'north', 'east', 'south', 'west'}, 'Duplicate caps')
    for face in rod['faces'].values():
        check(face == {'texture': '#bars', 'uv': [7, 0, 9, 16]}, 'Bar UV')
    digest = sha256()
    images, edges, originals = {}, {}, {}
    checked = matches = count = animations = 0
    examples = Image.new('RGB', (size * 12, size * 8))
    for path in sorted(p for p in pack.namelist() if p.startswith(PREFIX) or p == POST):
        digest.update(path.encode() + b'\0' + sha256(pack.read(path)).digest())
    for name in sorted(names):
        path = PREFIX + name + '.png'
        sidecar = path + '.mcmeta'
        source = image(stock.read(path))
        atlas = image(pack.read(path))
        scale = 1 if name == DATA else size // 16
        check((sidecar in stock.NameToInfo) == (sidecar in pack.NameToInfo), name + ' sidecar')
        if sidecar in stock.NameToInfo:
            animations += 1
            meta = json.loads(stock.read(sidecar))
            steps = source.height // source.width
            width = source.width * scale
            columns = 1
            if steps >= 200:
                columns = 20 if steps == 400 else 10
                meta['animation'].update(width=width, height=width)
            check(meta == json.loads(pack.read(sidecar)), name + ' timing')
            check(atlas.size == (width * columns, width * (steps // columns)), name + ' grid')
            check(max(atlas.size) <= 5120, name + ' excessive dimensions')
            source = source.crop((0, 0, source.width, source.width))
            frames = []
            for step in range(steps):
                x, y = (step % columns) * width, (step // columns) * width
                frame = atlas.crop((x, y, x + width, y + width))
                check(frame.getbbox(), name + ' blank frame')
                if name.startswith('sconce_fire'):
                    left, top, right, bottom = frame.getbbox()
                    check(left >= 6 * scale and right <= 10 * scale and top >= 12 * scale, name + ' moved')
                frames.append(frame)
            unique = len({sha256(f.tobytes()).digest() for f in frames})
            check(unique == steps or (name.startswith('cannon_target') and unique >= 5), name + ' frozen')
            if columns > 1:
                check(atlas.getchannel('A').getextrema() == (255, 255), name + ' fluid alpha')
                edges[name] = fluid_edges(frames)
                flow = 'flowing' in name
                phase = (0, steps // 3, steps - 1)
                prefix = LUMI + ('_flowing' if flow else '')
                if name != prefix:
                    tile = int(name.split('_')[-1])
                    n = 2 if flow else 4
                    for i, offset in enumerate(phase):
                        examples.paste(frames[offset], (4 * size * i + tile % n * width,
                                                        (4 * size if flow else 0) + tile // n * width))
            count += steps
            atlas = frames[0]
            del frames
        check(atlas.size == (source.width * scale, source.height * scale), name + ' model scale')
        images[name] = atlas
        originals[name] = source
        actual = atlas.getchannel('A')
        expected = source.getchannel('A').resize(atlas.size, Image.Resampling.NEAREST)
        check(actual.getextrema() == expected.getextrema(), name + ' alpha')
        matched = actual.tobytes() == expected.tobytes()
        matches += int(matched)
        if name in ('cannon', 'cannon_gunpowder', 'cannon_lit', 'bellows', 'copper_lantern1', 'gold_lantern',
                    'faucet', 'sconce', 'netherite_door_top', 'netherite_trapdoor', 'candle_holder', 'jar_top'):
            check(matched, name + ' holes')
        if name == DATA:
            check(atlas.tobytes() == source.tobytes(), 'Moonlight palette strip')
        for uv in boxes[name]:
            if area(source, uv).getbbox():
                check(area(atlas, uv).getbbox(), name + ' blank UV ' + str(uv))
                checked += 1
    check(animations == 44 and count == 7978, 'Animation inventory')
    validate_signals(images, size)
    print(size, len(names), 'sprites,', matches, 'exact alpha maps,', checked, 'UVs,', count, 'animation cells,',
          verify_edges(edges), 'peak mean edge difference,', digest.hexdigest())
    if evidence:
        evidence.mkdir(exist_ok=True, parents=True)
        examples.save(evidence / f'fields-{size}.png')
        projections(stock, images, size).save(evidence / f'models-{size}.png')
        if size == 128:
            projections(stock, originals, size).save(evidence / 'models-stock.png')


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('jars', type=Path)
    parser.add_argument('--evidence', type=Path)
    args = parser.parse_args()
    check(sha256((args.jars / JAR).read_bytes()).hexdigest() == SOURCE, 'Unexpected JAR')
    with ZipFile(args.jars / JAR) as stock:
        names = {p[len(PREFIX):-4] for p in stock.namelist() if p.startswith(PREFIX) and p.endswith('.png')}
        names.remove('transparent')
        check(len(names) == 629, 'Unexpected stock sprite set')
        boxes = model_uvs(stock, names)
        for size in (128, 64):
            with ZipFile(args.render / 'dist' / f'Illustrated-{MOD}-{size}x.zip') as pack:
                inspect(stock, pack, names, boxes, size, args.evidence)


if __name__ == '__main__':
    main()
