"""Composite LDLib test cube and compare open edges of the four declared connection tiles."""
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile
import json
from PIL import Image

for size in (128, 64):
    archive = Path('out/ldlib2/dist') / f'Illustrated-ldlib2-{size}x.zip'
    root = 'assets/ldlib2/textures/block/machine_coil_cupronickel'
    preview = Image.new('RGB', (size*4, size*2))
    with ZipFile(archive) as pack:
        def load(suffix):
            return Image.open(BytesIO(pack.read(root + suffix + '.png'))).convert('RGBA')

        for channel in ('', '_bloom'):
            meta = json.loads(pack.read(root + channel + '.png.mcmeta'))['ldlib2']
            assert meta.get('emissive', False) == bool(channel)
            assert meta['connection'] == 'ldlib2:block/machine_coil_cupronickel' + channel + '_ctm'
            atlas = load(channel + '_ctm')
            assert atlas.size == (2*size, 2*size)
            interior = atlas.crop((0, 0, size, size))
            assert interior.tobytes() == atlas.crop((size, size, 2*size, 2*size)).tobytes()
            for i in range(4):
                x, y = i % 2 * size, i // 2 * size
                cell = atlas.crop((x, y, x+size, y+size))
                if i != 2:
                    assert cell.crop((0, 0, size, 1)).tobytes() == cell.crop((0, size-1, size, size)).tobytes()
                if channel:
                    border = size // 16
                    dx, dy = border * (i == 1), border * (i == 2)
                    assert cell.getbbox() == (dx, dy, size-dx, size-dy)
        hot = Image.alpha_composite(load('_ctm'), load('_bloom_ctm'))
        preview.paste(load('_ctm'))
        preview.paste(hot, (size*2, 0))
        preview.save(f'coil-preview-{size}.png')
