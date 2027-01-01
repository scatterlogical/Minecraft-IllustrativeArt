"""Test EnderIO's packaged placed sprites, nested conduit layouts and live sampler contracts."""
import argparse
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops, ImageStat

from holiday_models import Models, check, region, resources


PREFIX = 'assets/enderio/textures/block/'
EMPTY = ('ctm/fused_quartz/empty', 'ctm/clear_glass/empty')


def inventory(*archives):
    return {key: z for z in archives for key in z.namelist()
            if key.startswith(PREFIX) and key.endswith(('.png', '.png.mcmeta'))}


def load(archive, path):
    return Image.open(BytesIO(archive.read(path))).convert('RGBA')


def first(tile):
    return tile.crop((0, 0, tile.width, tile.width))


def mask(tile):
    return tile.getchannel('A')


def nearest(tile, side):
    return tile.resize((side, side), Image.Resampling.NEAREST)


def check_frames(name, atlas, animation):
    side = atlas.width
    count = atlas.height // side
    order = animation.get('frames', list(range(count)))
    check(order and all(0 <= i < count for i in order), name + ' frame indices')
    seen = set()
    template = first(atlas)
    for i in range(count):
        frame = atlas.crop((0, i * side, side, (i + 1) * side))
        check(frame.getbbox(), name + ' missing frame')
        seen.add(sha256(frame.tobytes()).digest())
        if name.endswith('_front_active') or name.startswith('conduit/'):
            check(mask(frame).tobytes() == mask(template).tobytes(), name + ' aperture moved')
        if name.startswith('conduit/'):
            # Both animated sleeves use only this window. Item additionally animates its core.
            diff = ImageChops.difference(frame.convert('RGB'), template.convert('RGB'))
            for box in [(1, 2, 3, 11)] + ([(11, 11, 15, 15)] if name.endswith('item') else []):
                diff.paste((0, 0, 0), tuple(i * side // 16 for i in box))
            check(not diff.getbbox(), name + ' paint moved outside its slot')
        if name.endswith(('_still', '_flowing')):
            for axis in ((1, 0), (0, 1)):
                diff = ImageChops.difference(frame, ImageChops.offset(frame, *axis))
                edge = (0, 0, 1 if axis[0] else side, 1 if axis[1] else side)
                seam = sum(ImageStat.Stat(diff.crop(edge)).mean)
                average = sum(ImageStat.Stat(diff).mean)
                check(seam < 28 + 3 * average, (name, axis, seam, average))
    check(len(seen) == count, (name, 'duplicate frames', len(seen), count))
    return count


def check_archive(models, wanted, pack, size, archive):
    actual = inventory(pack)
    check(actual.keys() == wanted.keys(), ('changed inventory', actual.keys() ^ wanted.keys()))
    digest = sha256()
    originals, current = {}, {}
    exact = populated = frames = timelines = 0
    for path in sorted(wanted):
        data = pack.read(path)
        digest.update(path.encode() + b'\0' + data)
        source = wanted[path]
        if path.endswith('.mcmeta'):
            check(json.loads(data) == json.loads(source.read(path)), path + ' timeline mismatch')
            continue
        name = path[len(PREFIX):-4]
        tile = load(source, path)
        painted = load(pack, path)
        check(painted.size == tuple(x * size // 16 for x in tile.size), name + ' dimensions')
        if path + '.mcmeta' in wanted:
            if name == 'end_steel_block':
                reference = mask(tile).resize(painted.size, Image.Resampling.NEAREST)
                check(mask(painted).tobytes() == reference.tobytes(), 'end steel frame opacity')
            timelines += 1
            animation = json.loads(pack.read(path + '.mcmeta'))['animation']
            frames += check_frames(name, painted, animation)
        originals[name] = first(tile)
        current[name] = first(painted)
        sample = mask(current[name])
        target = mask(nearest(originals[name], sample.width))
        exact += int(target.tobytes() == sample.tobytes())
        low, high = target.getextrema()
        if low == 0 or low == 255:
            check(sample.getextrema() == (low, high), (name, 'wrong alpha class', sample.getextrema()))
        else:
            check(0 < sample.getextrema()[0] < 255, (name, 'missing translucency'))
        if name.startswith('item_conduit_'):
            check(sample.getbbox() == target.getbbox(), name + ' arrow registration')
        if name == 'hollow_core_frame_inner':
            check(sample.tobytes() == target.tobytes(), name + ' portal aperture')
        if name.startswith('conduit/'):
            threshold = [0] * 128 + [255] * 128
            check(sample.point(threshold).tobytes() == target.point(threshold).tobytes(), name + ' channel mask')
        if name.startswith('capacitor_additionals/') and not name.endswith('bar_end'):
            check(sample.tobytes() == target.tobytes(), name + ' display clip')
        for uv in models.rectangles[name]:
            old = region(target, uv)
            new = region(sample, uv)
            if old.getbbox():
                check(new.getbbox(), (name, uv, 'missing UV'))
                if old.getextrema()[0] == 255:
                    check(new.getextrema()[0] == 255, (name, uv, 'hole in solid UV'))
                populated += 1
    check((len(current), timelines) == (190, 33), 'incomplete output')
    for key in EMPTY:
        source = first(load(archive, PREFIX + key + '.png'))
        check(not source.getbbox(), key + ' must be empty')
        originals[key] = source
        current[key] = nearest(source, size)
    print(size, digest.hexdigest(), populated, 'occupied UVs,', exact, 'exact masks,', frames, 'frames')
    return originals, current


def ctm(pieces, neighbours):
    # Clockwise bits alternate direct and diagonal neighbours from north to north-west.
    # Athena decides on a material for each quadrant independently.
    material = pieces['particle']
    side = material.width
    result = Image.new('RGBA', material.size)
    selected = []
    for n, (x, y) in enumerate(((1, 0), (1, 1), (0, 1), (0, 0))):
        left = neighbours & (1 << (n * 2))
        right = neighbours & (1 << ((n * 2 + 2) % 8))
        diagonal = neighbours & (1 << (n * 2 + 1))
        if left and right:
            key = 'empty' if diagonal else 'center'
        elif left or right:
            key = 'vertical' if (bool(left) ^ bool(n % 2)) else 'horizontal'
        else:
            key = 'particle'
        selected.append(key)
        box = (x * side // 2, y * side // 2, (x + 1) * side // 2, (y + 1) * side // 2)
        result.paste(pieces[key].crop(box), box)
    return tuple(selected), result


def assembled_connections(pieces, size, bank):
    # A concave joint, two plain seams and a fully surrounded corner in the same wall.
    cells = {(x, y) for x in range(3) for y in range(3)} - {(1, 0)}
    directions = [(0, -1), (1, -1), (1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1)]
    wall = Image.new('RGBA', (size * 3, size * 3))
    for x, y in cells:
        bits = sum(1 << i for i, (dx, dy) in enumerate(directions) if (x + dx, y + dy) in cells)
        tile = ctm(pieces, bits)[1]
        wall.paste(tile, (x * size, y * size))
    if bank:
        # The reflection has slope -1. Follow it one pixel across an internal edge on each axis.
        for offset in range(size // 8, size - size // 8):
            along = size + offset
            lower = 2 * size
            for a, b in [((along, lower - 1), (along - 1, lower)), ((lower - 1, along), (lower, along - 1))]:
                check(wall.getpixel(a) == wall.getpixel(b), ('interrupted bank highlight', a, b))
    return wall


def check_connections(archive, models, current, size, output):
    rules = resources(archive, 'enderio', 'athena')
    check(len(rules) == 714, 'glass selection changed')
    names = {tuple(sorted(model['ctm_textures'].items())) for model in rules.values()}
    names.update(tuple(sorted(model['ctm_textures'].items()))
                 for model in models.models.values() if 'ctm_textures' in model)
    check(len(names) == 5, 'bank or glass set changed')
    for mappings in sorted(names):
        pieces = {key: current[path.split(':block/')[1]] for key, path in mappings}
        bank = '_bank' in dict(mappings)['particle']
        wall = assembled_connections(pieces, size, bank)
        surfaces = dict(ctm(pieces, bits) for bits in range(256))
        check(len(surfaces) == 47, 'distinct neighbourhood count')
        for keys, tile in surfaces.items():
            alpha = mask(tile)
            for i, (x, y) in enumerate(((11, 0), (15, 11), (4, 15), (0, 4))):
                exposed = keys[i] in ('particle', ('horizontal' if i % 2 == 0 else 'vertical'))
                value = alpha.getpixel((x * size // 16, y * size // 16))
                check(value == (255 if bank or exposed else 0), (keys, i, 'seam'))
        if output:
            page = Image.new('RGBA', (size * 8, size * 6))
            for i, tile in enumerate(surfaces.values()):
                page.paste(tile, (size * (i % 8), size * (i // 8)))
            label = dict(mappings)['particle'].split(':block/')[1].replace('/', '-')
            wall.save(output / f'wall-{size}-{label}.png')
            page.save(output / f'connected-{size}-{label}.png')


def check_sampler(current, size):
    prefix = 'capacitor_additionals/capacitor_bank_bar_'
    for category, span in [('energy', (7, 9)), ('full', (6, 10)), ('end', (6, 10))]:
        bar = mask(current[prefix + category])
        check(region(bar, (span[0], 0, span[1], 16)).getextrema() == (255, 255), category + ' cap bar gap')
    for key in current:
        if key.endswith('_front_active'):
            standby = current[key.removesuffix('_active')]
            check(standby.size == current[key].size, key + ' state dimensions')
            check(mask(standby).tobytes() == mask(current[key]).tobytes(), key + ' changing cutout')
            check(standby.tobytes() != current[key].tobytes(), key + ' static controls')
    door = [current['dark_steel_door_' + part] for part in ('top', 'bottom')]
    # The latch and the central row of bolts straddle this cut, so neighbouring pixels differ.
    top = door[0].crop((0, size - 1, size, size))
    bottom = door[1].crop((0, 0, size, 1))
    check(mask(top).getextrema() == mask(bottom).getextrema() == (255, 255), 'open door seam')
    check(max(ImageStat.Stat(ImageChops.difference(top, bottom)).mean) < 20, 'door seam discontinuity')


def probes(models, originals, current, size, output):
    views = [('fluid_tank_body', 'north'), ('pressurized_fluid_tank_body', 'east'),
             ('powered_spawner_front', 'north'), ('powered_spawner_front_on', 'north'),
             ('dialing_device', 'up'), ('hollow_core_frame', 'north'),
             ('impulse_hopper_front', 'north'), ('enchanter_book', 'up'),
             ('machine_frame', 'south'), ('soul_machine_frame', 'north'),
             ('energetic_photovoltaic_module_base', 'up'), ('conduit_connector', 'up')]
    conduit_models = ('conduit_connection', 'conduit_core')
    for name in conduit_models:
        models.resolve(name)['textures']['missing'] = 'enderio:block/selected'
    page = Image.new('RGB', (8 * size, (len(views) + 3) // 4 * size), '#747280')
    for i, (name, face) in enumerate(views):
        for j, tiles in enumerate((originals, current)):
            sample = models.view(name, face, tiles, size)
            check(sample.getbbox(), (name, face, 'blank'))
            page.paste(sample, ((i % 4 * 2 + j) * size, i // 4 * size), sample)
    channels = sorted(k for k in current if k.startswith('conduit/'))
    check(len(channels) == 16, 'missing conduit sheets')
    bundle = Image.new('RGB', (8 * size, 4 * size), '#747280')
    for i, name in enumerate(channels):
        for j, tiles in enumerate((originals, current)):
            faces = [models.view(model, 'north', {'selected': tiles[name]}, size * 2)
                     for model in conduit_models]
            for side in (0, 90, 180, 270):
                faces[1].alpha_composite(faces[0].rotate(side))
            sample = faces[1].resize((size, size), Image.Resampling.NEAREST)
            check(sample.getbbox(), name + ' empty conduit')
            bundle.paste(sample, ((i % 4 * 2 + j) * size, i // 4 * size), sample)
    if output:
        page.save(output / f'models-{size}.png')
        bundle.save(output / f'conduits-{size}.png')


def check_housings(models, current, size, output):
    devices = sorted(k.removesuffix('_front_active') for k in current if k.endswith('_front_active'))
    check(len(devices) == 12, 'powered face count')
    gallery = Image.new('RGB', (8 * size, len(devices) // 2 * size), '#727583')
    count = 0
    thumbnails = {}
    for row, device in enumerate(devices):
        variants = models.states[device]['variants']
        for rotation, facing in enumerate(('north', 'east', 'south', 'west')):
            for on in (False, True):
                state = variants['facing=' + facing + ',powered=' + str(on).lower()]
                check(state.get('y', 0) == rotation * 90, (device, state))
                composite = models.resolve(state['model'].removeprefix(models.prefix))
                leaf = composite['children']['machine']['parent'].removeprefix(models.prefix)
                machine = models.resolve(leaf)
                if device == 'powered_spawner':
                    frame = machine['children']['frame']['parent'].removeprefix(models.prefix)
                    child = machine['children']['front']
                    front = models.resolve(child['parent'].removeprefix(models.prefix))
                    address = child.get('textures', front['textures'])['front']
                    view = models.view(frame, 'north', current, size)
                    face = models.view('powered_spawner_front', 'north',
                                       {'powered_spawner_front': current[address.removeprefix(models.prefix)]}, size)
                    view.alpha_composite(face)
                else:
                    address = machine['textures']['north']
                    view = nearest(current[address.removeprefix(models.prefix)], size)
                expected = models.prefix + device + '_front' + ('_active' if on else '')
                check(address == expected, (device, state, address))
                count += 1
                if facing == 'north':
                    # A model can select two different texture names and still show identical pixels.
                    small = view.convert('RGB').resize((32, 32), Image.Resampling.BOX)
                    fingerprint = small.tobytes()
                    check(fingerprint not in thumbnails, (device, on, thumbnails.get(fingerprint)))
                    thumbnails[fingerprint] = (device, on)
                    gallery.paste(view, ((row % 2 * 4 + int(on)) * size, row // 2 * size), view)
                    if not on and device != 'powered_spawner':
                        for column, direction in ((2, 'east'), (3, 'south')):
                            tile = nearest(current[machine['textures'][direction].removeprefix(models.prefix)], size)
                            gallery.paste(tile, ((row % 2 * 4 + column) * size, row // 2 * size), tile)
    print(count, 'powered and unpowered variants')
    if output:
        gallery.save(output / f'states-{size}.png')


def check_overrides(ref, models, originals, current, size, output):
    # Use the installed ladder and bar templates, including fractional and mirrored clamp UVs.
    tested = set()
    views = []
    for key, model in list(models.models.items()):
        if not key.startswith(('dark_steel_bars_', 'end_steel_bars_')) and key != 'dark_steel_ladder':
            continue
        file = 'assets/minecraft/models/' + model['parent'].removeprefix('minecraft:') + '.json'
        base = json.loads(ref.read(file))
        base['textures'] = {**base.get('textures', {}), **model['textures']}
        for element in base['elements']:
            for face in element['faces'].values():
                name = models.texture(base, face)
                area = tuple(face['uv'])
                tested.add((name, area))
                old = region(mask(nearest(originals[name], size)), area)
                new = region(mask(current[name]), area)
                if key == 'dark_steel_ladder' or old.getextrema()[0] == 255:
                    check(new.getextrema()[0] == 255, (key, area, 'template loses coverage'))
                else:
                    check(new.tobytes() == old.tobytes(), (key, area, 'bar mask changed'))
        probe = 'reference/' + key
        models.models[probe] = base
        side = 'north' if key == 'dark_steel_ladder' else 'up' if key.endswith('_post') else 'east'
        if not any(side in el['faces'] for el in base['elements']):
            side = next(iter(base['elements'][0]['faces']))
        views.append((probe, side))
    check(len(views) == 11, 'missing override')
    print(len(tested), 'distinct reference UVs')
    if output:
        page = Image.new('RGB', (8 * size, 3 * size), '#76757a')
        for index, (name, side) in enumerate(views):
            for j, tiles in enumerate((originals, current)):
                tile = models.view(name, side, tiles, size)
                if j:
                    check(tile.getbbox(), (name, side))
                page.paste(tile, ((index % 4 * 2 + j) * size, index // 4 * size), tile)
        page.save(output / f'overrides-{size}.png')


def run():
    parser = argparse.ArgumentParser()
    parser.add_argument('jar', type=Path)
    parser.add_argument('--dist', type=Path, default=Path('out/enderio/dist'))
    parser.add_argument('--evidence', type=Path)
    parser.add_argument('--vanilla', type=Path)
    args = parser.parse_args()
    if args.evidence:
        args.evidence.mkdir(parents=True, exist_ok=True)
    pin = json.loads(Path('Workshop/setup/sources.json').read_text())['public'][args.jar.name][0]
    check(sha256(args.jar.read_bytes()).hexdigest() == pin, 'wrong EnderIO archive')
    with ZipFile(args.jar) as archive:
        models = Models(archive, 'enderio')
        module, = [key for key in archive.namelist() if 'modded-conduits' in key and key.endswith('.jar')]
        with ZipFile(BytesIO(archive.read(module))) as nested:
            wanted = inventory(archive, nested)
            del wanted[PREFIX + 'smelter_front_active.png.mcmeta']
            for key in EMPTY:
                del wanted[PREFIX + key + '.png']
            for size in (128, 64):
                path, = args.dist.glob(f'*{size}x.zip')
                with ZipFile(path) as pack:
                    originals, current = check_archive(models, wanted, pack, size, archive)
                    check_sampler(current, size)
                    check_housings(models, current, size, args.evidence)
                    if args.vanilla:
                        with ZipFile(args.vanilla) as ref:
                            check_overrides(ref, models, originals, current, size, args.evidence)
                    check_connections(archive, models, current, size, args.evidence)
                    probes(models, originals, current, size, args.evidence)


if __name__ == '__main__':
    run()
