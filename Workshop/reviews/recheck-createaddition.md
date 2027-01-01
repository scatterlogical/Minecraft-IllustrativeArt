# Create Crafts & Additions 1.7.2, NeoForge 1.21.1

I replaced all 75 block drawings with dedicated compositions using the shared material and fitting library.
The pinned JAR supplied every original. I found no competing texture in the supplied inventory. I compared the
source sprites and both export sizes with the supplied BDcraft copper, iron, lamp, observer, cake and kelp.
I checked CABlocks, the 25 blockstate files, their parents, CAPartials, the block entity renderers and visuals,
and the connected texture behaviour against Create 6.0.10.

The previous conversion had lost the pump bellows and some connected layouts, and treated the servo item face
like a plain casing. I fitted the two moving bellows, paired winding faces and insulator contacts to their model
crops. After the first visual pass I inset the small arrows, removed a clipped contact on the old redstone base,
widened the accumulator braces, aligned the adhesive to Create's bearing and moved the motor trim inside its
10 by 10 crop. I reduced the Tesla coil turn count and varied the forks of the discharge. I rechecked those
models, the biomass pallet and the winding and casing repeats.

Both standalone packs passed the standard 127-image checks. I checked the 75 PNGs against the proof rasters,
68 unchanged mask footprints, all 10 connected sheets and all 18 frames across three animation strips.
I reviewed 98 comparisons of source, 128x and 64x on the same models. These included all seven stages of each
cake, girder mounts, lit and unlit interfaces at three extensions, three meter positions on each of three accumulator
sizes, and both wall and upright Tesla coils through all eight live frames. The six empty slots of each modular
top sheet belong to non-square footprints. I kept them empty.

These are offline checks. The projections use standard cube geometry for cube_all, sample moving parts in
fixed poses and resolve the pump's bare side reference as slot 0. The hidden end caps use missing textures
in the JAR. I found no visible missing cap at the tested scales. The old electric motor points at an absent
brass storage texture. I found no active use of that model or of several historical assets including the
overcharged casing. I did not test live Flywheel, lighting, mipmaps, connection selection or interpolation.

Run `python Workshop/reviews/check_createaddition.py PINNED_JARS OUTPUT PROOFS` on the standalone packs
in OUTPUT/dist. For projections use `node Workshop/reviews/createaddition-models.cjs ASSETS OUTPUT PROOFS`.
Supply extracted assets from both pinned mods and both raster trees in OUTPUT/png. Include the same
minecraft smooth stone reference in all three trees. Ordered block PNG fingerprints follow.

- 128x `a2359df84ba135d7b60011a7f1f3cfe67f5faaf3f77c73e7be3d9013ee112010`
- 64x `72e429075048f6b7a34fe2a2655b1fb7035a50add22809010684a7f58d260886`

A later clean production export caught repeated clip IDs where the Tesla spindle was drawn through
four adjoining rectangles. Switched the centre bore to one mask. Rebuilt both sizes, inspected the
two coil sheets and reran the checker. All ZIP members matched the reviewed output byte for byte.
