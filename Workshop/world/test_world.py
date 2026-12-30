import json
from pathlib import Path
import tempfile
import unittest

from check_providers import inventory, world


class ProviderChecks(unittest.TestCase):
    def test_runtime(self):
        with tempfile.TemporaryDirectory() as folder:
            run = Path(folder)
            group = run / "glass"
            probe = group / "world-probe"
            probe.mkdir(parents=True)
            samples = ["art:wall", "art:tank", "art:entity", "art:missing"]
            (run / "plan.json").write_text(json.dumps({"glass": {"blocks": samples}}))
            (group / "required.txt").write_text("art\n")
            (probe / "providers.tsv").write_text(
                "sample\tsource\tsprite\tprovider\tstitched\n"
                "art:wall\tquad\tart:block/wall\tfile/art.zip\ttrue\n"
                "art:wall\tquad\tart:block/corner\tmod/art\ttrue\n"
                "art:wall\tquad\tminecraft:missingno\tunresolved\ttrue\n"
                "art:wall\tquad\tmod:block/frame\tmod/mod\ttrue\n"
                "art:tank\tstill\tart:block/steam\tfile/art.zip\tfalse\n"
                "art:tank\toverlay\tminecraft:block/water_overlay\tvanilla\ttrue\n"
                "art:entity\tno_quads\t-\t-\t-\n"
                "scene-0.png\tcached_world\tart:entity/base\tmod/art\t-\n"
            )
            self.assertEqual([entry["status"] for entry in world(run)], [
                "selected", "fallback", "missing_sprite", "dependency", "not_stitched", "vanilla", "no_quads",
                "fallback", "no_evidence"
            ])

    def test_inventory(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "client/probe/resources.tsv"
            path.parent.mkdir(parents=True)
            path.write_text(
                "id\tprovider\twidth\theight\tatlas\n"
                "art:textures/gui/menu.png\tfile/art.zip\t64\t64\tfalse\n"
                "art:textures/block/wall.png\tmissing\t0\t0\t-\n"
                "art:textures/item/other.png\tfile/override.zip\t64\t64\ttrue\n"
            )
            rows = list(inventory(path))
            self.assertEqual([entry["status"] for entry in rows], ["selected", "missing", "fallback"])
            self.assertEqual(rows[0]["sprite"], "art:gui/menu")


if __name__ == "__main__":
    unittest.main()
