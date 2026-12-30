"""Check both exported packs at Create Thrusters' actual model and screen coordinates."""

import argparse
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image


ROOT = Path(__file__).resolve().parent
PREFIX = 'assets/createthrusters/textures/'
CONTROLLERS = (
    'gui/advanced_controller/analogue_controller',
    'gui/analogue_controller/analogue_controller',
    'gui/linked_typewriter/linked_typewriter',
)
NESTED = 'META-INF/jarjar/createthrusters-2.0-pre-release-4.jar'


def check(pack, size, reference):
    def load(key, bounds, native=256):
        filename = PREFIX + key + '.png'
        image = Image.open(BytesIO(pack.read(filename))).convert('RGBA')
        factor = size // (64 if native == 256 else 16)

        def scale(region):
            return tuple(x * factor for x in region)

        assert image.size == scale((native, native)), (key, image.size)
        assert image.getbbox() == scale(bounds), (key, image.getbbox())
        if reference:
            original = Image.open(BytesIO(reference.read(filename))).convert('RGBA')
            assert original.size == (native, native) and original.getbbox() == bounds, key

        def read(region, empty=False):
            part = image.crop(scale(region))
            assert bool(part.getbbox()) != empty, (key, region)
            return part

        return read

    for key in CONTROLLERS:
        sheet = load(key, (0, 0, 246, 225))
        sheet((238, 104, 246, 119))
        sheet((0, 145, 214, 225))
        sheet((154, 127, 256, 145), empty=True)
        assert sheet((0, 127, 18, 145)).tobytes() != sheet((18, 127, 36, 145)).tobytes(), key
        for x in (60, 73):
            # All slices of a key must connect seamlessly when repeating the middle two pixels.
            sheet((x, 127, x+6, 141))
            sheet((x+8, 127, x+14, 141))
            middle = sheet((x+6, 127, x+8, 141))
            assert middle.getchannel('A').getextrema() == (255, 255), key
            assert sheet((x+6, 127, x+7, 141)).tobytes() == sheet((x+7, 127, x+8, 141)).tobytes(), key
        assert sheet((66, 127, 68, 141)).tobytes() != sheet((79, 127, 81, 141)).tobytes(), key
        for x in (95, 113, 136):
            sheet((x, 127, x+18, 145))
        keys = load(key + '_keys', (0, 0, 238, 255))
        keys((0, 195, 256, 225), empty=True)
        keys((0, 225, 214, 255))
        for x in (8, 184, 213):
            for region, y in ((sheet, 103), (keys, 171)):
                slot = region((x, y, x+18, y+18))
                assert len(set(slot.tobytes())) > 5, (key, x, y)

    gauge = load('gui/altitude_sensor', (0, 0, 90, 206))
    gauge((42, 0, 48, 206), empty=True)
    gauge((48, 0, 58, 200))
    gauge((64, 0, 90, 16))
    dock = load('gui/ship_dock_assemble', (0, 0, 200, 236))
    dock((167, 154, 185, 172))
    dock((192, 155, 200, 171))
    for y in (210, 221, 231):
        for x in (3, 23, 36, 45, 65):
            dock((x, y, x+7, y+5))
    cap = load('models/armor/pilot_cap', (0, 0, 16, 16), 16)
    cap((0, 11, 16, 13), empty=True)
    for face in ((0, 0, 9, 2), (0, 2, 9, 11), (9, 2, 13, 11), (2, 14, 16, 16)):
        assert cap(face).getchannel('A').getextrema() == (255, 255), face
    cap((9, 13, 14, 14))
    strip = load('block/texture', (0, 0, 4, 8), 16)
    assert strip((0, 0, 4, 8)).getchannel('A').getextrema() == (255, 255)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dist', type=Path, default=ROOT / 'dist')
    parser.add_argument('--jar', type=Path, help='Optional pinned mod or Gadgets and Gizmos bundle for UV verification')
    args = parser.parse_args()
    reference = None
    if args.jar:
        with ZipFile(args.jar) as source:
            reference = ZipFile(BytesIO(source.read(NESTED))) if NESTED in source.namelist() else ZipFile(args.jar)
    for size in (64, 128):
        with ZipFile(args.dist / f'Illustrated-Create-Thrusters-{size}x.zip') as pack:
            check(pack, size, reference)
            print(f'{size}x passed all ten atlas and UV checks')
    if reference:
        reference.close()


if __name__ == '__main__':
    main()
