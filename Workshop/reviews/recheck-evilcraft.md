# EvilCraft 1.2.99

I compared the 81 block maps and five placed renderer sheets with the pinned NeoForge jar and PureBDcraft MC121
materials. The chest atlas also carries the purifier's book. The portal selects four cells on the first row by
progress, with its own colour and scale. The closure box uses separate lid geometry and a crystal beam. I followed
those renderers, both tank fill paths, the chalice's tinted gem quads, the fluids and the machine state bindings.

I redrew the masonry, woods, liquids and machines as shared components. The chest designs use the same moving lid
and latch net at two scales. The purifier follows the supplied cauldron parent. The reference torch parents would
sample outside the held gem silhouette, so only the two EvilCraft placed models redirect the cap and grip UVs.
The first review caught timber chips extending into the colossal chest fittings. I clipped the boards, strengthened
the rim detail, rounded the stains, revised the book glyphs and portal transparency and restored portal blur.

I inspected the final 128x and 64x maps and animation sheets at native size. I also compared assembled machines,
torch poses, the closure box, chest motion, chalice tints, fill levels, rotated stains and repeated courses.
Both production ZIPs passed the source checks covering 52 state files, 286 local model references, 203 UV regions
including the stock torch comparison, all ten playback definitions and the chest atlas masks. The other 139
texture entries were unchanged.

Run `python Workshop/reviews/check_evilcraft.py out/evilcraft MODS PUREBDCRAFT_ZIP --proof CHECKS` after packaging.
The views reconstruct vanilla cubes and chest poses. Coplanar pixels at the closed chest joint can alternate in
the projection. I did not run the client, simulate shader blending, animate the book or beam in world, or project
every stair and fence. I found no current caller for the large door, spare edge and inventory overlays or opaque
leaves. I inspected them as loose maps.
