# Productive Bees recheck

The 1.21.1-13.14.0 JAR supplies 679 illustrated block paths and an intentional blank, `block/empty`,
which stays native. I checked the blockstates, model parents, texture slots, UVs, client colour handlers
and bottler and centrifuge renderers. The latter add the bottle and combs separately. The running
centrifuge samples the upper-left 12 by 12 units of its wheel, while idle uses the vanilla stone.
I compared the source sprites with vanilla BDcraft beehive, nest, comb, logs, stone, sand, snow,
glass, dispenser, barrel and grindstone materials.

I checked all 679 designs at native 128x and 64x, including the honey and wheel animation frames.
The first render had flat coffer centres, end pins on the wrong edges, and an egg entrance below
its model crop. I restored the grain inside the panels, moved the pins and entrance, corrected the
log grain direction and changed repeating nest and wax cells to even row counts. Still honey now
swirls separately from the flowing bands. I rechecked the changes and inspected six simulated wood
tints with paired fronts, hardware and honey, a four-tile comb repeat and the generator states.

Workshop raster and state checks passed. Run
`python Workshop/reviews/check_bees.py <render-directory> <mods-directory> --proof <output-directory>`
to repeat the wheel footprint, material opacity, tint neutrality and three animation checks and create
the flat assemblies. The source's repeated wheel indices and nonstandard `framerate` field are preserved.
I did not test placement, fluid playback, modded wood colours or block entity rendering in Minecraft.
