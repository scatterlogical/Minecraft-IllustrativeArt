"""Build standalone NeoForge 1.21.1 resource packs using only locally rendered artwork."""
import json
import struct
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path.cwd()
manifest = json.loads((ROOT / 'pack.json').read_text())
namespace = manifest['namespace']
assembly = json.loads((ROOT / 'assembly.json').read_text())
models = {}
drawings = (ROOT / 'drawings.txt').read_text().splitlines()
dimensions = json.loads((ROOT / 'dimensions.json').read_text())
textures = [x for x in drawings if x.startswith('assets/')]
sprites = [key for key in textures if '/textures/item/' in key or '/textures/block/' in key]
names = {key.replace('assets/', '').replace('/textures/', ':') for key in sprites}
animations = {key: dimensions[key]['mcmeta'] for key in textures if 'mcmeta' in dimensions[key]}


def item(name, *layers, ns=namespace):
    texture_ids = {f'layer{i}': f'{ns}:item/{texture}' for i, texture in enumerate(layers)}
    assert set(texture_ids.values()) <= names, (name, texture_ids)
    models[f'assets/{ns}/models/item/{name}.json'] = {'parent': 'minecraft:item/generated', 'textures': texture_ids}


from runpy import run_path

run_path(str(ROOT / 'models.py'), init_globals={'assembly': assembly, 'item': item})
assert all(key.startswith(f'assets/{namespace}/') for key in textures)
assert len(models) == manifest['models'] and len(textures) == manifest['count']
assert len(animations) == manifest['animations'] and len(dimensions) == len(drawings)
# Only block and item IDs belong in the blocks atlas. Other textures load through the game's own renderers.
sources = [{'type': 'minecraft:single', 'resource': name, 'sprite': name} for name in sorted(names)]
# Metalworks also ships each of the Uru animation's source frames as a separate, unused texture.
pattern = {'namespace': '^sgearmetalworks$', 'path': '^block/frames/(?:[1-9]|[1-9][0-9]|1[0-3][0-9])$'}
if namespace == 'sgearmetalworks':
    sources.insert(0, {'type': 'minecraft:filter', 'pattern': pattern})
atlas = {'sources': sources}
for size in (64, 128):
    target = ROOT / f'Illustrated-{namespace}-{size}x.zip'
    with ZipFile(target, 'w', ZIP_DEFLATED, compresslevel=9) as output:
        def store(path, data):
            info = ZipInfo(path, (2026, 12, 30, 0, 0, 0))
            output.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=9)

        label = f"{manifest['name']} | {size}x | Illustrated edition"
        store('pack.mcmeta', json.dumps({'pack': {'pack_format': 34, 'description': label}}))
        store('pack.png', (ROOT / 'png' / str(size) / (manifest['icon'] + '.png')).read_bytes())
        store('assets/minecraft/atlases/blocks.json', json.dumps(atlas, indent=2))
        for name, data in models.items():
            store(name, json.dumps(data, indent=2))
        for key in textures:
            store(key + '.png', (ROOT / 'png' / str(size) / (key + '.png')).read_bytes())
            if key in animations:
                store(key + '.png.mcmeta', json.dumps(animations[key], indent=2))
    with ZipFile(target) as check:
        expected = len(models) + len(textures) + len(animations) + 3
        assert len(set(check.namelist())) == len(check.namelist()) == expected
        assert check.testzip() is None
        for name in check.namelist():
            if name.endswith(('.json', '.mcmeta')):
                json.loads(check.read(name))
            elif name.endswith('.png'):
                w, h = struct.unpack('>II', check.read(name)[16:24])
                if name == 'pack.png':
                    assert w == h == size
                    continue
                meta = dimensions[name[:-4]]
                assert (w, h) == (meta['width'] * size // 128, meta['height'] * size // 128), name
                if name[:-4] in animations:
                    animation = meta['mcmeta']['animation']
                    assert animation['frametime'] > 0 and h % w == 0
                    assert all(0 <= index < h // w for index in animation.get('frames', []))
    print(target.name, len(models), 'models,', len(textures), 'textures,', len(animations), 'animations')
