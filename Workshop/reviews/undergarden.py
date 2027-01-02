"""Check full host registration, deposit area and renderer-only UV crops at both scales."""
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

for path in Path("out/undergarden/dist").glob("*.zip"):
    with ZipFile(path) as archive:
        base = "assets/undergarden/textures/block/"

        def read(key):
            return Image.open(BytesIO(archive.read(base + key + ".png"))).convert("RGBA")

        ores = [Path(name).stem for name in archive.namelist() if name.startswith(base) and name.endswith("_ore.png")]
        assert len(ores) == 17
        for key in ores:
            host = read(key.split("_")[0])
            delta = ImageChops.difference(host, read(key)).convert("RGB")
            changed = sum(max(pixel) > 6 for pixel in getattr(delta, "get_flattened_data", delta.getdata)()) / host.width ** 2
            assert .04 < changed < .32, (key, changed)
        for key in ["gronglet", "rogdoric_gronglet", "utheric_gronglet", "depthrock_bed"]:
            sheet = read(key)
            unit = sheet.width // 64

            def region(x, y, width, height):
                box = tuple(v * unit for v in [x, y, x + width, y + height])
                return sheet.crop(box).getchannel("A").getextrema()

            if key.endswith("bed"):
                for offset in (0, 25):
                    assert region(9, offset, 32, 9)[0] == 255
                    assert region(0, offset + 9, 50, 16)[0] == 255
            else:
                assert region(12, 0, 16, 12)[0] == 255
                assert region(0, 12, 40, 4)[0] == 255
                for x, y in [(12, 16), (16, 16), (20, 16), (28, 0)]:
                    for row in range(3):
                        assert region(x, y + row * 4, 2, 4)[1] == 255
                for y in range(16, 26, 2):
                    for x in (24, 28):
                        assert region(x, y, 4, 2)[1] == 255
        print(path, "17 deposits and four renderer sheets checked")
