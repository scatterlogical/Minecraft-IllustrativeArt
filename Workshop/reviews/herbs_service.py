"""Extract repeated service model geometry and UV slots for Herbs and Harvest 1.21.1-24."""
from argparse import ArgumentParser
import json
from zipfile import ZipFile

ROOT = 'assets/herbsandharvest/models/block/'
ITEM = 'herbsandharvest:item/'


def support(name):
    return name.endswith(('_muffin', '_cupcake', '_cookie')) or name in {
        'cinnamon_roll', 'sweet_roll', 'aged_cheddar', 'grapes', 'wellington'
    }


def affected(model):
    return any(slot != 'particle' and value.startswith(ITEM) and support(value[len(ITEM):])
               for slot, value in model.get('textures', {}).items())


def collect(archive):
    parts, faces, variants = {}, {}, {}
    for key in sorted(archive.namelist()):
        if not key.startswith(ROOT) or not key.endswith('.json'):
            continue
        model = json.loads(archive.read(key))
        if not affected(model):
            continue
        # Exclude editor groups, names and credits. Keep the game model geometry and parent.
        assert not model.keys() - {'parent', 'format_version', 'credit', 'groups', 'textures', 'elements'}
        indices = []
        for element in model['elements']:
            assert not element.keys() - {'name', 'from', 'to', 'rotation', 'faces'}
            sides = json.dumps(element['faces'], separators=(',', ':'))
            part = [element['from'], element['to'], element.get('rotation'), faces.setdefault(sides, len(faces))]
            indices.append(parts.setdefault(json.dumps(part, separators=(',', ':')), len(parts)))
        variants[key[len(ROOT):-5]] = [model.get('parent'), model['textures'], indices]
    assert len(variants) == 261
    return dict(faces=[json.loads(x) for x in faces], parts=[json.loads(x) for x in parts], models=variants)


def serialize(geometry):
    tokens = json.JSONEncoder(separators=(',', ':')).iterencode(geometry)
    line = ''
    for token in tokens:
        if len(line + token) > 118:
            yield line
            line = ''
        line += token
    yield line


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('jar')
    with ZipFile(parser.parse_args().jar) as archive:
        print('\n'.join(serialize(collect(archive))))
