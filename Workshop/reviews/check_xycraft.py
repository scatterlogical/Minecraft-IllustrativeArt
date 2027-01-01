"""Compare the mounted block sprites with the matching XyCraft JAR. Run from the workshop root."""
import argparse
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops


COUNTS = {"xycraft_override": (82, 25), "xycraft_world": (104, 22), "xycraft_machines": (202, 2)}
QUADS = [(-1, -1), (1, -1), (-1, 1), (1, 1)]
NEIGHBOURS = [(x, y) for y in (-1, 0, 1) for x in (-1, 0, 1) if x or y]


def assignments(adjacent):
    # ConnectedTextureModel's even axis is UP/DOWN on a south face.
    for x, y in QUADS:
        horizontal, vertical = (0, y) in adjacent, (x, 0) in adjacent
        if horizontal and vertical:
            yield 1 if (x, y) in adjacent else 4
        else:
            yield 2 if horizontal else 3 if vertical else 0


def cells(single, connected, size):
    tiles = [single.resize((size, size), Image.Resampling.BOX)]
    side = connected.width // 2
    for j in range(2):
        for i in range(2):
            cell = connected.crop((i * side, j * side, (i + 1) * side, (j + 1) * side))
            tiles.append(cell.resize((size, size), Image.Resampling.BOX))
    return tiles


def assemble(tiles, mask):
    size = tiles[0].width
    result = Image.new("RGBA", (size, size))
    for (x, y), state in zip(QUADS, mask):
        u, v = (x + 1) * size // 4, (y + 1) * size // 4
        result.paste(tiles[state].crop((u, v, u + size // 2, v + size // 2)), (u, v))
    return result


def wall(tiles):
    # Ends, concave corners, through joins and an internal corner.
    placed = {(0, 0), (1, 0), (0, 1), (1, 1), (2, 1), (1, 2)}
    size = tiles[0].width
    result = Image.new("RGBA", (size * 3, size * 3))
    for x, y in placed:
        adjacent = {(u - x, v - y) for u, v in placed}
        result.paste(assemble(tiles, assignments(adjacent)), (x * size, y * size))
    return result


def check_centres(name, tiles):
    size = tiles[0].width
    mid = size // 2
    # Any pair that can meet along an internal cut must agree through its two-pixel strip.
    cuts = [(0, mid - 1, size, mid + 1), (mid - 1, 0, mid + 1, size)]
    for (a, b), cut in zip([(2, 3), (3, 2)], cuts):
        for source, target in [(0, a), (b, 1), (b, 4)]:
            diff = ImageChops.difference(tiles[source].crop(cut), tiles[target].crop(cut))
            peak = max(high for low, high in diff.getextrema())
            assert peak <= 3, (name, source, target, peak)


def png(bundle, member):
    return Image.open(BytesIO(bundle.read(member))).convert("RGBA")


def pairs(jar, namespace):
    prefix = namespace + ":block/"
    for p in jar.namelist():
        if "/models/block/" not in p or not p.endswith(".json"):
            continue
        model = json.loads(jar.read(p))
        if model.get("loader") == "xycraft_core:connected_textures":
            refs = model["textures"]
            if refs["texture_connected"].startswith(prefix):
                yield tuple(refs["texture_" + key].removeprefix(prefix) for key in ("single", "connected"))


def proof(folder, label, source, rendered):
    canvas = Image.new("RGB", (2 * rendered.width, rendered.height), "#426894")
    for x, image in [(0, source), (rendered.width, rendered)]:
        canvas.paste(image, (x, 0), image)
    canvas.save(folder / (label.replace("/", "-") + ".png"))


def check(namespace, jar, pack, scale, folder):
    prefix = f"assets/{namespace}/textures/block/"
    expected = sorted(p for p in jar.namelist() if p.startswith(prefix) and p.endswith((".png", ".png.mcmeta")))
    actual = sorted(p for p in pack.namelist() if p.startswith(prefix) and not p.endswith("/"))
    assert expected == actual, set(expected) ^ set(actual)
    digest = sha256()
    sprites, frames = 0, 0
    for member in expected:
        digest.update(member.encode("ascii") + b"\0" + pack.read(member))
        if member.endswith(".mcmeta"):
            assert json.loads(jar.read(member)) == json.loads(pack.read(member)), member
            continue
        sprites += 1
        stock, new = png(jar, member), png(pack, member)
        assert new.size == tuple(x * scale // 16 for x in stock.size), member
        assert stock.getchannel("A").getextrema() == new.getchannel("A").getextrema(), member
        if member == prefix + "xynergy_core.png":
            # The icosphere shader consumes the red channel as a scalar field.
            control = stock.resize(new.size, Image.Resampling.NEAREST)
            assert new.getchannel("R").tobytes() == control.getchannel("R").tobytes()
        if member + ".mcmeta" in expected:
            coverage = new.crop((0, 0, new.width, new.width)).getchannel("A").tobytes()
            seen = set()
            for top in range(0, new.height, new.width):
                frame = new.crop((0, top, new.width, top + new.width))
                assert frame.getbbox(), member
                assert frame.getchannel("A").tobytes() == coverage, (member, top)
                seen.add(sha256(frame.tobytes()).digest())
                frames += 1
            assert len(seen) == new.height // new.width, (member, len(seen))
        if folder and "/connected/" not in member and new.width == new.height == scale:
            images = [Image.new("RGBA", (scale * 2, scale * 2)) for _ in range(2)]
            for grid, tile in zip(images, (stock, new)):
                tile = tile.resize(new.size, Image.Resampling.NEAREST)
                for x, y in QUADS:
                    grid.paste(tile, ((x + 1) * scale // 2, (y + 1) * scale // 2))
            proof(folder, member[len(prefix):-4], *images)

    bindings = sorted(set(pairs(jar, namespace)))
    assert (sprites, len(bindings)) == COUNTS[namespace], (sprites, bindings)
    patterns = {tuple(assignments({q for i, q in enumerate(NEIGHBOURS) if m >> i & 1})) for m in range(256)}
    assert len(patterns) == 47
    for single, connected in bindings:
        old, art = [cells(*(png(z, prefix + key + ".png") for key in (single, connected)), scale)
                    for z in (jar, pack)]
        check_centres(connected, art)
        for pattern in patterns:
            # Fully surrounded glass or a cloud frame can leave its entire top layer clear.
            expected = bool(assemble(old, pattern).getbbox())
            assert bool(assemble(art, pattern).getbbox()) == expected, (connected, pattern)
        if folder:
            proof(folder, connected, wall(old), wall(art))
    print(namespace, scale, sprites, "sprites", frames, "frames", len(bindings), "CTM pairs", digest.hexdigest())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("namespace", choices=COUNTS)
    parser.add_argument("jars", type=Path)
    parser.add_argument("--out", type=Path, default=Path("out"))
    parser.add_argument("--evidence", type=Path)
    args = parser.parse_args()
    ns = args.namespace
    sources = json.loads(Path("Workshop/setup/sources.json").read_text())["public"]
    jar_path = args.jars / (ns + "-0.7.53.jar")
    assert sha256(jar_path.read_bytes()).hexdigest() == sources[jar_path.name][0]
    with ZipFile(jar_path) as jar:
        for scale in (128, 64):
            folder = args.evidence and args.evidence / ns / str(scale)
            if folder:
                folder.mkdir(parents=True, exist_ok=True)
            with ZipFile(args.out / ns / "dist" / f"Illustrated-{ns}-{scale}x.zip") as pack:
                check(ns, jar, pack, scale, folder)


if __name__ == "__main__":
    main()
