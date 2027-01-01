"""UV and assembly probes from XyCraft 0.7.53's actual OBJ and MTL resources."""
import argparse
from collections import defaultdict
import json
from pathlib import Path, PurePosixPath
from zipfile import ZipFile

import numpy as np
from PIL import Image
from check_xycraft import png


def bindings(jar, namespace):
    prefix = f"assets/{namespace}/models/block/"
    models = {p[len(prefix):-5]: json.loads(jar.read(p)) for p in jar.namelist()
              if p.startswith(prefix) and p.endswith(".json")}

    def inherit(model):
        parent = model.get("parent", "").removeprefix(namespace + ":block/")
        ancestor = inherit(models[parent]) if parent in models else {}
        return {**ancestor, **model, "textures": {**ancestor.get("textures", {}), **model.get("textures", {})}}

    seen = set()
    for name, entry in models.items():
        m = inherit(entry)
        if m.get("loader") != "neoforge:obj" or "model" not in m:
            continue
        src = "assets/" + m["model"].replace(":", "/")
        identity = (src, tuple(sorted(m["textures"].items())), m.get("flip_v", False))
        if identity not in seen:
            seen.add(identity)
            yield name, src, m["textures"], m.get("flip_v", False)


def faces(jar, src, textures, flip):
    mapping, points, coords = {}, [None], [None]
    obj, material = "", ""
    for line in jar.read(src).decode().splitlines():
        tokens = line.split()
        if not tokens:
            continue
        key, *args = tokens
        if key == "mtllib":
            for row in jar.read(str(PurePosixPath(src).parent / args[0])).decode().splitlines():
                if row.startswith("newmtl "):
                    name = row.split()[1]
                elif row.startswith("map_Kd "):
                    texture = row.split()[-1]
                    while texture.startswith("#") and texture[1:] in textures:
                        texture = textures[texture[1:]]
                    mapping[name] = texture
        elif key == "o":
            obj = args[0]
        elif key == "usemtl":
            material = args[0]
        elif key == "v":
            points.append(tuple(map(float, args[:3])))
        elif key == "vt":
            u, v = map(float, args[:2])
            coords.append((u, 1 - v if flip else v))
        elif key == "f":
            vertices = [indices.split("/") for indices in args]
            xyz = np.array([points[int(idx[0])] for idx in vertices])
            uv = np.array([coords[int(idx[1])] for idx in vertices])
            yield obj, mapping.get(material, "#" + material), xyz, uv


def frame(bundle, key):
    path = "assets/" + key.replace(":", "/textures/") + ".png"
    tile = png(bundle, path)
    if path + ".mcmeta" in bundle.namelist():
        tile = tile.crop((0, 0, tile.width, tile.width))
    return tile


def analyse(jar, ns):
    by = defaultdict(set)
    for name, *spec in bindings(jar, ns):
        for obj, key, _, uv in faces(jar, *spec):
            if key.startswith(ns + ":"):
                tile = frame(jar, key)
                uv = uv * tile.size
                box = tuple(round(float(q), 2) for q in (*uv.min(axis=0), *uv.max(axis=0)))
                by[key.split(":block/")[-1], obj].add(box)
            elif key.startswith("#"):
                print("unbound", key, name)
    for (key, obj), boxes in sorted(by.items()):
        print(key, obj, len(boxes), " ".join(",".join("%g" % n for n in box) for box in sorted(boxes)))


def draw(polygons, sprites, width, angle):
    """Orthographic UV diagnostic. Combine parts with a nearest covered texel depth test."""
    basis = np.array([[0.8, 0, -0.6], [-0.3 * angle, -0.87, -0.4 * angle], [0.52, -0.5 * angle, 0.69]])
    vertices = np.vstack([xyz for _, _, xyz, _ in polygons]) @ basis.T
    centre = (vertices.min(axis=0) + vertices.max(axis=0)) / 2
    scale = (width - 8) / np.ptp(vertices[:, :2], axis=0).max()
    depth = np.full((width, width), -np.inf)
    pixels = np.zeros((width, width, 4), dtype=np.uint8)
    for _, key, xyz, uv in polygons:
        if key not in sprites:
            continue
        positions = (xyz @ basis.T - centre) * scale + width / 2
        tile = sprites[key]
        for k in range(1, len(positions) - 1):
            corners = [0, k, k + 1]
            tri = positions[corners]
            matrix = np.array([tri[:, 0], tri[:, 1], np.ones(3)])
            if abs(np.linalg.det(matrix)) < 1e-6:
                continue
            x0, y0 = np.floor(tri.min(axis=0)[:2]).astype(int)
            x1, y1 = np.ceil(tri.max(axis=0)[:2]).astype(int)
            y, x = np.mgrid[y0:y1, x0:x1].reshape(2, -1)
            weights = np.linalg.inv(matrix) @ np.array([x + 0.5, y + 0.5, np.ones_like(x)])
            z = tri[:, 2] @ weights
            mask = (weights.min(axis=0) >= -1e-7) & (z > depth[y, x])
            x, y, z, weights = x[mask], y[mask], z[mask], weights[:, mask]
            u, v = (uv[corners].T @ weights).clip(0, 0.999999)
            ink = tile[(v * tile.shape[0]).astype(int), (u * tile.shape[1]).astype(int)]
            visible = ink[:, 3] >= 80
            depth[y[visible], x[visible]] = z[visible]
            pixels[y[visible], x[visible]] = ink[visible]
    return Image.fromarray(pixels)


