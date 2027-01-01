"""Run with the pinned Just Dire Things JAR and both built ZIPs."""
from io import BytesIO
from json import loads
from sys import argv
from zipfile import ZipFile, Path

from PIL import Image, ImageChops

from check_uv import inspect

BASE = "assets/justdirethings/"
ROOT = BASE + "textures/block/"


def image(z, name):
    return Image.open(BytesIO(z.read(ROOT + name + ".png"))).convert("RGBA")


def cycle(im):
    frames = []
    for y in range(0, im.height, im.width):
        frames.append(im.crop((0, y, im.width, y + im.width)).tobytes())
    return [frames.index(data) for data in frames]


def check(source, output):
    files = {p for p in source.namelist() if p.startswith(ROOT) and p.endswith((".png", ".png.mcmeta"))}
    assert files == {p for p in output.namelist() if p.startswith(ROOT) and not p.endswith("/")}
    assert not inspect("justdirethings", source, [Path(output)])
    count = 0
    side = image(output, "charcoal").width
    for path in files:
        if path.endswith(".mcmeta"):
            assert loads(source.read(path)) == loads(output.read(path)), path
            name = path[len(ROOT):-11]
            original, result = image(source, name), image(output, name)
            assert cycle(original) == cycle(result), name
            count += result.height // result.width
        else:
            name = path[len(ROOT):-4]
            original, result = image(source, name), image(output, name)
            assert result.width == side * (2 if name == "fluid_flowing" else 1), name
            assert original.width * result.height == original.height * result.width
            if name.startswith("fluid_"):
                assert result.getchannel("A").getextrema() == (180, 180)
                r, g, b, _ = result.split()
                assert not ImageChops.difference(r, g).getbbox()
                assert not ImageChops.difference(b, g).getbbox()
    for name in ("goopatterns/goorender_blank", "eclipsegateblock"):
        assert not image(output, name).getchannel("A").getbbox()
    regions = []
    for i in range(9):
        draw = image(output, "goopatterns/goorender_side" + str(i))
        regions.append(draw.getchannel("A").point(lambda x: 255 if x >= 128 else 0))
    for a, b in zip(regions, regions[1:]):
        assert not ImageChops.subtract(a, b).getbbox()
        assert ImageChops.subtract(b, a).getbbox()
    assert regions[-1].getextrema() == (255, 255)
    for i in range(1, 5):
        name = "goosoil_tier" + str(i)
        states = loads(source.read(BASE + 'blockstates/' + name + '.json'))['variants']
        for m in range(8):
            expected = 'justdirethings:block/' + name + ('_moist' if m == 7 else '')
            assert states['moisture=' + str(m)]['model'] == expected
        dry = image(output, 'goofarmland_tier' + str(i)).convert('L')
        wet = image(output, 'goofarmland_tier' + str(i) + '_moist').convert('L')
        assert ImageChops.subtract(wet, dry).getextrema() == (0, 0)
    print(side, count, "frames. Checked fluids, spread mask, moisture and technical blanks.")


with ZipFile(argv[1]) as original:
    for path in argv[2:]:
        with ZipFile(path) as pack:
            check(original, pack)
