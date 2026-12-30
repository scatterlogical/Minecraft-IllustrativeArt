"""Verify one Illustrated Chisel archive against the matching Chisel Reborn JAR."""
import argparse
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image


def check(original, pack):
    all_paths = {name for name in original.namelist() if name.startswith("assets/chisel/textures/")}
    sprites = {name for name in all_paths if name.endswith(".png")}
    missing = sprites.difference(pack.namelist())
    if missing:
        raise ValueError(f"{len(missing)} missing paths including {min(missing)}")
    panes = 0
    for name in sorted(sprites):
        if name + ".mcmeta" in all_paths and "/ctm/" not in name:
            meta = name + ".mcmeta"
            if json.loads(original.read(meta)) != json.loads(pack.read(meta)):
                raise ValueError("Direct animation changed in " + name)
        glass = "/glass/" in name or name.endswith("/glass.png")
        if "/ctm/" in name and not glass:
            continue
        with Image.open(BytesIO(pack.read(name))) as output, Image.open(BytesIO(original.read(name))) as source:
            if output.width * source.height != output.height * source.width:
                raise ValueError("Aspect ratio changed in " + name)
            alpha = output.convert("RGBA").getchannel("A")
            if glass:
                # Chisel binds glass as cutout. A translucent base can still render as an opaque wall.
                if alpha.getextrema()[1] < 128 or alpha.histogram()[0] < output.width * output.height * .1:
                    raise ValueError("Lost transparent openings or glass frame in " + name)
                panes += 1
            elif "/block/" in name and source.convert("RGBA").getchannel("A").getextrema()[0] == 255:
                if alpha.getextrema()[0] < 128:
                    raise ValueError("Lost opaque block surface in " + name)
    print(len(sprites), "sprites covered,", panes, "glass sprites retain open areas")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("jar", type=Path)
    parser.add_argument("pack", type=Path)
    args = parser.parse_args()
    with ZipFile(args.jar) as jar, ZipFile(args.pack) as pack:
        check(jar, pack)