def pipe_proofs(geometry, sprites, size, target):
    # The mounted parts point down in pipe.obj. Turn each about the centre of the cube.
    east = np.array([[0, -1, 0], [1, 0, 0], [0, 0, 1]])
    south = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]])
    rotations = (np.eye(3), east, south, east @ east, east.T, south.T)

    def part(name, orientation=0):
        return [(obj, key, (xyz - 0.5) @ rotations[orientation].T + 0.5, uv)
                for obj, key, xyz, uv in geometry if obj == name and key in sprites]

    board = Image.new("RGB", (6 * size, size), "#466595")
    assemblies = [part("Straight", 1)]
    for ports in (["Short", "Short"], ["Insert", "Extract", "Short"]):
        pieces = part("Core")
        for index in range(6):
            pieces += part(ports[index] if index < len(ports) else "CoreGlass", index)
        assemblies.append(pieces)
    for i, assembly in enumerate(assemblies):
        for source in (0, 1):
            atlas = {k: np.asarray(v[source]) for k, v in sprites.items()}
            view = draw(assembly, atlas, size, 1)
            board.paste(view, ((2 * i + source) * size, 0), view)
    board.save(target)


def project(jar, pack, ns, folder, scale):
    folder.mkdir(parents=True, exist_ok=True)
    sprites = {}
    probes = defaultdict(set)
    views = 0
    for name, *spec in bindings(jar, ns):
        geometry = list(faces(jar, *spec))
        if not geometry:
            continue
        for obj, key, _, uv in geometry:
            if not key.startswith(ns + ":block/"):
                continue
            if key not in sprites:
                sprites[key] = [frame(bundle, key) for bundle in (jar, pack)]
            old, new = sprites[key]
            bounds = np.array([uv.min(axis=0), uv.max(axis=0)]).clip(0, 1)
            crops = [image.crop(tuple((bounds * image.size).round().astype(int).flatten())) for image in (old, new)]
            if crops[0].getbbox():
                probes[key].add(tuple(bounds.flatten()))
                assert crops[1].getbbox(), (key, obj, bounds)
                if crops[0].getchannel("A").getextrema()[0] >= 128:
                    assert crops[1].getchannel("A").getextrema()[0] >= 128, (key, obj, bounds)
        size = scale * 2
        board = Image.new("RGB", (4 * size, size), "#466595")
        for j, angle in enumerate((1, -1)):
            for source in (0, 1):
                atlas = {k: np.asarray(v[source]) for k, v in sprites.items()}
                view = draw(geometry, atlas, size, angle)
                board.paste(view, ((j * 2 + source) * size, 0), view)
        board.save(folder / (name.replace("/", "-") + ".png"))
        if spec[0].endswith("/pipe/pipe.obj"):
            pipe_proofs(geometry, sprites, size, folder / ("choices-" + name.replace("/", "-") + ".png"))
        views += 1
    print(scale, views, "assemblies", len(sprites), "textures", sum(map(len, probes.values())), "populated UV boxes")


def probe_torches(pack, reference, scale):
    labels = ("template_torch", "template_torch_wall")
    with ZipFile(reference) as bd:
        for label in labels:
            model = json.loads(bd.read("assets/minecraft/models/block/" + label + ".json"))
            for metal in ("aluminum", "copper"):
                tile = frame(pack, "xycraft_world:block/" + metal + "_torch")
                for element in model["elements"]:
                    for face in element["faces"].values():
                        x, y, u, v = face["uv"]
                        box = (min(x, u), min(y, v), max(x, u), max(y, v))
                        crop = tile.crop(tuple(round(p * scale / 16) for p in box))
                        assert crop.getchannel("A").getextrema() == (255, 255), (metal, label, box)
    print(scale, "all torch and wall bracket UVs covered")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("namespace", choices=("xycraft_world", "xycraft_machines"))
    parser.add_argument("jars", type=Path)
    parser.add_argument("--out", type=Path, default=Path("out"))
    parser.add_argument("--evidence", type=Path)
    parser.add_argument("--bd", type=Path, help="PureBDcraft vanilla ZIP with torch parent overrides")
    args = parser.parse_args()
    ns = args.namespace
    with ZipFile(args.jars / (ns + "-0.7.53.jar")) as jar:
        if not args.evidence:
            analyse(jar, ns)
            return
        for scale in (128, 64):
            with ZipFile(args.out / ns / "dist" / f"Illustrated-{ns}-{scale}x.zip") as pack:
                if args.bd and ns == "xycraft_world":
                    probe_torches(pack, args.bd, scale)
                project(jar, pack, ns, args.evidence / ns / ("obj" + str(scale)), scale)


if __name__ == "__main__":
    main()
