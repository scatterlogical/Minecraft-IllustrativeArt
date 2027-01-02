"""Verify playback and distinct frames for full-width vertical block strips in production ZIPs."""
import json
import sys
from io import BytesIO
from zipfile import ZipFile

from PIL import Image, ImageChops, ImageStat


def inspect(source, output, key):
    meta = key + '.mcmeta'
    assert json.loads(output.read(meta)) == json.loads(source.read(meta)), meta
    stock = Image.open(BytesIO(source.read(key)))
    image = Image.open(BytesIO(output.read(key))).convert('RGBA')
    size = image.width
    count = image.height // size
    assert count > 1 and image.height == count * size and stock.height == count * stock.width
    frames = [image.crop((0, i * size, size, (i + 1) * size)) for i in range(count)]
    assert len({frame.tobytes() for frame in frames}) == count, key
    assert all(frame.getbbox() for frame in frames)
    sequence = json.loads(source.read(meta))['animation'].get('frames') or range(count)
    frames = [frames[item['index'] if isinstance(item, dict) else item] for item in sequence]
    changes = [sum(ImageStat.Stat(ImageChops.difference(frame, frames[i - 1])).mean)
               for i, frame in enumerate(frames)]
    print(key.split('/')[-1], size, count, 'wrap delta', round(changes[0], 2),
          'interior range', round(min(changes[1:]), 2), round(max(changes[1:]), 2))


if __name__ == '__main__':
    with ZipFile(sys.argv[1]) as original:
        for path in sys.argv[2:]:
            with ZipFile(path) as pack:
                keys = [name[:-7] for name in pack.namelist() if '/textures/' in name
                        and name.split('/textures/')[1].startswith(('block/', 'blocks/', 'part/'))
                        and name.endswith('.png.mcmeta') and 'animation' in json.loads(pack.read(name))]
                assert keys
                for sprite in keys:
                    inspect(original, pack, sprite)
