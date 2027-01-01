# Mekanism Generators recheck

I checked the 10.7.19.85 JAR's states, composites and UV islands, including the split solar sheets,
the bio generator's glass pass and the heat generator's active inserts. The bio generator renderer
adds fuel separately. The fuel assembly baked model adds the reactor glow over four bands of rods.
I compared the source sprites with vanilla BDcraft iron, copper, glass, lamps, daylight detector
and blast furnace materials.

I inspected all 34 faces and 18 connected sheets at 128x and 64x and assembled four connected walls.
I corrected a solid centre in the laser matrix to leave the four-unit aperture clear, made the rotor
stripes periodic, and changed the condenser louvres to keep one pitch through joined panels. The
revised views keep those openings and joins. I did not run Minecraft or test the CTM mod in a client.

The workshop checks passed. Run
`python Workshop/reviews/check_mek.py <render-directory> <mods-directory> --pack MekanismGenerators --proof <directory>`
to compare route coverage, aspect ratios, metadata and 18 external references with the JAR and render
the flat assemblies. All 52 opacity masks matched the original at a threshold of 128 at both sizes.
