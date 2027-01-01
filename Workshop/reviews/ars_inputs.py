"""Collect only the selected face coordinates, playback and cutout bounds for Ars Nouveau."""
from argparse import ArgumentParser
from io import BytesIO
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'blocks'))
from reference import collect

PACK = Path(__file__).resolve().parents[2] / 'Packs/ars_nouveau'
PREFIX = 'assets/ars_nouveau/'
JARS = ['ars_nouveau-1.21.1-5.13.3.jar', 'ars_elemental-1.21.1-0.7.10.4.jar',
        'starbunclemania-1.21.1-1.5.9.jar', 'ars_technica-1.21.1-2.7.6.jar']
GEOMETRY = """
advanced_prism alteration_apparatus alteration_table arcane_core basic_spell_turret book_wyrm_lectern
decor_blossom enchanting_apparatus fluid_jar fluid_sourcelink imbuement_chamber mob_jar potion_stirrer
redstone_relay repository scribes_table scryers_eye source_collector source_condenser source_deposit
source_relay source_splitter source_warp spell_turret spell_turret_timer storage_catalog whirlisprig_blossom
""".split()
CUBOIDS = """
agronomic_sourcelink alakarkinos_hat alchemical_sourcelink arcane_pedestal arcane_platform
archwood_sconce blue_sbed brazier_relay drygmy_stone item_detector magelight_torch mycelial_sourcelink
planarium_dimension potion_diffuser potion_jar/potion_jar_0 potion_melder ritual_brazier
sconce source_jar/source_jar0 sourcestone_sconce starbuncle_plush vitalic_sourcelink volcanic_sourcelink
wixie_cauldron_empty
""".split()


def archives(folder):
    for name in JARS:
        with ZipFile(folder / name) as jar:
            yield jar
            if name.startswith('starbunclemania'):
                with ZipFile(BytesIO(jar.read('META-INF/jarjar/sauce-1.21.1-0.0.40.82.jar'))) as nested:
                    yield nested


def box_uv(cube):
    x, y = cube['uv']
    w, h, d = cube['size']
    return dict(north=[x+d, y+d, w, h], east=[x, y+d, d, h], west=[x+d+w, y+d, d, h],
                south=[x+2*d+w, y+d, w, h], up=[x+d, y, w, d], down=[x+d+w, y, w, d])


def regions(faces, width, height):
    output = {}
    for side, (x, y, w, h) in faces.items():
        if not w or not h:
            continue
        output[side] = [min(x, x+w)*128/width, min(y, y+h)*128/height, abs(w)*128/width, abs(h)*128/height]
    return output


def extract(folder, models):
    slots = {}
    with TemporaryDirectory() as temp:
        file = Path(temp) / 'animation.zip'
        masks = set()
        with ZipFile(file, 'w') as out:
            for jar in archives(folder):
                for name in jar.namelist():
                    if not name.startswith(PREFIX):
                        continue
                    if models and name.startswith((PREFIX+'models/block/', PREFIX+'geo/', PREFIX+'blockstates/',
                                                  PREFIX+'textures/block/')):
                        jar.extract(name, models)
                    if name.startswith(PREFIX+'textures/block/') and name.endswith(('.png', '.png.mcmeta')):
                        if name == PREFIX + 'textures/block/empty.png':
                            continue
                        out.writestr(name, jar.read(name))
                        if name.endswith('.png'):
                            key = name[len(PREFIX+'textures/block/'):-4]
                            png = jar.read(name)
                            w = int.from_bytes(png[16:20], 'big')
                            if ((w > 16 and key not in ('mana64', 'grate_gold') and not key.startswith('grate_'))
                                    or key.startswith(('archfruit/', 'scry_crystal')) or key == 'potion_stirrer'):
                                masks.add(key)
                for key in GEOMETRY:
                    source = PREFIX + 'geo/' + key + '.geo.json'
                    if source not in jar.NameToInfo:
                        continue
                    geo = json.loads(jar.read(source))['minecraft:geometry'][0]
                    info = geo['description']
                    layout = []
                    for bone in geo['bones']:
                        for c in bone.get('cubes', []):
                            if isinstance(c['uv'], list):
                                faces = box_uv(c)
                            else:
                                faces = {side: f['uv'] + f['uv_size'] for side, f in c['uv'].items()}
                            area = regions(faces, info['texture_width'], info['texture_height'])
                            layout.append([bone['name'], area])
                    slots[key] = layout
                for key in CUBOIDS:
                    source = PREFIX + 'models/block/' + key + '.json'
                    if source not in jar.NameToInfo:
                        continue
                    model = json.loads(jar.read(source))
                    entries = model['elements']
                    layout = []
                    for i, e in enumerate(entries):
                        faces = {}
                        for side, f in e['faces'].items():
                            texture = model['textures'][f['texture'][1:]]
                            if texture == 'ars_nouveau:block/potion_still':
                                continue
                            x, y, u, v = f['uv']
                            faces[side] = [x, y, u-x, v-y]
                        layout.append([str(i), regions(faces, 16, 16)])
                    slots[key] = layout
        data = collect('ars_nouveau', [file], masks)
    assert set(slots) == set(GEOMETRY + CUBOIDS), set(GEOMETRY + CUBOIDS) - slots.keys()
    assert len(data['keys']) == 223
    return data, slots


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--models', type=Path)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    for name, data in zip(['model-inputs.json', 'face-slots.json'], extract(args.mods, args.models)):
        source = PACK / name
        if args.write:
            source.write_text(json.dumps(data, separators=(',', ':')) + '\n', encoding='ascii')
        assert json.loads(source.read_text()) == data
        print(name, 'matches jars')
