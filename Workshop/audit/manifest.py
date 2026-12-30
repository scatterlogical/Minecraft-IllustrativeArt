"""Build reproducible test cases, keeping evidence and speculative associations separate."""
import json
import re
from collections import Counter, defaultdict
from hashlib import sha256

from art import write

TESTS = {
    "connected": "Place isolated, adjacent, L, inside-corner and 3x3 arrangements. Check both sides and edges.",
    "composition": "Reload the pack twice. Exercise input variants and inspect generated layers and logs.",
    "gui": "Open the screen. Exercise focus, hover, disabled and progress states at two GUI scales.",
    "equipment": "Compare default and populated stacks in inventory, hand and equipped views.",
    "entity": "Spawn or equip the subject. Check poses, moving parts, variants and overlays.",
    "custom-block": "Place the block. Rotate, power, fill and join it where supported. Inspect all faces.",
    "tint": "Compare colour variants in two biomes or with different material components.",
    "animation": "Observe a full animation cycle and compare timing and frame order to stock.",
    "particle": "Trigger the effect and compare its lifespan, transparency and sprite sequence.",
    "geometry": "Compare stock and packed faces on the affected variant with contrasting backlighting.",
    "unresolved": "Trace the consumer before clearing it. Record the trigger, or establish the path is unused.",
    "metadata": "Compare the original metadata to the replacement. Verify the affected behaviour at both sizes.",
    "static": "Standard model reference found. Retain as a control for spot checks."
}


def categories(owner, signals):
    tags = set()
    content = owner + "," + signals
    if "NativeImage." in signals:
        tags.add("composition")
    if re.search(r"BlockEntityRenderer|BlockEntityRenderDispatcher|BakedModel|\.getQuads|\.getModelData", content):
        tags.add("custom-block")
    if re.search(r"ItemStackRenderer|ItemRenderer|ItemExtensions|ArmorRenderer|EquipmentRenderer", content):
        tags.add("equipment")
    if re.search(r"EntityRenderer|EntityModel|CubeListBuilder|LayerDefinition|RenderLayer", content):
        if "BlockEntityRenderer" not in content:
            tags.add("entity")
    if re.search(r"GuiGraphics|\.blit|/[^/,.]*Screen($|,)|GuiComponent|GuiOverlay", content):
        tags.add("gui")
    if re.search(r"ConnectedTexture|ConnectingTexture|ConnectedModel|CTSprite|ConnectedBaked", content):
        tags.add("connected")
    if re.search(r"BlockColor|ItemColor|ColorHandlers", content):
        tags.add("tint")
    if re.search(r"ParticleProvider|TextureSheetParticle", content):
        tags.add("particle")
    if not tags and re.search(r"Renderer|VertexConsumer|ModelLoader|TextureAtlas|SpriteSource", content):
        tags.add("unresolved")
    return tags


def read(output, file):
    with (output / (file + ".jsonl")).open(encoding="utf8") as source:
        yield from map(json.loads, source)


def link(output, images):
    classes, literals = {}, defaultdict(set)
    count = Counter()
    methods = defaultdict(list)
    with (output / "scan.tsv").open(encoding="utf8") as source:
        for line in source:
            kind, jar, owner, *rest = line.rstrip("\n").split("\t")
            count[kind] += 1
            pair = jar, owner
            if kind == "literal":
                literals[pair].add(rest[0])
            if kind == "class":
                classes[pair] = categories(owner, rest[0])
            if kind == "method":
                methods[pair].append(rest)
    by_jar, by_path = defaultdict(set), defaultdict(set)
    for key, row in images.items():
        for jar in row["jars"]:
            by_jar[jar].add(key)
        by_path[key.split(":")[1]].add(key)
    matches, groups = defaultdict(set), []
    for pair, tags in sorted(classes.items()):
        jar, owner = pair
        if not tags:
            continue
        hits = set()
        for literal in literals[pair]:
            value = literal.removeprefix("/").removesuffix(".png")
            ns, _, path = value.rpartition(":")
            path = path.removeprefix("textures/")
            if ns and ns + ":" + path in images:
                hits.add(ns + ":" + path)
            elif not ns:
                hits.update(by_path.get(path, set()) & by_jar[jar])
            if len(path) >= 4 and (path.endswith("/") or "*" in path):
                prefix = path.split("*")[0]
                if len(prefix) >= 4:
                    hits.update(k for k in by_jar[jar] if k.split(":")[1].startswith(prefix))
        for key in hits:
            matches[key].add(pair)
        groups.append(dict(jar=jar, owner=owner, tests=sorted(tags), references=sorted(hits),
                           methods=methods[pair], scope="literal-candidate" if hits else "unbound"))
    write(output / "renderers.jsonl", groups)
    return count, matches, classes, groups


