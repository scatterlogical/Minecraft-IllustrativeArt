import os
from pathlib import Path
from runpy import run_path

folder = Path(__file__).resolve().parent
os.chdir(folder)
run_path(str(folder.parents[1] / 'Workshop' / 'gear' / 'package.py'))
