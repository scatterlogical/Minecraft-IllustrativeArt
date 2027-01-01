"""Check RS add-on masks, disk placements, layered model faces and animation against the shipped jars."""
import argparse
from contextlib import ExitStack
from functools import lru_cache
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops, ImageOps

from check_ae_machines import north
from check_pilot import load, mask, require
from check_uv import inspect

RS = 'refinedstorage'
TRANSMITTER = 'interdimensionalwirelesstransmitter'
PACKS = {
    'extradisks': ('ExtraDisks-1.21.1-4.0.15.jar', 22),
    'refinedtypes': ('refined-types-1.21.1-0.3.2.jar', 35),
    'extrastorage': ('ExtraStorage-1.21.1-5.1.0.jar', 22),
    'cabletiers': ('cabletiers-neoforge-1.21.1-0.6.15.jar', 72),
    TRANSMITTER: (TRANSMITTER + '-neoforge-1.21.1-0.1.5.jar', 18),
}
DYES = ('black blue brown cyan gray green light_blue light_gray lime magenta orange pink '
        'purple red white yellow inactive').split()
TIERS = ['elite', 'ultra', 'mega', 'creative']


def check(args, jars, catalogue, size):
    unit = size // 16

    @lru_cache(None)
    def model(ns, key):
        data = json.loads(jars[ns].read('assets/' + ns + '/models/block/' + key + '.json'))
        parent = data.get('parent', '').split(':block/')
        slots, parts = model(*parent) if len(parent) == 2 and parent[0] in jars else ({}, [])
        return {**slots, **data.get('textures', {})}, data.get('elements', parts)

    @lru_cache(None)
    def image(ns, key, stock=False):
        path = f'assets/{ns}/textures/block/{key}.png'
        if stock:
            raw = load(BytesIO(jars[ns].read(path)))
            return raw.resize((size, size * raw.height // raw.width), Image.Resampling.NEAREST)
        folder = args.rs if ns == RS else args.render
        return load(folder / 'png' / str(size) / path)

    def proof(name, images, columns):
        if not args.proof:
            return
        board = Image.new('RGBA', (size * columns, size * ((len(images) + columns - 1) // columns)), '#475361')
        for index, part in enumerate(images):
            board.alpha_composite(part, (index % columns * size, index // columns * size))
        board.save(args.proof / f'rs-{name}-{size}.png')

    def assemble(ns, key, side, frame=0, stock_rs=False):
        slots, parts = model(ns, key)
        out = Image.new('RGBA', (size, size))
        for part in parts:
            face = part['faces'].get(side)
            if not face or face.get('uv') == [0, 0, 0, 0]:
                continue
            require(face.get('uv', [0, 0, 16, 16]) == [0, 0, 16, 16] and not face.get('rotation'), key + ' UV')
            owner, name = slots[face['texture'][1:]].split(':block/')
            layer = image(owner, name, stock_rs and owner == RS)
            index = frame if layer.height > size else 0
            layer = layer.crop((0, index * size, size, (index + 1) * size))
            require(not ImageChops.multiply(mask(layer), mask(out)).getbbox(), key + ' ' + side + ' overlap')
            out.alpha_composite(layer)
        require(mask(out).getextrema() == (255, 255), key + ' ' + side + ' open face')
        return out

    for ns, (_, count) in PACKS.items():
        jar = jars[ns]
        rows = {r['key'][6:]: r for r in catalogue if r['ns'] == ns and r['key'].startswith('block/')}
        prefix = f'assets/{ns}/textures/block/'
        paths = {p[len(prefix):-4] for p in jar.namelist() if p.startswith(prefix) and p.endswith('.png')}
        require(rows.keys() == paths and len(rows) == count, ns + ' inventory')
        for key, row in rows.items():
            original, result = image(ns, key, True), image(ns, key)
            require(original.size == result.size, key + ' scale')
            metadata = prefix + key + '.png.mcmeta'
            source = json.loads(jar.read(metadata)) if metadata in jar.namelist() else {}
            require((row.get('mcmeta') or {}) == source, key + ' playback')
            changes = ImageChops.difference(mask(original), mask(result))
            expected = 0
            if key in ('network_energizer', 'network_energizer_outside'):
                expected = 57 * result.height // size
            if key in ('autocrafter/cutouts/side_tier/elite', 'autocrafter/cutouts/side_tier/ultra'):
                expected = 2
                for x in (1, 14):
                    corner = (x * unit, 4 * unit, (x + 1) * unit, 5 * unit)
                    require(changes.crop(corner).getextrema() == (255, 255), key + ' rail end')
            require(changes.histogram()[255] == expected * unit ** 2, key + ' unexpected alpha change')
        print(ns, size, count, 'paths checked')

    cable = 'cabletiers'
    for tier in TIERS:
        views = [assemble(cable, tier + '_autocrafter/' + dye, side) for dye in DYES for side in ('north', 'up')]
        require(len(set(v.tobytes() for v in views)) == len(views), tier + ' repeated channel')
        proof(tier, views, 10)
    views = [assemble('extrastorage', 'crafter/' + metal, side)
             for metal in ('inactive', 'iron', 'gold', 'diamond', 'netherite') for side in ('north', 'up')]
    proof('crafters', views, 10)
    for stock in (True, False):
        off = assemble('refinedtypes', 'network_energizer_inactive', 'north', stock_rs=stock)
    frames = [assemble('refinedtypes', 'network_energizer_on', 'north', n) for n in range(12)]
    require(len(set(f.tobytes() for f in frames)) == 12, 'Repeated pulse frame')
    proof('energizer', [off, *frames], 7)

    def project(ns, name, stock):
        view = north(jars[ns], ns, name, lambda k: image(ns, k, stock), size)
        return view.crop((4 * unit, 5 * unit, 20 * unit, 21 * unit))

    def east(ns, key, stock=False):
        slots, parts = model(ns, key)
        view = Image.new('RGBA', (size, size))
        for part in sorted(parts, key=lambda entry: entry['to'][0]):
            face = part['faces'].get('east')
            x, y, z = part['from']
            w, h, d = part['to']
            if not face or d == z or h == y:
                continue
            u, v, a, b = [n * unit for n in face['uv']]
            atlas = image(*slots[face['texture'][1:]].split(':block/'), stock)
            region = atlas.crop((min(u, a), min(v, b), max(u, a), max(v, b)))
            if u > a:
                region = ImageOps.mirror(region)
            if v > b:
                region = ImageOps.flip(region)
            region = region.rotate(-face.get('rotation', 0), expand=True)
            crop = region.resize(((d - z) * unit, (h - y) * unit), Image.Resampling.NEAREST)
            view.alpha_composite(crop, ((16 - d) * unit, (16 - h) * unit))
        return view

    devices = [(TRANSMITTER, 'interdimensional_wireless_transmitter/' + dye) for dye in DYES]
    devices.extend((cable, tier + '_' + p) for tier in TIERS for p in ('importer', 'exporter'))
    devices.extend(('extrastorage', 'advanced_' + p) for p in ('importer', 'exporter'))
    views = []
    for ns, name in devices:
        stock, new = [project(ns, name, s) for s in (True, False)]
        require(stock.getbbox() and mask(stock).tobytes() == mask(new).tobytes(), name + ' projection')
        views.extend((stock, new))
    proof('devices', views, 10)
    profiles = []
    for ns, name in devices:
        stock, new = [east(ns, name, s) for s in (True, False)]
        require(stock.getbbox() and mask(stock).tobytes() == mask(new).tobytes(), name + ' east projection')
        profiles.extend((stock, new))
    profiles.extend(east(cable, tier + '_constructor/active') for tier in TIERS)
    proof('east', profiles, 10)
    tools = []
    for tier in TIERS:
        for device in ('constructor', 'destructor'):
            for state in ('inactive', 'active'):
                key = f'{tier}_{device}/{state}'
                for stock in (True, False):
                    front = assemble(cable, key, 'north', stock_rs=stock)
                border = Image.new('RGBA', (size, size))
                slots, parts = model(cable, key)
                atlas = image(*slots['border'].split(':block/'))
                rear = Image.new('RGBA', (size, size))
                for part in parts[:2][::-1]:
                    uv = [n * unit for n in part['faces']['south']['uv']]
                    dest = (part['from'][0] * unit, (16 - part['to'][1]) * unit)
                    rear.alpha_composite(atlas.crop(uv), dest)
                border.alpha_composite(front.resize((12 * unit, 12 * unit)), (2 * unit, 2 * unit))
                tools.extend((border, rear))
    proof('tools', tools, 8)

    labels = []
    for ns, types in [('extradisks', ['item', 'fluid', 'chemical']), ('refinedtypes', ['energy', 'source', 'soul'])]:
        for kind in types:
            key = f'disk/{kind}_disk'
            slots, parts = model(ns, key)
            require(slots['base'] == ns + ':block/' + key and len(parts) == 3, key + ' incorrect binding')
            label = Image.new('RGBA', (5 * unit, 2 * unit))
            for part in parts:
                x, y = (16 - part['to'][0]) * unit, (16 - part['to'][1]) * unit
                uv = [value * unit for value in part['faces']['north']['uv']]
                label.alpha_composite(image(ns, key).crop(uv), (x, y))
            require(mask(label).histogram()[0] == unit ** 2, key + ' missing label')
            require(not mask(label).crop((3 * unit, unit, 4 * unit, 2 * unit)).getbbox(), key + ' obstructed LED')
            labels.append(label)
    require(len(set(f.tobytes() for f in labels)) == len(labels), 'Repeated disk material')
    leds = image(RS, 'disk/leds')
    for tier in TIERS:
        banks = []
        for dye in DYES:
            key = tier + '_disk_interface/' + (dye if dye == 'inactive' else 'base_' + dye)
            for stock in (True, False):
                bank = assemble(cable, key, 'north', stock_rs=stock)
            for index, label in enumerate(labels):
                x, y = (2 + index // 3 * 7) * unit, (6 + index % 3 * 3) * unit
                bank.alpha_composite(label, (x, y))
                u = index % 4 * unit
                bank.alpha_composite(leds.crop((u, 0, u + unit, unit)), (x + 3 * unit, y + unit))
            banks.append(bank)
        proof(tier + '-disks', banks, 9)
    print(size, 'layered faces, disk labels, devices and twelve frames checked')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--rs', type=Path, required=True, help='Refined Storage render directory')
    parser.add_argument('--proof', type=Path)
    config = parser.parse_args()
    if config.proof:
        config.proof.mkdir(parents=True, exist_ok=True)
    with ExitStack() as stack:
        archives = {name: stack.enter_context(ZipFile(config.mods / file)) for name, (file, count) in PACKS.items()}
        archives[RS] = stack.enter_context(ZipFile(config.mods / 'refinedstorage-neoforge-2.0.9.jar'))
        for namespace in PACKS:
            folders = [config.render / 'png' / str(res) for res in (128, 64)]
            require(not inspect(namespace, archives[namespace], folders), namespace + ' lost solid UV')
        catalog = json.loads((config.render / 'catalog.json').read_text())
        for resolution in (128, 64):
            check(config, archives, catalog, resolution)
