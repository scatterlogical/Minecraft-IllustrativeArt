# Final 18 block packs

These are the packs with a stock footprints.json alongside the block recipe at this checkpoint.
Use the per-pack recheck reports for inputs, visual corrections, model references and limitations.
These results supersede earlier exports of those packs.

From the repository root, with the previous standalone builds from 7ce3ca7 in ../prior-art/out
and both new standalone sizes in out, run the following with Pillow and the workshop dependencies.

```sh
python Workshop/reviews/verify-placed.py ../prior-art/out out /tmp/placed-previews
```

The comparison covered 1,437 paths at both sizes in 36 ZIPs. It checked inventory, unchanged
unrelated files, the five additional metro door bindings, frame proportions, scaling between
resolutions, occupied and empty frames, metadata, playback indices and positive durations.
All 75 animated paths (929 stored frames per size) with multiple selected frames showed variation.
The previews assemble six rectangle sheets and five omnidirectional sheets at each resolution.
The latter also check the occupancy of all 47 used slots and the unused slots.

The separate UV runs in the reports covered 2,716 blockstate files and 5,956 model files.
Of 7,304 solid regions checked, none lost coverage. This excludes partial or subpixel regions,
unresolved models and dynamic renderer behaviour. The checks do not simulate live playback,
lighting, tint, fluid levels, moving contraptions or multiplayer. The Create Submarine input
lacks two rockcutting wheel models. The powered Aeronautics burner preview lacks external fire.
