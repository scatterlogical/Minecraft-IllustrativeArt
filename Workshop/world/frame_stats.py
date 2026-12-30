"""Measure framebuffer changes between matched conditions and consecutive samples in an in-world review."""
import argparse
from collections import Counter
import hashlib
import io
import json
from pathlib import Path

import numpy as np
from PIL import Image

from coverage_world import write_rows


def pixels(folder, record, size):
    capture = folder / record["images"][size]
    data = capture.read_bytes()
    if hashlib.sha256(data).hexdigest() != record["digests"][size]:
        raise ValueError("Screenshot changed after comparison " + str(capture))
    with Image.open(io.BytesIO(data)) as image:
        return np.asarray(image.convert("RGB"), dtype=np.int16)


def measure(reference, candidate):
    if reference.shape != candidate.shape:
        raise ValueError("Mismatched screenshot dimensions")
    difference = np.abs(np.subtract(reference, candidate, dtype=np.int16))
    peak = difference.max(axis=2)
    return dict(pixels=int(peak.size), changed=int(np.count_nonzero(peak)),
                over_8=int(np.count_nonzero(peak > 8)), over_48=int(np.count_nonzero(peak > 48)),
                mean_absolute_difference=round(float(difference.mean()), 4))


def observations(folder):
    previous = {}
    last = None
    for frame in json.loads((folder / "frames.json").read_text()):
        current = {size: pixels(folder, frame, size) for size in ("stock", "64x", "128x")}
        sample = frame["sample"]
        scene = (frame["group"], frame["page"])
        if sample and last != (*scene, sample - 1):
            raise ValueError("Missing previous sample for " + str(scene))
        identity = dict(group=scene[0], page=scene[1], sample=sample)
        for size in ("64x", "128x"):
            yield dict(**identity, size=size, reference="stock", **measure(current["stock"], current[size]))
        yield dict(**identity, size="128x", reference="64x", **measure(current["64x"], current["128x"]))
        if sample:
            for size in current:
                yield dict(**identity, size=size, reference="previous", **measure(previous[size], current[size]))
        last = (*scene, sample)
        previous = current


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("report", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    rows = list(observations(args.report))
    if not rows:
        raise SystemExit("Empty frame index")
    write_rows(args.output, rows, list(rows[0]))
    counts = Counter((row["reference"], row["size"]) for row in rows)
    changes = Counter((row["reference"], row["size"]) for row in rows if row["over_8"] > 0)
    for pair, total in sorted(counts.items()):
        print(*pair, changes[pair], "of", total, "frames differ by more than 8 in at least one channel")


if __name__ == "__main__":
    main()
