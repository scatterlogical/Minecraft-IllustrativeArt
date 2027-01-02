"""Trace all forty moisture variants and compare shared clod boundaries at both pack sizes."""
import json
import sys
from io import BytesIO
from zipfile import ZipFile
from PIL import Image, ImageStat, ImageChops

root = 'assets/farmingforblockheads/'
with ZipFile(sys.argv[1]) as jar:
    states = [key for key in jar.namelist() if key.startswith(root + 'blockstates/fertilized_farmland_')]
    assert len(states) == 5
    for path in sys.argv[2:]:
        with ZipFile(path) as pack:
            images = {}
            for state in states:
                variants = json.loads(jar.read(state))['variants']
                name = state.split('/')[-1][:-5]
                for level in range(8):
                    model = variants[f'moisture={level}']['model'].split(':')[1]
                    spec = json.loads(jar.read(root + 'models/' + model + '.json'))
                    assert spec['parent'] == 'minecraft:block/template_farmland'
                    top = spec['textures']['top'].split(':')[1]
                    assert top == 'block/' + name + ('_moist' if level == 7 else '')
                    key = root + 'textures/' + top + '.png'
                    images[top] = Image.open(BytesIO(pack.read(key))).convert('L')
                dry, wet = images['block/' + name], images['block/' + name + '_moist']
                assert ImageStat.Stat(dry).mean[0] > ImageStat.Stat(wet).mean[0] + 10
                assert ImageStat.Stat(ImageChops.subtract(wet, dry)).mean[0] < 1
            assert len({item.tobytes() for item in images.values()}) == 10
            for wet in (True, False):
                group = [im for key, im in images.items() if key.endswith('_moist') == wet]
                s = group[0].width
                for box in [(0, 0, s, 1), (0, s-1, s, s), (0, 0, 1, s), (s-1, 0, s, s)]:
                    assert len({item.crop(box).tobytes() for item in group}) == 1
