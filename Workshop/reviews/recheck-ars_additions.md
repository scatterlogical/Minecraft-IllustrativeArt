# Ars Additions 21.3.0

Moved Ars Nouveau's approved sourcestone recipe into BlockGenerators and composed the fracture paths
on those exact bonds. Rebuilt Ars Nouveau from 70825e2 and the new dependency. Both ZIP hashes match.
Compared with vanilla chain, lanterns, cracked bricks, iron door and spawner. Inspected all 30 sheets
at both sizes including stacked door halves, three lantern frames and assembled standing/hanging models.
MagelightLanternTile emits coloured particles in the open centre. Kept that void and backed the bevels
to close corner holes. Brought the four spawner studs forward and clipped the upper door grain.

Checked all 12 ender jar fill variants with the original and rebuilt Ars Nouveau fluid, using the
models' own elements and an empty cube_all parent stub. Restored contrasting dark feet and lid edges.
Followed WarpNexusRenderer to the Geo model. nexus.cjs samples spin and closed poses offline.
The first render exposed stray stone over gold. Clipped the insets and rechecked all five views.
Both 64-unit sheets use native occupancy for UV clipping. No live particles or controller playback.
34 state files, 90 models, zero lost regions. Four animation loops checked. Only 30 PNGs changed per ZIP.

8a49c970bae21505dd9638f3ae8da622eb84a43561cc738a3b450e506d133961  out/ars_additions/dist/Illustrated-ars_additions-128x.zip
aee5ad5ee913fd921996d2d7df9041fc3427d241c3100bb7ca65f5a8b5411145  out/ars_additions/dist/Illustrated-ars_additions-64x.zip
