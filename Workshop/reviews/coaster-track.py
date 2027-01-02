"""Project the assembled 0.1.6 rail meshes and the two ties with their actual material libraries."""
from pathlib import Path
from sys import argv
from PIL import Image
from track_obj import load_mesh, render

stage = Path(argv[1])
root = stage / "stock"
models = root / "simulatedcoasters/models/block/track/coaster_track"
sheet = Image.new("RGB", (1240, 930))
for number, suffix in enumerate(["", "_dyed"]):
    rails = [face for part in ["left", "right", "center_beam"]
             for face in load_mesh(root, models / ("segment_" + part + suffix + ".json"))]
    ties = load_mesh(root, models / ("tie" + suffix + ".json"))
    def enlarge(mesh):
        return [(key, (points - 0.5) * 2.4 + 0.5, uv) for key, points, uv in mesh]
    for row, variant in enumerate(["stock", "128", "64"]):
        for col, mesh in enumerate([rails + ties, ties]):
            sheet.paste(render(stage / variant, enlarge(mesh)), (620 * number + col * 310, row * 310))
sheet.save(argv[2])
