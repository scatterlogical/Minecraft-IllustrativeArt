import hashlib
import json
from pathlib import Path
import tempfile
from types import SimpleNamespace
import unittest

from compare_world import compare_layers, expected_hashes, mod_hashes, provider_status, select
from run_world import HERE, add_exercises, pages, set_sample_counts, verify


class WorldComparison(unittest.TestCase):
    def test_extended_pages(self):
        plan = {"blocks": ["test:tank@test:steam", "a:b", "c:d", "e:f", "g:h"],
                "exercises": [["front=test:hat,-,test:legs", "entity=forest:boar"], ["grid=a:b"]]}
        result = pages(plan)
        self.assertEqual([len(row) for row in result], [4, 1, 2, 1])
        for subject in ["custom=bad", "entity=no_namespace", "front=a:b,-,-,-,-,-,-", "entity=test:mob xyz"]:
            with self.assertRaises(ValueError):
                pages({"blocks": [], "exercises": [[subject]]})
        with self.assertRaises(ValueError):
            pages({"blocks": ["test:wall"] * 189})

    def test_exercise_expansion(self):
        jobs = json.loads((HERE / "scenes.json").read_text())
        add_exercises(jobs)
        subjects = [sample for job in jobs.values() for row in pages(job) for sample in row if "=" in sample]
        self.assertEqual(len(set(subjects)), len(subjects))
        self.assertIn("entity=twilightforest:deer", subjects)
        equipment = [subject for subject in subjects if subject.startswith(("front=", "back="))]
        for subject in equipment:
            for item in subject.split("=", 1)[1].split(","):
                self.assertIn(":", item)

    def test_capture_scene_and_slot(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            output = root / "world-probe"
            output.mkdir()
            (output / "complete.txt").touch()
            (output / "index.tsv").write_text(
                "image\tslot\trequested\tobserved\tfluid\nscene-1.png\t0\ta:b\ta:b\tminecraft:empty\n")
            with self.assertRaisesRegex(ValueError, "scene or slot"):
                verify(root, {"blocks": ["a:b"]}, 1)

    def test_mod_set(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            folder = root / "mods"
            folder.mkdir()
            (folder / "world-probe.jar").write_bytes(b"code")
            (folder / "mod.jar").write_bytes(b"one")
            job = {"mods": ["mod.jar"]}
            self.assertEqual(mod_hashes(root, job), {"mod.jar": hashlib.sha256(b"one").hexdigest()})
            (folder / "extra.jar").touch()
            with self.assertRaisesRegex(ValueError, "Unexpected mod set"):
                mod_hashes(root, job)

    def test_sample_groups(self):
        jobs = {"spells": {}, "storage": {}}
        args = SimpleNamespace(samples=3, sample_groups=["spells"])
        set_sample_counts(args, jobs)
        self.assertEqual(jobs, {"spells": {"samples": 3}, "storage": {}})
        args.sample_groups = ["misspelled"]
        with self.assertRaisesRegex(ValueError, "Unknown sample groups"):
            set_sample_counts(args, jobs)

    def test_compare_layers(self):
        prior = {("default", "example:before", "solid", "minecraft:missingno"),
                 ("placed", "example:normal", "solid", "example:block/normal")}
        fresh = {("default", "example:before", "solid", "minecraft:missingno"),
                 ("placed", "example:normal", "no_quads", "-"),
                 ("default", "example:after", "solid", "minecraft:missingno")}
        issues = sorted(row[0] for row in compare_layers(prior, fresh))
        self.assertEqual(issues, ["new_empty_model", "new_missing_sprite", "stock_missing_sprite"])

    def test_unexpected_provider(self):
        row = {"sprite": "chisel:block/edge", "provider": "mod/chisel", "source": "quad", "stitched": "true"}
        entries = {"chisel": {"assets/chisel/textures/block/edge.png"}}
        self.assertEqual(provider_status(row, entries), "unexpected_provider")
        row["sprite"] = "chisel:block/edge_sub_texture_2"
        self.assertEqual(provider_status(row, entries), "native_resource")
        row["provider"] = "unresolved"
        self.assertEqual(provider_status(row, entries), "generated_sprite")
        row["stitched"] = "false"
        self.assertEqual(provider_status(row, entries), "not_stitched")

    def test_exact_release_required(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            archive = root / "64x/Illustrated-stone-64x.zip"
            archive.parent.mkdir()
            archive.write_bytes(b"v1")
            hashes = expected_hashes(root, "64x", ["stone"])
            self.assertEqual(hashes, {archive.name: hashlib.sha256(b"v1").hexdigest()})
            run = root / "pack"
            folder = run / "walls"
            output = folder / "world-probe"
            output.mkdir(parents=True)
            job = {"targets": ["stone"], "blocks": ["stone:mud"]}
            (run / "plan.json").write_text(json.dumps({"walls": job}))
            (folder / "archives.json").write_text(json.dumps(hashes))
            (folder / "required.txt").write_text("stone")
            (folder / "pages.txt").write_text("stone:mud")
            (output / "packs.txt").write_text("file/stone.zip")
            for name in ["complete.txt", "layers.tsv", "providers.tsv"]:
                (output / name).touch()
            self.assertEqual(select([run], "walls", job, hashes), folder)
            with self.assertRaises(ValueError):
                select([run], "walls", job, {})
            with self.assertRaises(ValueError):
                select([run], "walls", job, {archive.name: "different"})
            (output / "packs.txt").write_text("file/stone.zip\nfile/extra.zip")
            with self.assertRaises(ValueError):
                select([run], "walls", job, hashes)
            (output / "packs.txt").write_text("file/stone.zip")
            (output / "complete.txt").unlink()
            with self.assertRaises(ValueError):
                select([run], "walls", job, hashes)


if __name__ == "__main__":
    unittest.main()
