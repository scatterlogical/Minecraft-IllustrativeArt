"""Check packaged block paths, masks, timelines and Create connected texture slots."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_railways import ROOT, mask, require

JAR = 'createaddition-1.7.2.jar'
PREFIX = 'assets/createaddition/textures/block/'
RESHAPED = {
    'barbed_wire/block', 'connector/bulb', 'connector/bulb_off', 'connector/bulb_old_lit',
    'overcharged_casing/overcharged_casing_connected', 'tesla_coil/lightning', 'tesla_coil/lightning_new'
}


def load(archive, key):
    return Image.open(BytesIO(archive.read(PREFIX + key + '.png'))).convert('RGBA')


def check(stock, pack, output, size, proof):
    def inventory(archive):
        return {k[len(PREFIX):-4] for k in archive.namelist() if k.startswith(PREFIX) and k.endswith('.png')}

    keys = inventory(stock)
    require(keys == inventory(pack) and len(keys) == 75, 'Inventory')
    surfaces = {}
    digest = sha256()
    timelines = connected = 0
    for key in sorted(keys):
        path = PREFIX + key + '.png'
        data = pack.read(path)
        require(data == (output / 'png' / str(size) / path).read_bytes(), key + ' stale proof')
        digest.update(('block/' + key + '.png').encode() + b'\0' + sha256(data).digest())
        original = load(stock, key)
        art = load(pack, key)
        surfaces[key] = art
        require(art.size == tuple(n * size // 16 for n in original.size), key + ' dimensions')
        if key not in RESHAPED:
            expected = mask(original).resize(art.size, Image.Resampling.NEAREST)
            require(not ImageChops.difference(expected, mask(art)).getbbox(), key + ' atlas boundaries')
        if path + '.mcmeta' in stock.NameToInfo:
            timelines += 1
            require(json.loads(stock.read(path + '.mcmeta')) == json.loads(pack.read(path + '.mcmeta')), key)
            side = art.width
            phases = set()
            for y in range(0, art.height, side):
                frame = art.crop((0, y, side, y + side))
                phases.add(sha256(frame.tobytes()).digest())
                if key.endswith('lightning_new'):
                    for top, bottom in [(1, 7), (4, 10), (7, 13), (8.5, 14.5), (1, 14.5)]:
                        region = tuple(round(i * size / 16) for i in [1, top, 15, bottom])
                        require(mask(frame.crop(region)).getextrema() == (0, 255), key + ' blank discharge window')
            require(len(phases) == art.height // side, key + ' lost motion')
        if '_connected' in key:
            connected += 1
            for y in range(art.height // size):
                for x in range(art.width // size):
                    def occupied(im, unit):
                        return bool(im.crop((x * unit, y * unit, (x + 1) * unit, (y + 1) * unit)).getbbox())
                    require(occupied(original, 16) == occupied(art, size), f'{key} {x},{y}')
    require((timelines, connected) == (3, 10), 'Layout count')
    for prefix, region in [
        ('connector/copper_', (0, 6, 8, 8)), ('connector/large_', (4, 2, 16, 4)),
        ('redstone_connector/redstone_connector_base_', (7, 0, 9, 5)),
        ('redstone_relay/redstone_relay_stone', (7, 0, 9, 5)), ('connector/bulb', (7, 2, 11, 6))
    ]:
        if 'bulb' in prefix:
            pair = ('', '_off')
        elif prefix.endswith('_stone'):
            pair = ('', '_on')
        elif 'redstone' in prefix:
            pair = ('off', 'on')
        else:
            pair = ('pull', 'push')
        left, right = (surfaces[prefix + suffix] for suffix in pair)
        require(mask(left).tobytes() == mask(right).tobytes(), prefix + ' state footprint')
        difference = ImageChops.difference(left.convert('RGB'), right.convert('RGB'))
        window = difference.crop(tuple(i * size // 16 for i in region))
        require(max(high for low, high in window.getextrema()) > 36, prefix + ' indistinct states')
    portable = surfaces['portable_energy_interface/block']
    samples = [portable.getpixel((x * size // 16, 9 * size // 16)) for x in (8, 24)]
    require(samples[1][0] - samples[0][0] > 80, 'Portable indicator')
    for key in ('modular_accumulator/block', 'modular_accumulator/block_top',
                'copper_wire_casing/block', 'overcharged_casing/overcharged_casing'):
        row = 3 if key.startswith('modular') else 0
        tile = surfaces[key + '_connected'].crop((0, row * size, size, (row + 1) * size))
        require(tile.tobytes() == surfaces[key].tobytes(), key + ' isolated CT slot')

    result = Image.new('RGBA', (size * 6, size * 4))
    for i, key in enumerate(['modular_accumulator/block_connected', 'modular_accumulator/block_top_connected']):
        for y in range(3):
            for x in range(3):
                tile = surfaces[key].crop(((x + 1) * size, y * size, (x + 2) * size, (y + 1) * size))
                result.paste(tile, ((x + 3 * i) * size, y * size))
    for i in range(6):
        result.paste(surfaces['biomass_pellet_block/side'], (i * size, size * 3))
    result.save(proof / f'repeats-{size}.png')
    print(size, len(keys), 'paths', timelines, 'timelines', connected, 'connected sheets', digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    for arg in ['jars', 'output', 'proof']:
        parser.add_argument(arg, type=Path)
    args = parser.parse_args()
    args.proof.mkdir(exist_ok=True, parents=True)
    source = args.jars / JAR
    pin = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public'][JAR][0]
    require(sha256(source.read_bytes()).hexdigest() == pin, 'Wrong JAR')
    with ZipFile(source) as original_jar:
        for resolution in (128, 64):
            with ZipFile(args.output / 'dist' / f'Illustrated-createaddition-{resolution}x.zip') as archive:
                check(original_jar, archive, args.output, resolution, args.proof)