def paths(row, flags, tags):
    tests = set(tags)
    key = row["id"].split(":")[1]
    if flags & {"fusion", "ctm", "dropped-fusion", "dropped-ctm", "loader:fusion:model"} or re.search(
            r"(^|/)(ctm|connected)/|_connected$|_ctm$", key):
        tests.add("connected")
    if "ldlib2" in flags or any(f.startswith("tile-rule:") for f in flags):
        tests.add("connected")
    if "animated" in flags or "dropped-animation" in flags:
        tests.add("animation")
    if "tinted" in flags:
        tests.add("tint")
    if key.startswith(("gui/", "icons/", "hud/", "screen/")) or "gui" in flags:
        tests.add("gui")
    if key.startswith(("entity/", "entity_icon/")):
        tests.add("entity")
    if key.startswith(("part/", "armor/", "models/armor/")) or flags & {"overrides", "custom-item"}:
        tests.add("equipment")
    if key.startswith("particle/"):
        tests.add("particle")
    if flags & {"changed-metadata", "changed-timeline-or-grid", "invalid-source-animation"}:
        tests.add("metadata")
    if flags & {"region-drift", "region-empty", "zero-uv", "outside-uv", "invalid-uv", "aspect",
                "filled-transparency", "mask-drift", "lost-opacity", "added-color"}:
        tests.add("geometry")
    if any(f.startswith("loader:") and f != "loader:fusion:model" for f in flags):
        tests.add("custom-block")
    if flags & {"no-original", "unreadable-original", "multiple-providers", "parent-unresolved", "model-unresolved"}:
        tests.add("unresolved")
    if not flags & {"face", "item-layer"} and not tags:
        tests.add("unresolved")
    return sorted(tests or {"static"})


def linked_dimensions(images):
    # MITextures.casingFromTextureBricked compares both dimensions before copying the lower half.
    prefix = "modern_industrialization:block/"
    brick = images.get(prefix + "fire_clay_bricks")
    for material in ("bronze", "steel"):
        casing = images.get(prefix + material + "_machine_casing")
        if brick and casing:
            for size in ("64", "128"):
                if brick[size] != casing[size]:
                    casing["errors"].append(size + ":bricked-casing-dimensions")


def aggregate(output):
    images = {r["id"]: r for r in read(output, "images")}
    linked_dimensions(images)
    scan, matches, classes, renderers = link(output, images)
    flags, families, blocks = defaultdict(set), defaultdict(set), defaultdict(set)
    models = defaultdict(set)
    for row in read(output, "models"):
        key = row["id"]
        flags[key].update(row["flags"])
        models[key].add(row["model"])
        blocks[key].update(row["blocks"])
        families[key].add((tuple(row["parent"]), tuple(map(tuple, row["regions"])), tuple(row["flags"])))
    tiles = Counter()
    for rule in read(output, "tiles"):
        tiles[rule["status"]] += 1
        for key in rule["members"]:
            flags[key].add("tile-rule:" + rule["method"] + "-" + str(len(rule["members"])))
            if rule["status"] != "available":
                flags[key].add("tile-problem")
    regions = Counter()
    for row in read(output, "regions"):
        regions[row["result"]] += 1
        if row["result"] != "similar":
            flags[row["id"]].add(row["result"])
    groups, records = defaultdict(list), []
    for key, row in sorted(images.items()):
        ns, path = key.split(":")
        evidence = flags[key] | set(row["flags"])
        owners = sorted(matches[key])
        tags = {tag for pair in owners for tag in classes[pair]}
        tests = paths(row, evidence, tags)
        shape = [ns, path.partition("/")[0], tests, sorted(evidence), owners, sorted(families[key]),
                 row.get("original"), row["64"], row["128"], row["sourceMetadata"], row["metadata64"],
                 row["metadata128"], row["errors"]]
        group = sha256(json.dumps(shape, sort_keys=True).encode()).hexdigest()[:20]
        record = dict(id=key, group=group, tests=tests, flags=sorted(evidence), owners=owners,
                      blocks=sorted(blocks[key]), models=sorted(models[key]), errors=row["errors"])
        groups[group].append(record)
        records.append(record)
    write(output / "textures.jsonl", records)
    cases = []
    for group, entries in groups.items():
        representative = max(entries, key=lambda r: (bool(r["blocks"]), images[r["id"]].get("delta64", 0)))
        tests = representative["tests"]
        if tests == ["static"]:
            continue
        cases.append(dict(group=group, tests=tests, sample=representative["id"], members=len(entries),
                          block=next(iter(representative["blocks"]), None),
                          model=next(iter(representative["models"]), None)))
    write(output / "cases.jsonl", cases)
    summary = dict(scan=scan, tiles=tiles, textures=len(images), groups=len(groups), cases=len(cases), regions=regions,
                   classes=len(renderers), unbound=sum(not r["references"] for r in renderers),
                   tests=Counter(t for r in records for t in r["tests"]),
                   flags=Counter(t for r in records for t in r["flags"]),
                   errors=sum(bool(r["errors"]) for r in records),
                   model_errors=sum(1 for r in read(output, "model-errors")),
                   instructions=TESTS)
    (output / "summary.json").write_text(json.dumps(summary, sort_keys=True, indent=2), encoding="utf8")
    return summary
