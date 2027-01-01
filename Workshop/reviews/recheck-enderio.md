# Ender IO 8.2.12-beta

## Sources and findings

Reviewed the pinned JAR and its nested modules, including seven extra conduit sprites. Traced 825
state files and 194 block models, including 36 composites, 12 painted models and three Athena banks.
Read the conduit bundle and quad transformers, IO overlays, bank bar and display rendering, tank,
anchor, Enderface and fluid selection code. Checked the 714 Athena glass definitions, shared glass
and bank quadrants, and the vanilla model overrides. The two transparent glass interiors stay native.
The ATM inventory records 41 matches overall but none of the 192 block sprites in either size.
I could not test ATM's models or live resource priority from an inventory. Keep Illustrated above ATM.

The state and item for `block_detector` both request `enderio:block/block_detector`. The model is
absent. The state generator expects an existing model. Copying observer properties does not supply
one, and I found no dynamic registration, alternate binding or nested model. I left that stock gap
alone. The apparently unused `mob_generator_front` also requests a missing
`stirling_generator_front_off` on 25 UVs. I kept both dish sprites despite finding no selector.
I omitted the orphan `smelter_front_active.png.mcmeta` with no corresponding sprite.

## Drawing and visual checks

Compared stock and previous art with PureBDcraft metals, furnace, fire, glass, ladder and fluid
examples. Replaced the old block tables and faces with shared steel, straps, fasteners, glass,
brickwork and fluid components. The ladder now fills the three-rung vanilla pack's fractional clamp
and upright crops. Its flat appearance differs from the stock four-rung sprite. The capacitor end bar
continues through the centre because the renderer samples both halves. Non-block drawing inputs
retained their original digest.

Inspected all 190 designs at both production resolutions, compared 12 stock and generated model
views and all 16 conduit cross assemblies, and checked powered pairs, bars, ladder, joined door,
IO overlays, charge levels, repeated materials and connected walls. Sampled animation sequences
visually and tested every stored frame. Early passes exposed incorrectly scaled sheets and filled
channel windows. Corrected those, Enderface opacity, staggered ME lights, box panels, clipped
display edges and end steel's dwell and frame opacity. Redrew the harsh flame tips. A wall probe
caught interrupted reflections across capacitor banks. Extended them over both edges and added
a diagonal seam test. Reinspected the affected designs. The final rerender changed only those
15 bank sprites in each archive.

## Production evidence

The route audit found no rejected drawing dependencies. Standalone production packaged 627
illustrated paths per size. The ordinary UV test found no lost regions among 253 solid crops.
The five partial crops are four arrows with matching stock bounds and the hollow core's matching
80-by-80 and 40-by-40 openings. The pack check passed 309 populated UVs, 27 reference UVs from
11 parent substitutions, 96 rotated state selections, all 47 distinct connected arrangements
for each of five materials, and 851 frames in 33 matching timelines. Hashes cover sorted block
resource paths, a NUL separator and packaged bytes, including animation metadata.

| Size | SHA-256 |
| --- | --- |
| 128x | `e636048f4d565d817f4739dfebcee1d3c9e47107907c3e67017847cd9317517f` |
| 64x | `bd8f63524abd5596adaca2f8742fac974fe079896dc2b2e5561be18191deb627` |

Run from the repository root with the pinned JAR and PureBDcraft 128x MC121 ZIP.

```sh
python Workshop/produce.py enderio --standalone-only
node Workshop/reviews/routes.cjs enderio
python Workshop/reviews/check_uv.py enderio "$JAR" out/enderio/dist/*zip
python Workshop/reviews/check_enderio.py "$JAR" --vanilla "$VANILLA" --evidence "$FOLDER"
```

Offline projections omit external materials and oblique geometry. I did not run Minecraft, exhaust
mixed conduit bundles or verify live paint, tint, contents, emissive layers or translucent sorting.
