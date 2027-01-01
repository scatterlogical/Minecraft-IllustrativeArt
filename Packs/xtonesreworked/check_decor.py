"""Check XTones variant identity and model-facing geometry in both release archives."""

import argparse
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

ROOT = 'assets/xtonesreworked/'
TEXTURES = ROOT + 'textures/block/'


def check_models(jar):
    variants = json.loads(jar.read(ROOT + 'blockstates/flat_lamp.json'))['variants']
    facings = ('up', 'down', 'north', 'east', 'south', 'west')
    for facing in facings:
        placements = []
        for state in ('false', 'true'):
            part = variants[f'facing={facing},lit={state}']
            placements.append((part.get('x', 0), part.get('y', 0)))
            model = json.loads(jar.read(ROOT + 'models/' + part['model'].split(':')[1] + '.json'))
            element, = model['elements']
            if element['from'] != [0, 0, 0] or element['to'] != [16, 3, 16]:
                raise ValueError('Check lamp side UV mapping')
            suffix = 'lamp_up_on' if state == 'true' else 'lamp_up_off'
            if not model['textures']['top'].endswith('/' + suffix):
                raise ValueError('Check lamp state selector')
        if placements[0] != placements[1]:
            raise ValueError('Lamp state rotates the model')


def check_sprites(jar, pack, size):
    seen = {}
    lamp = {}
    for path in sorted(jar.namelist()):
        if not path.startswith(TEXTURES) or not path.endswith('.png'):
            continue
        sprite = Image.open(BytesIO(pack.read(path))).convert('RGBA')
        if sprite.size != (size, size):
            raise ValueError(f'Unexpected size for {path}')
        digest = sha256(sprite.tobytes()).digest()
        if digest in seen:
            raise ValueError(f'{path} and {seen[digest]} have identical artwork')
        seen[digest] = path
        alpha = sprite.getchannel('A')
        if '/lamp_flat/' in path:
            lamp[Path(path).stem] = sprite
        if '/glaxx/' in path:
            lo, hi = alpha.getextrema()
            if not 38 <= lo <= hi < 80:
                raise ValueError('Glaxx must remain lightly tinted ' + path)
        elif path.endswith('/lamp_side.png'):
            if alpha.getbbox() != (0, size * 13 // 16, size, size):
                raise ValueError('Side must be placed on the final three UV rows')
        elif alpha.getextrema() != (255, 255):
            raise ValueError('Solid face no longer opaque ' + path)
    delta = ImageChops.difference(lamp['lamp_up_on'], lamp['lamp_up_off']).convert('RGB').getbbox()
    if not delta or min(delta[:2]) < size // 8 or max(delta[2:]) > size * 7 // 8:
        raise ValueError('Lamp lens missing or frame moved')
    if len(seen) != 549:
        raise ValueError('Unexpected variant count')
    print(f'{size}x verified {len(seen)} distinct sprites, lamp states, side placement and glass opacity')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('jar', type=Path)
    parser.add_argument('release', type=Path)
    args = parser.parse_args()
    with ZipFile(args.jar) as original:
        check_models(original)
        for resolution in (64, 128):
            with ZipFile(args.release / f'{resolution}x/Illustrated-xtonesreworked-{resolution}x.zip') as archive:
                check_sprites(original, archive, resolution)
