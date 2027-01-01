"""Extract only the UV, geometry and slot contracts used to rebind Quark's explicit pots."""
from argparse import ArgumentParser
import json
from zipfile import ZipFile


def collect(archive):
    variants, elements = {}, []
    prefix = 'assets/quark/models/block/potted_'
    for path in sorted(archive.namelist()):
        if not path.startswith(prefix) or not path.endswith('.json'):
            continue
        model = json.loads(archive.read(path))
        slots = model.get('textures', {})
        if slots.get('flowerpot') not in ('minecraft:block/flower_pot', 'block/flower_pot'):
            continue
        assert not model.get('ambientocclusion', True)
        parts = []
        for element in model['elements']:
            if element not in elements:
                elements.append(element)
            parts.append(elements.index(element))
        variants[path[len(prefix):-5]] = dict(textures=slots, parts=parts)
    assert len(variants) == 12
    return dict(variants=variants, elements=elements)


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('quark')
    with ZipFile(parser.parse_args().quark) as jar:
        print(json.dumps(collect(jar), separators=(',', ':')))
