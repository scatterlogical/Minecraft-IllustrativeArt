"""Verify the two chemical inserts and the transmitter cover, optionally building flat native drive previews."""
import argparse
import json
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_pilot import load, require

PACKS = {
    'appmek': ('Applied-Mekanistics-1.6.3.jar', 1),
    'mekanismcovers': ('mekanismcovers-1.3-BETA+1.21.jar', 2),
    'refinedstorage_mekanism_integration': ('refinedstorage-mekanism-integration-1.2.0.jar', 6)
}


def texture(render, ns, key, size):
    return load(render / 'png' / str(size) / f'assets/{ns}/textures/block/{key}.png')


def check_shapes(render, mods, size):
    for ns, (filename, count) in PACKS.items():
        with ZipFile(mods / filename) as archive:
            prefix = f'assets/{ns}/textures/block/'
            paths = [n for n in archive.namelist() if n.startswith(prefix) and n.endswith('.png')]
            require(len(paths) == count, 'Unexpected route count for ' + ns)
            for path in paths:
                result = texture(render, ns, path[len(prefix):-4], size)
                require(result.size == (size, size), 'Wrong size for ' + path)
                original = load(BytesIO(archive.read(path))).resize(result.size, Image.Resampling.NEAREST)
                diff = ImageChops.difference(result.getchannel('A'), original.getchannel('A'))
                require(not diff.getbbox(), 'Changed alpha on ' + path)
            print(ns, size, count, 'matched alpha planes')
    with ZipFile(mods / PACKS['appmek'][0]) as archive:
        labels = texture(render, 'appmek', 'drive/drive_cells', size)
        colors = set()
        for i, capacity in enumerate(['1k', '4k', '16k', '64k', '256k']):
            path = f'assets/appmek/models/block/drive/cells/chemical_storage_cell_{capacity}.json'
            faces = json.loads(archive.read(path))['elements'][0]['faces']
            rect = [0, i * 2, 6, i * 2 + 2]
            require(faces['north']['uv'] == rect, 'Changed front ' + path)
            for direction in ('up', 'down'):
                require(faces[direction]['uv'] == [6, rect[1], 0, rect[3]], 'Changed reflected UV ' + path)
            colors.add(labels.getpixel((size // 4, i * size // 8 + size // 16)))
        require(len(colors) == 5, 'Duplicate cartridge labels')


def assemble(args, size):
    u = size // 16
    ae2 = texture(args.ae2, 'ae2', 'drive/drive_front', size)
    labels = texture(args.render, 'appmek', 'drive/drive_cells', size)
    for i in range(5):
        slot = labels.crop((0, i * 2 * u, 6 * u, (i * 2 + 2) * u))
        for x in (1, 9):
            y = (1 + i * 3) * u
            ae2.alpha_composite(slot, (x * u, y))
            if x == 9:
                ae2.paste('#41db8b', ((x + 1) * u, y + u, (x + 2) * u, y + 2 * u))
    drive = texture(args.rs, 'refinedstorage', 'disk_drive/front', size)
    leds = texture(args.rs, 'refinedstorage', 'disk/leds', size)
    ns = 'refinedstorage_mekanism_integration'
    disk = texture(args.render, ns, 'disk/chemical_disk', size)
    with ZipFile(args.mods / PACKS[ns][0]) as archive:
        model = json.loads(archive.read(f'assets/{ns}/models/block/disk/chemical_disk.json'))
        face = Image.new('RGBA', (5 * u, 2 * u))
        for part in model['elements']:
            origin = (16 - part['to'][0], 16 - part['to'][1])
            coords = [value * u for value in part['faces']['north']['uv']]
            face.alpha_composite(disk.crop(coords), tuple(value * u for value in origin))
        require(face.getchannel('A').histogram()[0] == u * u, 'LED slot displaced')
        require(not face.crop((3 * u, u, 4 * u, 2 * u)).getbbox(), 'LED obstructed')
    for i in range(4):
        led = leds.crop((i * u, 0, (i + 1) * u, u))
        for x in (2, 9):
            y = 2 + i * 3
            drive.alpha_composite(face, (x * u, y * u))
            drive.alpha_composite(led, ((x + 3) * u, (y + 1) * u))
    panel = Image.new('RGBA', (4 * size, size), '#546757')
    for i, image in enumerate([ae2, drive, texture(args.render, 'mekanismcovers', 'empty_cover', size),
                               texture(args.render, 'mekanismcovers', 'cover', size)]):
        panel.alpha_composite(image, (i * size, 0))
    args.proof.mkdir(parents=True, exist_ok=True)
    panel.save(args.proof / f'mek-addons-{size}.png')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--ae2', type=Path, help='Applied Energistics 2 render directory')
    parser.add_argument('--rs', type=Path, help='Refined Storage render directory')
    parser.add_argument('--proof', type=Path)
    config = parser.parse_args()
    for resolution in (128, 64):
        check_shapes(config.render, config.mods, resolution)
        if config.proof:
            require(config.ae2 and config.rs, 'Supply --ae2 and --rs when creating drive previews')
            assemble(config, resolution)
