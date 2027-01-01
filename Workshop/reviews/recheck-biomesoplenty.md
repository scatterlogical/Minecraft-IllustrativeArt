# Biomes O' Plenty 21.1.0.14

All 385 selected block paths have dedicated compositions. The BOP JAR supplies 335 originals and
Steam 'n' Rails 0.2.1 supplies 50 compatibility sheets in this namespace. No extra paths from donor
packs were added. Removed competing stored block art. The 283 generated non-block inputs retained
the same digest and the two native trim palettes stayed native.

## Inspection and corrections

- Checked the pinned mod's 429 blockstates and 784 block models. Followed ModClient, ModFluidTypes,
  AnomalyRenderer, the huge lily pad quarters and the growing grass. Checked the 450 compatibility
  models and their 45 Create 6.0.10 and Railways parents, including OBJ material slots and flipped V.
  Reused the Railways shared sleeper and rail drawings with the corresponding BOP heartwood palette.
- Compared the original sprites to vanilla PureBDcraft 128x timber, doors, leaves, cross plants, vines,
  lily pad, grass, dirt, sand, calcite, mushrooms, crystals, fluids and rails. Inspected both output
  sizes in design sheets, joined plants and doors, repeated terrain, tinted overlays and upward
  projections of straight, crossing and portal track. Reviewed all animation frames, using one
  repeating quadrant for the 32-unit flow fields.
- The first canopy was too dense, the flowering crowns and lavender spikes too sparse. Adjusted the
  foliage scale and branches, enlarged the flower clusters, reinforced the dead-wood door, removed
  remaining bark from stripped ends and attached the lumaloop curls. Corrected the short null plant,
  the alternate barley bases and a glowworm bead that widened the 64x strand join. Re-rendered and
  checked the revisions.
- Origin grass is untinted with a separate snowy side. Mossy black sand uses a tinted top and side
  overlay, and allows all four rotations. Its edge crystals and the dune, salt and brimstone edges
  were checked against all quarter turns. Rainbow birch uses vanilla birch plus position and snow tint
  in the world. Its BOP rainbow sprite is an inventory model texture. The black and magenta null
  checker is deliberate. Blood keeps alpha 200, jelly 64 and magic glazing 102 and 163.

## Checks and limits

Run `python Workshop/reviews/check_biomesoplenty.py <render-folder> <jar-folder> --evidence <folder>`.
Both sizes passed the workshop verifier, 385 source-size and alpha checks, 12 original timelines
with 153 stored frames, flowerbed slots, UV islands, selected plant joins and 710 distinct track
UV rectangles. The checker compares track alpha at source-pixel centres inside the sampled regions.
The shared rail drawings omit an isolated standard-sheet pixel and a portal margin outside those regions.
Organic contours are redrawn and intentionally differ from the coarse source silhouettes.
Both production archives passed, including the 283 non-block files at each size, byte-identical to the baseline.
The fingerprints cover the ordered block names, exported PNGs and animation metadata.

| Size | SHA-256 |
| --- | --- |
| 128x | `a6ab5a8be29a1de0995799d3d50b6a5a40245c2ef0fe83682b1e006d7c3e1d92` |
| 64x | `eb90835063389c19c83fdfb11e230508c5af5a4fa380030cfc39e31fa94106f3` |

No client playtest. The projections and sample tints cannot confirm live biome gradients, the
anomaly's dynamically selected replacement block, shader blending, moving fluids or all track slopes.

The digests include the [shared rail fastening recheck](recheck-track-compat.md).

These hashes include the [mount and solid face corrections](recheck-track-uv.md).
