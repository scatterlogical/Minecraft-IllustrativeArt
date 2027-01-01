"""Compare two rendered Mekanism packs with their pinned model and CTM sprite contracts."""
import argparse
import json
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_pilot import load, mask, require


def check(ns, size, folder, archive, output):
    prefix = f'assets/{ns}/textures/'
    root = folder / 'png' / str(size)
    catalogue = folder / 'catalog.json'
    if not catalogue.exists():
        catalogue = folder / (ns + '.json')
    rows = {r['key']: r for r in json.loads(catalogue.read_text())
            if r['ns'] == ns and r['key'].startswith(('block/', 'ctm/'))}
    names = {p[len(prefix):-4] for p in archive.namelist() if p.startswith(prefix) and p.endswith('.png')}
    require(rows.keys() == {p for p in names if p.startswith(('block/', 'ctm/'))}, 'Incomplete block or CTM route')
    links = 0
    exact = 0
    targets = set()

    def load_face(key):
        return load(root / (prefix + key + '.png'))

    for key, row in rows.items():
        path = prefix + key + '.png'
        original = load(BytesIO(archive.read(path)))
        result = load_face(key)
        meta = json.loads(archive.read(path + '.mcmeta')) if path + '.mcmeta' in archive.namelist() else {}
        require((row.get('mcmeta') or {}) == meta, 'Metadata changed on ' + key)
        if 'ctm' in meta:
            ctm = meta['ctm']
            for entry in meta.get('extra', ctm.get('extra', {})).get('connect_to', []):
                block = entry['block']
                state = 'assets/' + block.replace(':', '/blockstates/') + '.json'
                require(state in archive.namelist(), 'Unknown connected neighbour ' + block)
                targets.add(block)
            for texture in ctm.get('textures', []) + ([ctm['proxy']] if 'proxy' in ctm else []):
                owner, name = texture.split(':', 1)
                require(owner == ns and name in rows, 'Missing link to ' + texture)
                links += 1
        width = size
        if key.startswith('ctm/'):
            width *= original.width // 16
        require(result.size == (width, width * original.height // original.width), 'Geometry mismatch on ' + key)
        if 'animation' in meta:
            require(original.height * result.width == original.width * result.height, 'Frame count changed on ' + key)
        source_mask = mask(original.resize(result.size, Image.Resampling.NEAREST))
        diff = ImageChops.difference(mask(result), source_mask)
        if not diff.getbbox():
            exact += 1
        elif key == 'block/nutritional_liquifier':
            # The window's beveled glass glints can differ inside its actual model aperture.
            u = size // 32
            diff.paste(0, (u, 18 * u, 15 * u, 26 * u))
            require(not diff.getbbox(), 'Window changes outside model UV')
            window = result.crop((u, 18 * u, 15 * u, 26 * u))
            require(0 < mask(window).histogram()[255] < 12 * u * u, 'Blocked or missing glass')
        elif size == 64 and key == 'block/models/digital_miner_screen_cmd':
            # Original screen includes two source pixels of bleed below the actual 12x8 UV.
            require(diff.getbbox() == (0, 32, 48, 33), 'Display clipping changed')
        else:
            raise ValueError(f'Unexpected UV footprint on {key} at {size}')
    print(ns, size, len(rows), 'paths,', links, 'links,', len(targets), 'neighbours,', exact, 'threshold matches')
    if ns == 'mekanism':
        check_machines(size, load_face, rows, output)
    if not output:
        return
    output.mkdir(parents=True, exist_ok=True)
    keys = ['reactor_glass', 'turbine_casing', 'saturating_condenser', 'fission_reactor_casing']
    if ns == 'mekanism':
        keys = ['structural_glass', 'dynamic_tank', 'induction_casing', 'steel_casing']
    proof = Image.new('RGBA', (size * 8, size * 4), '#4d515b')
    for i, key in enumerate(keys):
        base = load_face('block/' + key)
        tiles = load_face('ctm/' + key)
        # A 4x2 rectangle assembled per quarter. Only straight and interior joins are needed.
        for x in range(8):
            for y in range(4):
                horizontal, vertical = x not in [0, 7], y not in [0, 3]
                texture = tiles if horizontal or vertical else base
                left = (x % 2) * size // 2 + size * (vertical and not horizontal)
                top = (y % 2) * size // 2 + size * (horizontal and not vertical)
                tile = texture.crop((left, top, left + size // 2, top + size // 2))
                proof.alpha_composite(tile, (i % 2 * size * 4 + x * size // 2, i // 2 * size * 2 + y * size // 2))
    proof.save(output / f'{ns}-ctm-{size}.png')


def check_machines(size, face, rows, output):
    u = size // 16
    lamps = face('block/factory/led')
    factory_ids = sorted(name[:-5] for name in rows if name.startswith('block/factory/') and name.endswith('_front'))
    require(len(factory_ids) == 9, 'Missing factories')
    board = Image.new('RGBA', (size * len(factory_ids), size * 4), '#655061')
    for i, base in enumerate(factory_ids):
        for tier in range(4):
            led = lamps.crop((0, tier * u, 6 * u, (tier + 1) * u))
            for name, y in [('top', 15), ('front', 0), ('front_active', 0)]:
                panel = face(base + name)
                mask_before = mask(panel)
                require(mask_before.histogram()[0] == 6 * u * u, 'Wrong factory lamp notch')
                panel.alpha_composite(led, (5 * u, y * u))
                require(mask(panel).getextrema() == (255, 255), 'Gap at ' + base + name)
                if tier == i % 4:
                    board.alpha_composite(panel, (i * size, ['top', 'front', 'front_active'].index(name) * size))
        board.alpha_composite(face(base + 'side'), (i * size, size * 3))
    # Animation bank and loose meter must agree, including each 2x2 subframe.
    key = 'thermal_evaporation_controller_on_led'
    standalone, atlas = face('block/' + key), face('ctm/' + key)
    for i in range(6):
        meter = standalone.crop((0, size * i, size, size * (i + 1)))
        for x in range(2):
            for y in range(2):
                left, top = x * size, (2 * i + y) * size
                tile = atlas.crop((left, top, left + size, top + size))
                require(tile.tobytes() == meter.tobytes(), 'Mismatched thermal meter at frame ' + str(i))
    if output:
        output.mkdir(parents=True, exist_ok=True)
        board.save(output / f'mekanism-factories-{size}.png')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--proof', type=Path)
    parser.add_argument('--pack', choices=['Mekanism', 'MekanismGenerators'])
    args = parser.parse_args()
    for mod in ([args.pack] if args.pack else ['Mekanism', 'MekanismGenerators']):
        with ZipFile(args.mods / (mod + '-1.21.1-10.7.19.85.jar')) as jar:
            for resolution in [128, 64]:
                check(mod.lower(), resolution, args.render, jar, args.proof)
