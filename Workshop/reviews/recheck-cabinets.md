# Storage Delight recheck

I checked the 26.09.17-1.21-neoforge JAR's cabinet and drawer classes, opener state, facing rotations,
cube parent and pantry UVs. I compared original sprites and vanilla BDcraft planks, trapdoors, barrels,
bookshelves, glass and six stone finishes. All 398 faces now use independent drawings. The closed
glass cabinets show the vessels inside an opaque pane. Books stay on the right of the hinged shelf
and below the top drawer. Only the upper left of the small drawers opens.

I inspected native sheets at 128x and 64x, compared open and closed pairs, and checked the pantry
and counter assemblies. I added slats to narrow bamboo and spruce doors, moved the dark oak pulls
clear of the sill, corrected the corners on double glazing and clipped a reflection that extended below
the single pane. I rechecked those faces. The pantry uses continuous static 128 by 256 and 64 by 128
drawings. The pinned blockstate references an absent `oak_pantry_cabinet_open` model. I could only
verify the closed pantry. I did not test in Minecraft.

The workshop checks constrain moving regions. Run
`python Workshop/reviews/check_cabinets.py <render-directory> <mods-directory> --proof <output-directory>`
for the 154 paired model checks, pantry dimensions and exact agreement across 66 stone lips on
closed, open and side faces at both sizes.
