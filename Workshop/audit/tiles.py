"""Read numbered CTM properties and keep unrecognized methods visible for review."""
import re
from zipfile import ZipFile

from art import texture_id, write


def rules(jars, targets):
    for path in jars:
        with ZipFile(path) as jar:
            for name in jar.namelist():
                if not (name.endswith(".properties") and "/ctm/" in name and "/textures/" in name):
                    continue
                props = {}
                for line in jar.read(name).decode("latin1").splitlines():
                    key, sep, value = line.partition("=")
                    if sep:
                        props[key.strip()] = value.strip()
                match = re.fullmatch(r"(\d+)-(\d+)", props.get("tiles", ""))
                method = props.get("method", "")
                result = dict(file=path.name, resource=name, match=props.get("matchTiles", ""), method=method,
                              members=[], native=[], missing=[], status="unresolved")
                if match and 0 <= int(match[2]) - int(match[1]) < 4096:
                    for number in range(int(match[1]), int(match[2])+1):
                        tile = name.rsplit("/", 1)[0] + f"/{number}.png"
                        key = texture_id(tile)
                        group = "members" if key in targets else "native" if tile in jar.NameToInfo else "missing"
                        result[group].append(key)
                    result["status"] = "missing" if result["missing"] else "available"
                    if method == "repeat":
                        try:
                            expected = int(props["width"]) * int(props["height"])
                            if expected != int(match[2]) - int(match[1]) + 1:
                                result["status"] = "count-mismatch"
                        except (KeyError, ValueError):
                            result["status"] = "unresolved"
                yield result


def check_tiles(jars, targets, output):
    write(output / "tiles.jsonl", rules(jars, targets))
