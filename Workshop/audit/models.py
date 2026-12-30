"""Resolve model inheritance, aliases, blockstate variants and face regions."""
import json
import re
from collections import defaultdict
from zipfile import ZipFile

from art import read_json, write


def qualify(value):
    return value if ":" in value else "minecraft:" + value


def resolve(value, slots):
    visited = set()
    while isinstance(value, str) and value.startswith("#"):
        if value in visited:
            return None
        visited.add(value)
        value = slots.get(value[1:])
    return qualify(value) if isinstance(value, str) else None


def variants(data):
    if isinstance(data, dict):
        for key, value in data.items():
            if key == "model" and isinstance(value, str):
                yield qualify(value)
            else:
                yield from variants(value)
    elif isinstance(data, list):
        for value in data:
            yield from variants(value)


def face_uv(element, side, face):
    if "uv" in face:
        return face["uv"]
    x, y, z = element["from"]
    a, b, c = element["to"]
    return {"down": [x, 16-c, a, 16-z], "up": [x, z, a, c], "north": [16-a, 16-b, 16-x, 16-y],
            "south": [x, 16-b, a, 16-y], "west": [z, 16-b, c, 16-y],
            "east": [16-c, 16-b, 16-z, 16-y]}[side]


def binding(name, models):
    chain, labels, slots = [], set(), {}
    elements = None
    while name not in ("minecraft:builtin/generated", "minecraft:builtin/entity"):
        if name in chain or name not in models:
            labels.add("parent-unresolved")
            break
        chain.append(name)
        model = models[name]
        if not isinstance(model, dict):
            labels.add("model-unresolved")
            break
        if model.get("loader"):
            labels.add("loader:" + str(model["loader"]))
        if model.get("overrides"):
            labels.add("overrides")
        if model.get("render_type"):
            labels.add("layer:" + str(model["render_type"]))
        if isinstance(model.get("textures"), dict):
            slots = {**model["textures"], **slots}
        if elements is None:
            elements = model.get("elements")
        if not isinstance(model.get("parent"), str):
            break
        name = qualify(model["parent"])
    if name == "minecraft:builtin/entity":
        labels.add("custom-item")
    if name == "minecraft:builtin/generated":
        labels.add("generated")
    return chain, labels, slots, elements


def examine(name, models, blocks, targets):
    chain, labels, slots, elements = binding(name, models)
    refs = defaultdict(set)
    regions = defaultdict(set)
    for value in slots.values():
        key = resolve(value, slots)
        if key in targets:
            refs[key].add("slot")
    for element in elements or []:
        for side, face in element.get("faces", {}).items():
            key = resolve(face.get("texture"), slots)
            if key not in targets:
                continue
            refs[key].add("face")
            if face.get("tintindex", -1) != -1:
                refs[key].add("tinted")
            uv = face_uv(element, side, face)
            if len(uv) != 4 or not all(isinstance(x, (float, int)) for x in uv):
                refs[key].add("invalid-uv")
                continue
            if min(uv) < 0 or max(uv) > 16:
                refs[key].add("outside-uv")
            if uv[0] == uv[2] or uv[1] == uv[3]:
                refs[key].add("zero-uv")
            regions[key].add(tuple(uv))
    for key, flags in sorted(refs.items()):
        if "generated" in labels and any(k.startswith("layer") and resolve(v, slots) == key for k,v in slots.items()):
            flags.add("item-layer")
        if "face" not in flags and "item-layer" not in flags:
            flags.add("slot-only")
        yield dict(id=key, model=name, parent=chain[1:], blocks=sorted(blocks.get(name, [])),
                   flags=sorted(labels | flags), regions=sorted(regions[key]))


def inspect_models(jars, client, release, output, targets):
    models, blocks, problems = {}, defaultdict(set), []
    for path in [client, *jars, release / "Illustrated-All-64x.zip"]:
        with ZipFile(path) as archive:
            for key in archive.namelist():
                if not key.endswith(".json"):
                    continue
                match = re.fullmatch(r"assets/([^/]+)/(models|blockstates)/(.+)\.json", key)
                if not match:
                    continue
                namespace, kind, stem = match.groups()
                name = namespace + ":" + stem
                try:
                    data = read_json(archive.read(key))
                    if kind == "models":
                        models[name] = data
                    else:
                        for model in variants(data):
                            blocks[model].add(name)
                except (ValueError, TypeError, RecursionError) as exc:
                    problems.append(dict(file=path.name, resource=key, error=str(exc)))

    def rows():
        for name in sorted(models):
            try:
                yield from examine(name, models, blocks, targets)
            except (AttributeError, TypeError, ValueError, KeyError) as exc:
                problems.append(dict(resource=name, error=str(exc)))

    write(output / "models.jsonl", rows())
    write(output / "model-errors.jsonl", problems)
