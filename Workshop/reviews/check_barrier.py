"""Verify FTB barrier phase, CTM subregions and paired detector signal."""
import json
from io import BytesIO
from sys import argv
from zipfile import ZipFile
from PIL import Image, ImageStat

root = 'assets/ftbquests/textures/block/'
with ZipFile(argv[1]) as jar:
    for path in argv[2:]:
        with ZipFile(path) as pack:
            def tile(name):
                return Image.open(BytesIO(pack.read(root + name + '.png'))).convert('RGBA')

            for name in ('barrier', 'barrier_open', 'barrier_open_ctm'):
                meta = root + name + '.png.mcmeta'
                assert json.loads(jar.read(meta)) == json.loads(pack.read(meta))
                source = Image.open(BytesIO(jar.read(root + name + '.png'))).convert('RGBA')
                output = tile(name)
                size = output.width
                assert output.height == size * 16
                assert size // source.width in (4, 8)
                for image in (source, output):
                    width = image.width
                    phases = [image.crop((0, t*width, width, (t+1)*width)) for t in range(16)]
                    assert len({frame.tobytes() for frame in phases}) == 8
                    assert all(phases[t].tobytes() == phases[t+8].tobytes() for t in range(8))
                for i, frame in enumerate(phases):
                    alpha = frame.getchannel('A')
                    assert 145 <= alpha.getextrema()[1] <= 180
                    if name == 'barrier':
                        from PIL import ImageChops
                        previous = phases[i-1].getchannel('A')
                        delta = ImageChops.difference(ImageChops.offset(alpha, size//16, 0), previous)
                        assert delta.getextrema()[1] <= 1
                    if name.endswith('ctm'):
                        side = size // 2
                        edge = tile('barrier_open').crop((0, i*side, side, (i+1)*side)).getchannel('A')
                        for x, y in [(0, 0), (side, 0), (0, side), (side, side)]:
                            cell = alpha.crop((x, y, x+side, y+side))
                            for u in range(side):
                                for v in range(side):
                                    end_x = min(u, side-1-u) < side//8
                                    end_y = min(v, side-1-v) < side//8
                                    expected = edge.getpixel((u, v)) if (x or y) and (
                                        not x or end_x) and (not y or end_y) else 0
                                    assert abs(expected-cell.getpixel((u, v))) <= 2, (i,x,y,u,v)
            assert ImageStat.Stat(tile('detector_on')).mean[0] > ImageStat.Stat(tile('detector')).mean[0]
