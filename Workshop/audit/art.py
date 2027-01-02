"""Read original and replacement textures without installing mods or extracting assets."""
import hashlib
import json
import sys
from io import BytesIO
from pathlib import Path
from struct import unpack_from
from zlib import crc32
from zipfile import ZipFile

from PIL import Image, ImageChops

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from inventory import atm_textures

GRIDS = {"pieced": (5, 1), "full": (8, 6), "simple": (4, 4), "horizontal": (4, 1), "vertical": (1, 4)}


def read_json(blob):
    return json.loads(blob.decode("utf-8-sig"))


def write(path, rows):
    with path.open("w", encoding="utf8") as stream:
        for row in rows:
            print(json.dumps(row, separators=(",", ":"), sort_keys=True), file=stream)


def texture_id(name):
    return name.split("/")[1] + ":" + name.split("/textures/", 1)[1][:-4]


def frame_contract(size, meta):
    width, height = size
    if "animation" not in meta:
        return None
    settings = meta["animation"]
    side = min(size)
    x = settings.get("width", width if "height" in settings else side)
    y = settings.get("height", height if "width" in settings else side)
    if min(x, y) <= 0 or width % x or height % y:
        raise ValueError("frame-size")
    count = (width // x) * (height // y)
    time = settings.get("frametime", 1)
    if time <= 0:
        raise ValueError("frame-time")
    timeline = []
    for entry in settings.get("frames") or range(count):
        index, duration = (entry["index"], entry.get("time", time)) if isinstance(entry, dict) else (entry, time)
        if not 0 <= index < count or duration <= 0:
            raise ValueError("frame-index-or-time")
        timeline.append((index, duration))
    return width // x, height // y, settings.get("interpolate", False), timeline


def validate(key, size, meta):
    errors = []
    w, h = size
    if key.startswith("twilightforest:entity/chest_boat/") and (w < 128 or w % 128 or h != w):
        errors.append("chest-boat-scale")
    fusion = meta.get("fusion", {})
    grid = GRIDS.get(fusion.get("layout", "full" if fusion.get("type") == "connecting" else None))
    if grid == (8, 6) and w == h:
        grid = (8, 8)
    if grid and (w % grid[0] or h % grid[1] or w * grid[1] != h * grid[0]):
        errors.append("fusion-grid")
    try:
        frame_contract(size, meta)
    except (KeyError, ValueError, TypeError) as exc:
        errors.append(str(exc))
    return errors


def source_pixels(data, flags, decode=None):
    """Retry the comparison without an invalid ancillary ICC profile. Never alter the archive."""
    try:
        return (decode or pixels)(data)
    except OSError:
        if not data.startswith(b"\x89PNG\r\n\x1a\n"):
            raise
        parts = [data[:8]]
        offset = 8
        ignored = False
        while offset + 12 <= len(data):
            length, kind = unpack_from(">I4s", data, offset)
            end = offset + length + 12
            if end > len(data):
                raise
            if crc32(data[offset + 4:end - 4]) != unpack_from(">I", data, end - 4)[0]:
                if kind != b"iCCP":
                    raise
                ignored = True
            else:
                parts.append(data[offset:end])
            offset = end
        if not ignored or offset != len(data) or kind != b"IEND":
            raise
        result = (decode or pixels)(b"".join(parts))
        flags.add("source-bad-icc-crc")
        return result


def pixels(data):
    with Image.open(BytesIO(data)) as image:
        image = image.convert("RGBA")
    alpha = image.getchannel("A")
    mask = alpha.resize((32, 32), Image.Resampling.BOX).point(lambda n: 255 if n >= 128 else 0)
    return image.size, mask, alpha.getextrema(), image.convert("RGB").convert("HSV").getchannel("S").getextrema()[1]


def compare(stock, new):
    (w, h), before, opacity, saturation = stock
    (x, y), after, current, color = new
    flags = []
    if w * y != h * x:
        flags.append("aspect")
    if opacity[0] == 255 and current[0] < 128:
        flags.append("lost-opacity")
    if opacity[0] == 0 and current[0] == 255:
        flags.append("filled-transparency")
    if opacity[1] and not current[1]:
        flags.append("blank")
    if saturation <= 12 and color >= 96:
        flags.append("added-color")
    area = ImageChops.lighter(before, after).histogram()[255]
    delta = ImageChops.difference(before, after).histogram()[255]
    if area and delta / area >= 0.50:
        flags.append("mask-drift")
    return flags, round(delta / max(area, 1), 3)


def image_rows(packs, sources):
    keys = [{k for k in pack.namelist() if k.startswith("assets/") and k.endswith(".png") and "/textures/" in k}
            for pack in packs]
    lite_only = set().union(*atm_textures(128).values()) - set().union(*atm_textures(64).values())
    if keys[0] - lite_only != keys[1] or not keys[0]:
        raise ValueError("Texture sets differ or are empty")
    for path in sorted(keys[0]):
        key = texture_id(path)
        archives = sources.get(path, [])
        flags, errors = set(), []
        meta_path = path + ".mcmeta"
        meta = {}
        if not archives:
            flags.add("no-original")
        else:
            if len(archives) > 1:
                flags.add("multiple-providers")
            try:
                original = source_pixels(archives[0].read(path), flags)
                if meta_path in archives[0].NameToInfo:
                    meta = read_json(archives[0].read(meta_path))
                try:
                    frames = frame_contract(original[0], meta)
                except (ValueError, TypeError, KeyError):
                    frames = None
                    flags.add("invalid-source-animation")
            except (ValueError, TypeError, OSError, KeyError):
                flags.add("unreadable-original")
                archives = []
        row = dict(id=key, jars=[Path(z.filename).name for z in sources.get(path, [])])
        if archives:
            row["original"] = original[0]
        row["sourceMetadata"] = meta
        for size, pack in zip((64, 128), packs):
            if size == 128 and path in lite_only:
                row["128"] = None
                row["metadata128"] = {}
                row["atm128"] = True
                continue
            data = pack.read(path)
            replacement = pixels(data)
            actual = read_json(pack.read(meta_path)) if meta_path in pack.NameToInfo else {}
            for section in meta.keys() - actual.keys():
                flags.add("dropped-" + section)
            if "connection" in actual.get("ldlib2", {}):
                flags.add("ldlib2")
            if "animation" in actual:
                flags.add("animated")
            for section in ("fusion", "ctm", "gui"):
                if section in actual:
                    flags.add(section)
            row[str(size)] = replacement[0]
            row["metadata" + str(size)] = actual
            failures = validate(key, replacement[0], actual)
            errors.extend(str(size) + ":" + failure for failure in failures)
            if archives:
                differences, delta = compare(original, replacement)
                flags.update(differences)
                row["delta" + str(size)] = delta
                if "blank" in differences:
                    errors.append(str(size) + ":blank")
                if not failures and frame_contract(replacement[0], actual) != frames:
                    flags.add("changed-timeline-or-grid")
                if any(meta.get(k) != actual.get(k) for k in set(meta) | set(actual) if k != "animation"):
                    flags.add("changed-metadata")
        row["flags"] = sorted(flags)
        row["errors"] = errors
        yield row


def inventory(paths, release, output):
    if not paths:
        raise FileNotFoundError("No mod jars")
    packs = [ZipFile(release / f"Illustrated-All-{s}x.zip") for s in (64, 128)]
    jars = [ZipFile(p) for p in paths]
    try:
        model_paths = {k for pack in packs for k in pack.namelist() if k.split("/")[2:3] == ["models"]}
        if any(packs[0].read(k) != packs[1].read(k) for k in model_paths):
            raise ValueError("Model overrides differ between resolutions")
        sources = {}
        for jar in jars:
            for name in jar.namelist():
                if name.startswith("assets/") and name.endswith(".png") and "/textures/" in name:
                    sources.setdefault(name, []).append(jar)
        write(output / "images.jsonl", image_rows(packs, sources))
        write(output / "inputs.jsonl", (dict(file=p.name, sha256=hashlib.sha256(p.read_bytes()).hexdigest())
                                        for p in paths + [Path(pack.filename) for pack in packs]))
    finally:
        for jar in jars + packs:
            jar.close()
