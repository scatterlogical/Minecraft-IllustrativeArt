# Extreme Reactors 2.4.28 (bigreactors)

The pinned 1.21.1 JAR has 288 block textures. Shared recipes draw 287 and the verified transparent
renderer pass remains native. I removed the block layouts and direct block entries and kept the 29 other
paths intact, including the separate fuel fluids and charging GUI. Their serialized drawing and table
inputs matched before and after the migration.

## Sources and construction

I inspected the stock sprites, 99 blockstate files and 391 block models, and checked the mod's client
builders and renderers. I compared local BDcraft metal blocks, ores, stone, glass, iron bars, lamps,
pistons, furnaces and dispensers. The build uses shared rock, ore, granular, metal, instrument and sheet
helpers plus a new connected glass component. No reference images or old block drawing inputs are needed.

- ModelTransformers selects glass from six neighbouring blocks and casing variants from exposed faces.
  The JAR uses 154 casing and 60 glass models. The six glass families each have eleven edge masks.
  The shared component leaves joined edges open, retains the corner clips, and puts hazard stripes on
  reactor rims. The model supplies rotations. These are individual faces without a Fusion sheet.
- The device and IO builders select separate input, output, connection and operating states. Cold and
  hot use opposite colours on reactors and turbines. The drawings keep those differences, distinguish
  active and passive connections and mark Mekanism ports in purple.
- ReactorFuelRodModel draws the live fuel and waste separately. Both fuel rod tiers retain the exact
  openings for this layer. FluidizerControllerEntityRenderer supplies the live tank. TurbineRotorModelBuilder
  and RotorBearingEntityRenderer reuse the shaft and blade models for moving rotor sections.
  Two horizontal rod textures and two assembled plating textures have no direct block model binding.
  I retained all four. Glass references are 32-pixel single faces and render at one tile per face.

## Visual review and corrections

I inspected all 287 production images at both native output sizes beside the original sprites, plus all
76 animation cells, seven assembled casing walls and six simulated 3 by 3 glass fields. The reactor fields
included sample tinted fuel behind the rod masks. I reviewed UV crops and both rotor blade orientations
at model proportions. In the first pass, diagonal highlights on smooth shells ended abruptly and the
reactor corner stiffeners had offset rivets. I continued the reflections across tile edges and aligned
the fasteners. The blade models stretch the first two UV units over most of the vane. This magnified a
dark line where the two bevels crossed. I adjusted the intersection and rechecked the blade crops, walls
and affected faces at both sizes.

## Verification and limits

The full Inkscape render and workshop verifier passed all 316 non-native paths at both sizes.
Run `python Workshop/reviews/check_bigreactors.py OUTPUT PINNED_JARS` against the PNG tree and catalog.
Both sizes passed the stock inventory and hash check, 66 glass edge and corner tests, six rod masks,
48 model UV rectangles, 44 state pairs, port colours, 17 exact playback timelines and 76 distinct cells
within their respective strips. Charge bars and controller lights stayed within their intended regions.
Ordered block path and PNG hashes from the production run were

- 128x `32356ac2c070a05a807abfb40ad5478eb1a942c921eaec8357da553144accea1`
- 64x `938f01639019eafb130d3c85d86169bda6eb139ffe4bd3c03b0bbecfd38fccde`

The checks cover local model geometry and simulated assemblies. I did not run a client. Live neighbour
selection, external model-library transforms, rotor motion, tint, fluid levels and timing remain untested.
