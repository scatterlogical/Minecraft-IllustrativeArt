"""Check chip timing, contacts, signal layers and both sides of the placed note."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops
from check_railways import ROOT, require

NAMESPACE = 'little_big_redstone'
JAR = 'little-big-redstone-1.9.13-1.21.1.jar'
ASSETS = 'assets/' + NAMESPACE + '/'
TEXTURES = ASSETS + 'textures/block/'


def sprite(archive, key):
    return Image.open(BytesIO(archive.read(TEXTURES + key + '.png'))).convert('RGBA')


def frame_slices(art):
    size = art.width
    return [art.crop((0, y, size, y + size)) for y in range(0, art.height, size)]


def holds(art):
    frames = [sha256(f.tobytes()).digest() for f in frame_slices(art)]
    return [frames.index(f) for f in frames]


def notes(stock, load, colors, size, output):
    def model(name):
        return json.loads(stock.read(ASSETS + 'models/block/' + name + '.json'))
    paper = model('sticky_note_base')['elements'][0]['faces']
    ink = model('sticky_note_text')['elements'][0]['faces']
    require(ink == paper and paper['north']['uv'] == [7, 7, 0, 0] and paper['north']['rotation'] == 180 and
            paper['south']['uv'] == [0, 7, 7, 14], 'Recheck note orientation')
    edge = size * 7 // 16
    text = load('sticky_note/text')
    require(text.getbbox()[3] < edge, 'Text on back')
    require(all(v[:3] == (255, 255, 255) for _, v in text.getcolors(4096) if v[3] == 255), 'Tint input')
    proof = Image.new('RGBA', (12 * edge, 4 * edge), '#303541')
    for index, color in enumerate(colors):
        name = color + '_sticky_note'
        doc = model(name)
        require(doc['loader'] == NAMESPACE + ':sticky_note_entity', 'Note loader')
        for layer, token in [('base_layer', color), ('text_layer', 'text')]:
            record, = doc[layer]
            require(record['textures']['texture'] == NAMESPACE + ':block/sticky_note/' + token, name)
            require(record['parent'] == NAMESPACE + ':block/sticky_note_' + layer.split('_')[0], name)
        note = load('sticky_note/' + color)
        require(note.getbbox() == (0, 0, edge, 2 * edge), name + ' escaped model UV')
        require(not ImageChops.subtract(text.getchannel('A'), note.getchannel('A')).getbbox(), 'Floating text')
        face = note.crop((0, 0, edge, edge))
        dye = '#efefef' if color in {'black', 'brown', 'blue', 'purple', 'gray'} else '#22191b'
        writing = Image.new('RGBA', face.size, dye)
        writing.putalpha(text.crop((0, 0, edge, edge)).getchannel('A'))
        cells = (face, Image.alpha_composite(face, writing), note.crop((0, edge, edge, edge * 2)))
        for j, part in enumerate(cells):
            proof.alpha_composite(part, ((3 * (index % 4) + j) * edge, (index // 4) * edge))
    proof.save(output / f'notes-{size}.png')


def verify(stock, pack, size, evidence):
    def load(key):
        return sprite(pack, key)
    keys = sorted(k for k in stock.namelist() if k.startswith(TEXTURES) and k.endswith('.png'))
    require(len(keys) == 73 and set(keys) == {k for k in pack.namelist() if k.startswith(TEXTURES)
            and k.endswith('.png')}, 'Block inventory')
    digest = sha256()
    colors = []
    timelines = 0
    for path in keys:
        key = path[len(TEXTURES):-4]
        art = load(key)
        original = sprite(stock, key)
        digest.update(('block/' + key + '.png').encode() + b'\0' + sha256(pack.read(path)).digest())
        require(art.size == tuple(i * size // 16 for i in original.size), key + ' dimensions')
        if path + '.mcmeta' in stock.NameToInfo:
            timelines += 1
            require(json.loads(pack.read(path + '.mcmeta')) == json.loads(stock.read(path + '.mcmeta')), key)
            require(art.getchannel('A').getextrema() == (255, 255), key + ' coverage')
            require(holds(original) == holds(art), key + ' lost hold or duplicate pulse')
            if '/side/' in key:
                colors.append(key.split('/')[-1])
        if 'overlay_' in key:
            sample = art.getpixel((size // 2, 3 * size // 16))
            ref = original.getpixel((8, 3))
            require(max(abs(v - w) for v, w in zip(sample, ref)) <= 1, key + ' direction or opacity')
            require(not art.crop((size // 4, size // 4, 3 * size // 4, 3 * size // 4)).getbbox(), key + ' opening')
    require(timelines == 48 and len(colors) == 16, 'Animated surfaces')
    lamps = [load('microchip/signal_' + state + '_overlay') for state in ['off', 'on']]
    require(lamps[0].getchannel('A').tobytes() == lamps[1].getchannel('A').tobytes(), 'Signal changed shape')
    point = (size // 2, size // 2)
    require(lamps[1].getpixel(point)[0] - lamps[0].getpixel(point)[0] > 100, 'Signal no longer clear')
    for color in colors:
        faces = {name: frame_slices(load('microchip/' + name + '/' + color)) for name in ['top', 'side', 'bottom']}
        # Each conductor arriving at either cap continues around all four edges, independent of camera rotation.
        for name, positions in [('top', [12, 36, 92, 116]), ('bottom', [51, 77])]:
            for x in positions:
                col = int(x * size / 128)
                for angle in range(4):
                    edge = [view.rotate(angle * 90).getpixel((col, 0)) for view in faces[name]]
                    require(len(set(edge)) > 1, color + ' missing rotating contact')
                row = 0 if name == 'top' else size - 1
                side = [view.getpixel((col, row)) for view in faces['side']]
                require(len(set(side)) > 1, color + ' missing side contact')
                require(side[0] == edge[0], color + ' disjoint contact')
        if color == 'red':
            for name, images in faces.items():
                plate = Image.new('RGBA', (8 * size, 3 * size))
                for tick, image in enumerate(images):
                    plate.paste(image, ((tick % 8) * size, tick // 8 * size))
                plate.save(evidence / f'{name}-{size}.png')
    notes(stock, load, colors, size, evidence)
    frame = Image.new('RGBA', (3 * size, size * 2))
    for i, direction in enumerate(['up', 'down', 'north', 'south', 'east', 'west']):
        surface = {'up': 'top', 'down': 'bottom'}.get(direction, 'side')
        chip = frame_slices(load('microchip/' + surface + '/green'))[12]
        chip.alpha_composite(lamps[i % 2])
        chip.alpha_composite(load('microchip/overlay_' + direction))
        frame.paste(chip, (i % 3 * size, i // 3 * size))
    frame.save(evidence / f'directions-{size}.png')
    print(size, len(keys), 'paths', timelines, 'strips', len(colors), 'note pairs', digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    for arg in ['jars', 'output', 'evidence']:
        parser.add_argument(arg, type=Path)
    args = parser.parse_args()
    args.evidence.mkdir(exist_ok=True, parents=True)
    pin = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public'][JAR][0]
    require(sha256((args.jars / JAR).read_bytes()).hexdigest() == pin, 'Wrong JAR')
    with ZipFile(args.jars / JAR) as original:
        for resolution in (128, 64):
            with ZipFile(args.output / 'dist' / f'Illustrated-{NAMESPACE}-{resolution}x.zip') as archive:
                verify(original, archive, resolution, args.evidence)
