# Just Dire Things 1.5.7

I traced the 68 blockstates and 91 models. I read ClientSetup, the goo block renderers,
GooPatternBlock, the machine renderers and the portal entity sampler. I compared the source
sheets with the vanilla pack's copper, iron, gem, coal, raw gold, amethyst, farmland, piston,
dispenser, dropper, water and furnace families. The receivers sample separate animated strips.
Raw ores are six small cuboids. I drew facets for their specific UVs. The gate has an intentionally
empty block sprite. EclipseGateRenderer draws the geometry. PortalEntityRender directly binds
the portal shader texture. I found no live client sampler for the ten loose misc/goorender files.

I checked 48 projections in each of the source, 128x and 64x trees. I tried rebuilt receiver
models to deal with 29 unresolved #missing faces. A magenta probe showed none in any of the
18 stock receiver views. I discarded the replacement models and remapped the drawings to the
original islands, retaining the collector vane angles and all item transforms. The first
remap left clipped corners on metal strips. I backed them with solid metal and rechecked.

I reviewed the sprite sheets, goo growth, crystal stages, two-tier devices, receiver lights and
sensor sweeps. I reduced excess rivets and replaced the horizontal bubbling goo with sloping
currents. I fixed the roller repeating halfway through its ten frames and moved the scanner
light from the painted stripe to the actual three-position indicator. I checked the new strips
again. The goo faces accumulate over twelve model stages. The last two share the same full mask.
The four soil tiers retain their clumps and darken only at moisture seven.

Both Inkscape exports passed check_dire.py, including 130 paths, 155 stored animation cells,
source playback and repeated frame positions, 180/255 neutral fluid alpha, wet soil, technical
blanks and cumulative spread. Each had 275 opaque UV regions with no losses and six partial
or subpixel regions excluded from that assertion. All 368 unrelated texture entries per size
were byte-identical. Reproduce the poses with dire-models.cjs on the JAR assets and then the
same tree overlaid with each ZIP. The projections approximate standard cube parents and inspect
the declared X and Y rotations. They exclude client shaders, custom passes, item displays,
world lighting and live interpolation. No client session was run.
