# More Mekanism Machines recheck

I checked 1.4.1's blockstates, model parents, OBJ screen materials, factory lamp slots and animation
metadata. I compared the original sprites with vanilla BDcraft iron, copper, ores, glass, lamps,
pistons, furnaces and plants. The new artwork shares Mekanism's casing, tool heads and tier colours.
Occupied rectangles in the UV data control clipping and opacity only.

ModelLargeWindGenerator and ModelSolarHeatGenerator bind PNGs under assets/mekmm/render. Their
three OBJ quads use screen sprites. The similarly named block templates miss 48 sampled wind
pixels and differ on 7,915 sampled solar pixels in the box comparison. I used each Java binding
as the sole opacity reference for its machine. The mixer rod, wireless links and energy effects
are separate draws.

I inspected the 212 rendered paths at 128x and 64x, including occupied areas of the large model
sheets, all 71 stored animation frames, overlaid doll heads and the 16 pairs of factory lamp
openings. I corrected the press return stroke, lathe travel and a hat covering the author's eyes.
I also shortened the tank stripe pitch and replaced a thin placeholder shoot with a cluster of
leaves reaching the planter base. I reinspected the revised views.

Workshop generation and recipe checks passed. To repeat the checks with native PNGs run
`python Workshop/reviews/check_mekmm.py <render> <mods> --mekanism <mekanism-render> --proof <folder>`.
The 13 animation timelines match the JAR. At an alpha threshold of 128, 211 of 212 footprints
matched at 128x and 205 at 64x. The new leaf silhouette stays within the crossed quads. At 64x
six command screens have a half-covered bleed row below their sampled region. The light proof
shows separate UV panels, including the offset upper modules. It is not a projection of the full
models. I did not playtest the client, rotating assemblies, dynamic contents or render aliases.

The production Inkscape builds also passed the mask and lamp tests. I checked both live PNG bindings in
the actual pack ZIPs and in isolated combined builds at each size. The packer writes these aliases and
validates them against their two canonical drawings. They are two additional ZIP members, not separate
recipes. The register uses the live render path for original comparison and hashes the delivered copy.
The test suite also rejects swapped and missing bindings. Live motion is still untested.
