"""Stage only the 1.38.1 UV review input, leaving the distributed JAR and pack untouched."""
import json
import sys
from zipfile import ZipFile

target = 'assets/integrateddynamics/blockstates/part_extradimensional_reader.json'
with ZipFile(sys.argv[1]) as source, ZipFile(sys.argv[2], 'x') as review:
    for name in source.namelist():
        if not name.startswith('assets/integrateddynamics/'):
            continue
        data = source.read(name)
        if name == target:
            assert data.endswith(b'}r')
            data = data[:-1]
            json.loads(data)
        review.writestr(name, data)
