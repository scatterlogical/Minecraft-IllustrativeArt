"""Exercise MahoujinData's fixed scan and exact colour replacement on production ZIPs."""
import sys
from io import BytesIO
from zipfile import ZipFile
from PIL import Image

keys = [(0, 0, 255), (0, 255, 0), (255, 255, 0)]
for archive in sys.argv[1:]:
    with ZipFile(archive) as pack:
        for suffix in ('', '_fae'):
            path = 'assets/mahoutsukai/textures/block/mahoujin_changeable' + suffix + '.png'
            image = Image.open(BytesIO(pack.read(path))).convert('RGBA')
            assert image.size == (256, 256)
            for index, key in enumerate(keys):
                points = [(x, y) for x in range(256) for y in range(256) if image.getpixel((x, y)) == (*key, 255)]
                assert abs(len(points) - [1020, 192, 52][index]) <= 5
                cx, cy = [(128, 98), (151, 149), (104, 152)][index]
                for x, y in points:
                    assert abs(x - cx) <= 18 and abs(y - cy) <= 18
                    assert image.getpixel((x, y))[3] == 255
                    image.putpixel((x, y), (0, 0, 0, 0))
            assert all(rgb[3] <= 1 or rgb[:3] not in keys for _, rgb in image.getcolors(65536))
            print(archive, suffix, 'three catalyst keys cleared')
