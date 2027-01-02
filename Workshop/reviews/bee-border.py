"""Render the front plane of ModularConnectModelLoader definitions with ConnectBorderlineBakedModel joins."""
import json
import sys
from pathlib import Path
from PIL import Image, ImageOps

root, output = map(Path, sys.argv[1:])
models = [json.loads(p.read_text()) for p in sorted((root / 'stock/modularbees/models/block').glob('*.json'))]
models = [model for model in models if model.get('loader') == 'modularbees:connect_model']
assert len(models) == 19


def slot(a, b, diagonal):
    if a and b:
        return None if diagonal else 1
    return 3 if a else 2 if b else 0


for size in ('stock', '128', '64'):
    def texture(name):
        namespace, path = name.split(':')
        return Image.open(root / size / namespace / 'textures' / (path + '.png')).convert('RGBA')

    for model in models:
        for key, value in model.items():
            if key != 'loader':
                texture(value)
    width = texture(models[0]['border']).width
    half = width // 2
    proof = Image.new('RGBA', (8 * width, 3 * width), '#263037')
    for bank, kind in enumerate(('beehive', 'centrifuge')):
        group = [m for m in models if kind in m['border']]
        border = texture(group[0]['border'])
        corners = []
        for index in range(4):
            x, y = index % 2 * half, index // 2 * half
            crop = border.crop((x, y, x + half, y + half))
            assert crop.getpixel((0, 0))[3] and not crop.getpixel((half - 1, half - 1))[3]
            assert bool(crop.getpixel((0, half - 1))[3]) == (index in (0, 2))
            assert bool(crop.getpixel((half - 1, 0))[3]) == (index in (0, 3))
            corners.append(crop)
        slots = [(i % 4, i // 4) for i in range(12) if i != 5][:len(group)]
        for (x, y), model in zip(slots, group):
            face = texture(model.get('north') or model['sides'])
            for u, v in ((0, 0), (0, 1), (1, 0), (1, 1)):
                a, b = x + 2*u - 1, y + 2*v - 1
                index = slot((a, y) in slots, (x, b) in slots, (a, b) in slots)
                if index is None:
                    continue
                patch = corners[index]
                if u:
                    patch = ImageOps.mirror(patch)
                if v:
                    patch = ImageOps.flip(patch)
                face.alpha_composite(patch, (u*half, v*half))
            proof.paste(face, ((bank*4+x)*width, y*width))
    proof.save(str(output) + size + '.png')
