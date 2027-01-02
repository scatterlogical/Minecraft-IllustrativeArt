"""Extract placement and playback only. No colour data enters a drawing."""
import json
import sys
from pathlib import Path
from zipfile import ZipFile
from io import BytesIO
from PIL import Image

def footprint(alpha):
    if alpha.getextrema()[0] == 255:
        return None
    edges = {}
    for y in range(alpha.height):
        x = 0
        while x < alpha.width:
            if not alpha.getpixel((x, y)):
                x += 1
                continue
            left = x
            while x < alpha.width and alpha.getpixel((x, y)):
                x += 1
            column = edges.setdefault((left, x-left), [])
            if column and column[-1][1] == y:
                column[-1][1] += 1
            else:
                column.append([y, y+1])
    return [[x, a, w, b-a] for (x, w), runs in edges.items() for a, b in runs]

def extract(jar, ns, keys):
    out = {}
    for key in keys:
        path = f'assets/{ns}/textures/block/{key}.png'
        alpha = Image.open(BytesIO(jar.read(path))).convert('RGBA').getchannel('A')
        meta = json.loads(jar.read(path+'.mcmeta')) if path+'.mcmeta' in jar.namelist() else {}
        animation = meta.get('animation')
        w, h = alpha.size
        if animation is not None:
            side = min(w, h)
            w = animation.get('width', w if 'height' in animation else side)
            h = animation.get('height', h if 'width' in animation else side)
        assert alpha.width % w == alpha.height % h == 0
        frames = [footprint(alpha.crop((x, y, x+w, y+h)))
                  for y in range(0, alpha.height, h) for x in range(0, alpha.width, w)]
        out[key] = [w, h, alpha.width//w, animation, frames]
    return out

if __name__ == '__main__':
    ns, source, names = sys.argv[1:]
    with ZipFile(source) as archive:
        data = extract(archive, ns, Path(names).read_text().splitlines())
    print(json.dumps(data, indent=2).replace('                ', '    '))
