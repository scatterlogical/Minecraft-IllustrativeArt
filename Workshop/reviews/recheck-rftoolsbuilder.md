# RFTools Builder 7.0.8

I inspected the 38 paths, 26 state files, 38 models and the builder, scanner, mover and shield code.
Compared both production sizes to the originals and the BDcraft glass, beacon, lamp, glowstone, iron
and redstone references. I checked 32 model projections, including page and status panel rotations.
Moved the four page numbers away from the controls. The black board remains black for MoverRenderer
to draw on. The support previews retain their original cyan, yellow and red opacities. Both ZIPs
verified and all 24 other texture entries remained byte-identical per size.

ShieldTexture selects shield or shieldstripes. The numbered shieldtest sheets have no confirmed live
binding. ShieldingTileEntity uses the parity of X and Z on top and bottom and the parity of X+Z and Y
on the sides. ShieldBakedModel and McJtyLib exchange the UV axes on the bottom quad. I kept the moving
marks away from the selector boundaries and wrapped the continuous field. The first rain pass made a
bright patch where strokes crossed. Grouping opacity brought the peak back within the original 85/255.
The revised patterns were inspected as tinted walls and sequences, including their wraparound.

Run rfshields.py with the Builder JAR and out/rftoolsbuilder/dist. Both sizes passed all 236 shield
frames for selector edges and transparency, animation metadata and the full and transparent solid
maps. Use shield-walls.cjs with a png/128 or png/64 tree and an output PNG for three phases per mode.
The ten projector frames were inspected separately. These offline checks exclude live mimic selection,
mover text, in-game transparency sorting, player-selected colours and shaders.
