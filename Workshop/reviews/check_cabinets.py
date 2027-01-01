"""Check Storage Delight models and rendered fronts at both resolutions."""
import argparse
import json
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

from check_pilot import load, require


def check(size, folder, archive, output):
    assets = 'assets/storagedelight/'
    prefix = 'storagedelight:block/'
    root = folder / 'png' / str(size) / assets / 'textures/block'
    states = [key for key in archive.namelist() if key.startswith(assets + 'blockstates/') and key.endswith('.json')]
    require(len(states) == 155, 'Unexpected state set')

    def read(key):
        return json.loads(archive.read(key).decode('utf-8-sig'))

    def face(key):
        require(key.startswith(prefix), 'Unknown texture provider ' + key)
        name = key[len(prefix):] + '.png'
        original = load(BytesIO(archive.read(assets + 'textures/block/' + name)))
        result = load(root / name)
        require(result.size == (size, size * original.height // original.width), 'Aspect ratio changed on ' + name)
        return result

    def model(state):
        return assets + 'models/' + state['model'].split(':')[1] + '.json'

    def strip(image):
        return image.crop((0, 0, size, size // 8)).tobytes()

    counters = 0
    for key in states:
        variants = read(key)['variants']
        closed = read(model(variants['facing=north,open=false']))
        open_name = model(variants['facing=north,open=true'])
        if key.endswith('oak_pantry_cabinet.json'):
            require(open_name not in archive.namelist(), 'Pantry model updated. Recheck the open state.')
            continue
        opened = read(open_name)
        before, after = closed['textures'], opened['textures']
        for direction in ['east', 'south', 'west', 'up', 'down']:
            require(before[direction] == after[direction], key + ' changed ' + direction + ' slot')
        front = face(before['north'])
        changed = face(after['north'])
        require(front.tobytes() != changed.tobytes(), 'No state change on ' + key)
        if '_countertop' in key:
            require(strip(front) == strip(changed) == strip(face(before['east'])), key + ' slab edge mismatch')
            counters += 1

    require(counters == 66, 'Countertop set incomplete')
    panorama = Image.new('RGBA', (8 * size, size * 2))
    for i, part in enumerate(['front', 'side']):
        panorama.paste(face(prefix + 'oak_pantry_cabinet_' + part), (i * size, 0))
    for i, (wood, material) in enumerate([('acacia', 'polished_andesite'), ('bamboo', 'polished_blackstone'),
                                          ('cherry', 'polished_diorite'), ('warped', 'polished_tuff')]):
        for j, part in enumerate(['front', 'front_open', 'side']):
            image = face(f'{prefix}{wood}_cabinet_with_{material}_countertop_{part}')
            panorama.paste(image, ((2 + 3 * (i % 2) + j) * size, (i // 2) * size))
    if output:
        output.mkdir(parents=True, exist_ok=True)
        panorama.save(output / f'cabinets-{size}.png')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    with ZipFile(args.mods / 'storagedelight-26.09.17-1.21-neoforge.jar') as jar:
        for resolution in [128, 64]:
            check(resolution, args.render, jar, args.proof)
            print('154 paired fronts, 66 countertops and pantry dimensions passed at', resolution)
