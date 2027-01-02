# FramedBlocks 10.6.3 | 24 sprites

Checked the JAR and its generated overlay geometry for the marked plate, cube, target and both
button sizes. The button marks sit on the actual front and narrow or wide side UVs, including
the transposed contacts. Kept target greyscale for tint 1024. Compared vanilla pack oak, torches,
target and stonecutter. The torch sprites are particle bindings on the inspected torch models.
The framing saw keeps vanilla stone and blade visible through the timber and slotted top.

Compared the two frame cubes, reinforcement, saw, single and joined double locks, and three
hanging sign arrangements with stock at both sizes. Replaced the first flat chain highlights
with links and connected the suspension. Restored solid backing under the lock bevels after
seven cropped regions lost corner coverage. The two half locks now meet at one keyhole.
Inspected all 24 sheets including alternate frame, off and lit torches and marker positions.

Both ZIPs differ only on those PNGs. Across 236 state files and 100 models the final UV scan
reported no lost regions. Six unbound template slots and one external dependency are outside
that result. The probes use static models and vanilla pack materials. Runtime camouflage,
overlay tint and placement behaviour were not tested in a client.

163a32e8641e00dcd55c8f4df0c8b4e0e9549ee850c0358bed96e7f277cf871c  out/framedblocks/dist/Illustrated-framedblocks-128x.zip
9028f7cad5feea0f2d19942e748e21aa7ccd5850d6430edd098190a4b66cd1e0  out/framedblocks/dist/Illustrated-framedblocks-64x.zip
