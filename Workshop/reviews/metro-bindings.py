"""Compare metro door UVs using the shipped sprites at the paths the models actually select."""
from pathlib import Path
from sys import argv
from zipfile import ZipFile
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from packing import RENDER_TARGETS, check_render_targets

ns = 'bellsandwhistles'
with ZipFile(argv[1]) as source, ZipFile(argv[2], 'x') as temp:
    for path in source.namelist():
        if path.startswith('assets/'):
            temp.writestr(path, source.read(path))
    for key, path in RENDER_TARGETS[ns].items():
        assert path not in source.namelist()
        temp.writestr(path, source.read(f'assets/{ns}/textures/{key}.png'))
for path in argv[3:]:
    with ZipFile(path) as result:
        check_render_targets(ns, result)
