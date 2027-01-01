"""Run with the pinned Aether JAR and the two production ZIPs."""
from io import BytesIO
from json import loads
from sys import argv
from zipfile import ZipFile

from PIL import Image

ROOT = "assets/aether/"
BLOCK = ROOT + "textures/block/"
MODEL = ROOT + "models/block/"


def sprite(archive, key):
    return Image.open(BytesIO(archive.read(BLOCK + key + ".png"))).convert("RGBA")


def tiles(sheet, size):
    for y in range(0, sheet.height, size):
        for x in range(0, sheet.width, size):
            yield sheet.crop((x, y, x + size, y + size))


def glass(sheet):
    size = sheet.width // 2
    points = [(size // 2, 0), (0, size // 2), (size // 2, size // 2), (0, 0)]
    return [[tile.getpixel(p)[3] >= 128 for p in points] for tile in tiles(sheet, size)]


def check(original, pack):
    sources = {p for p in original.namelist() if p.startswith(BLOCK) and p.endswith((".mcmeta", ".png"))}
    assert {p for p in pack.namelist() if p.startswith(BLOCK) and not p.endswith("/")} == sources
    size = sprite(pack, "dungeon/door").width
    assert size in (64, 128)
    for path in sources:
        if path.endswith(".mcmeta"):
            assert loads(original.read(path)) == loads(pack.read(path))
            continue
        key = path[len(BLOCK):-4]
        image = sprite(pack, key)
        assert image.size == tuple(s * size // 16 for s in sprite(original, key).size), key
        assert image.getchannel("A").getbbox(), key
    portal = sprite(pack, "miscellaneous/aether_portal")
    assert len({tile.tobytes() for tile in tiles(portal, size)}) == 32
    key = "construction/quicksoil_glass-ctm"
    assert glass(sprite(pack, key)) == glass(sprite(original, key))
    book = list(tiles(sprite(pack, "construction/skyroot_bookshelf-ctmh"), size))
    assert len({tile.tobytes() for tile in book}) == 4
    for i, tile in enumerate(book):
        for x, choices in [(0, (0, 2)), (size // 2, (0, 1, 2, 3)), (size - 1, (0, 3))]:
            ref = book[int(i not in choices)]
            area = (x, 0, x + 1, size)
            assert tile.crop(area).tobytes() == ref.crop(area).tobytes()
    for n in range(4):
        states = loads(original.read(ROOT + "blockstates/unstable_obsidian.json"))["variants"]
        name = "unstable_obsidian_" + str(n)
        assert states["age=" + str(n)]["model"] == "aether:block/" + name
    hot = sprite(pack, "miscellaneous/unstable_obsidian_3")
    for swap in (False, True):
        bands = []
        for edge in (0, size - 1):
            bands.append([i for i in range(size) if hot.getpixel((i, edge) if swap else (edge, i))[0] > 115])
        assert bands[0] and bands[0] == bands[1]
    for name in ("potted_berry_bush", "potted_berry_bush_stem", "ambrosium_torch", "ambrosium_wall_torch"):
        model = MODEL + name + ".json"
        drawing = loads(pack.read(model))
        is_pot = name.startswith("potted")
        if is_pot:
            source = loads(original.read(model))
            for old, new in zip(source["elements"], drawing["elements"], strict=True):
                for k in ("from", "to", "rotation"):
                    assert old.get(k) == new.get(k), (name, k)
        for piece in drawing["elements"]:
            for face in piece["faces"].values():
                if is_pot and face["texture"] != "#flowerpot":
                    continue
                path = drawing["textures"][face["texture"][1:]]
                assert path.startswith("aether:block/")
                image = sprite(pack, path.split("/", 1)[1])
                area = tuple(round(v * size / 16) for v in face["uv"])
                assert image.getchannel("A").crop(area).getextrema() == (255, 255), (name, area)
    item = loads(original.read(ROOT + "models/item/ambrosium_torch.json"))
    assert item["textures"]["layer0"] == "aether:block/utility/ambrosium_torch"
    print(size, "OK", len(sources), "sprite and metadata paths, portal, joins, obsidian, pots and torches")


with ZipFile(argv[1]) as source:
    for filename in argv[2:]:
        with ZipFile(filename) as result:
            check(source, result)
