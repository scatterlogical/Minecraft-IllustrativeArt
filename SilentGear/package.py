"""Build standalone NeoForge 1.21.1 resource packs using only locally rendered artwork."""
import json
import struct
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parent
assembly = json.loads((ROOT / 'assembly.json').read_text())
models = {}
drawings = (ROOT / 'drawings.txt').read_text().splitlines()
dimensions = json.loads((ROOT / 'dimensions.json').read_text())
textures = [x for x in drawings if x.startswith('assets/')]
sprites = [key for key in textures if '/textures/item/' in key or '/textures/block/' in key]
names = {key.replace('assets/', '').replace('/textures/', ':') for key in sprites}
animations = {key: dimensions[key]['mcmeta'] for key in textures if 'mcmeta' in dimensions[key]}


def item(name, *layers, ns='silentgear'):
    texture_ids = {f'layer{i}': f'{ns}:item/{texture}' for i, texture in enumerate(layers)}
    assert set(texture_ids.values()) <= names, (name, texture_ids)
    models[f'assets/{ns}/models/item/{name}.json'] = {'parent': 'minecraft:item/generated', 'textures': texture_ids}


# Reconnect the item models substituted by the Scatternauts max remap pack.
for gear in ('bracelet', 'coating', 'elytra', 'knife', 'lining', 'necklace', 'ring', 'saw', 'shears', 'spear',
             'trident'):
    for pattern in ('blueprint', 'template'):
        item(gear + '_' + pattern, pattern, 'blueprint_' + gear)

for gear in ('boots', 'bracelet', 'chestplate', 'elytra', 'fishing_rod', 'helmet', 'leggings', 'necklace',
             'prospector_hammer', 'ring', 'saw', 'shears', 'slingshot', 'trident'):
    part = assembly[gear] if gear != 'leggings' else 'legging_plates'
    item(part, gear + '/main_generic_hc', gear + '/_highlight', 'part_marker')

for gear in ('boots', 'bracelet', 'chestplate', 'hammer', 'helmet', 'knife', 'leggings', 'necklace',
             'prospector_hammer',
             'ring', 'saw', 'shears', 'spear', 'sword', 'trident'):
    item(gear + '_cast', 'silentgear/' + assembly[gear] + '_cast', ns='sgearmetalworks')

item('setting', 'part/setting', 'part_marker')
item('coating', 'part/coating_material', 'part/coating_jar', 'part_marker')
item('tip', 'part/tip', 'part/tip_shine', 'part_marker')
item('blueprint_book', 'blueprint_book_cover', 'blueprint_book_pages', 'blueprint_book_deco')
for name in ('azure_repair_kit', 'crimson_repair_kit', 'crude_repair_kit', 'sturdy_repair_kit',
             'very_crude_repair_kit', 'crushed_shulker_shell', 'golden_nether_banana'):
    item(name, name)
for name in ('custom_gem', 'custom_ingot', 'crude_alloy', 'alloy_ingot', 'hybrid_gem', 'sheet_metal', 'super_alloy'):
    base = {'custom_gem': 'hybrid_gem', 'custom_ingot': 'alloy_ingot'}.get(name, name)
    item(name, base, base + '_highlight')

assert len(models) == 69 and len(names) == 921 and len(textures) == 981
assert len(animations) == 11 and len(dimensions) == len(drawings)
# Only block and item IDs belong in the blocks atlas. Other textures load through the game's own renderers.
sources = [{'type': 'minecraft:single', 'resource': name, 'sprite': name} for name in sorted(names)]
# Metalworks also ships each of the Uru animation's source frames as a separate, unused texture.
pattern = {'namespace': '^sgearmetalworks$', 'path': '^block/frames/(?:[1-9]|[1-9][0-9]|1[0-3][0-9])$'}
atlas = {'sources': [{'type': 'minecraft:filter', 'pattern': pattern}, *sources]}
for size in (64, 128):
    target = ROOT / f'Silent-Gear-Plus-{size}x.zip'
    with ZipFile(target, 'w', ZIP_DEFLATED, compresslevel=9) as output:
        label = f'Silent Gear Plus | {size}x | Silent Gear and Metalworks | Illustrated edition'
        output.writestr('pack.mcmeta', json.dumps({'pack': {'pack_format': 34, 'description': label}}))
        output.write(ROOT / 'png' / str(size) / 'studies/equipment/saw.png', 'pack.png')
        output.writestr('assets/minecraft/atlases/blocks.json', json.dumps(atlas, indent=2))
        for name, data in models.items():
            output.writestr(name, json.dumps(data, indent=2))
        for key in textures:
            output.write(ROOT / 'png' / str(size) / (key + '.png'), key + '.png')
            if key in animations:
                output.writestr(key + '.png.mcmeta', json.dumps(animations[key], indent=2))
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
