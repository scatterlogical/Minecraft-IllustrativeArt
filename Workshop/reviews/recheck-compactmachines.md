# Compact Machines 7.0.81

I checked Machines, Rooms, MachineClientEvents, MachineColors, the four states and both
item parents. Both machines use the same three full-face cutouts. The border has no tint.
Index zero takes a component or attachment colour with white fallback and block light 2.
Index one leaves the green opening unchanged. Both walls use one cube texture.
I compared the stock layers to the iron, netherite, lodestone and piston references.

The first wall read like nine embossed pixels. I replaced them with a continuous sheet,
thin divisions, a recessed centre and light crossing the joints. I checked a two-by-two wall,
six example tints, the separate frame, all tunnel assemblies, upgrades and bench sheets at
both sizes. The six-direction overlays keep the original active positions, including the
upper-left and lower-left selectors for up and down. The stock masks match at the cutout
threshold. Near-opaque upgrade edges are solid. No other archive members changed.

Only wall and the three machine layers are bound by the local block models. I retained the
other 17 paths without assuming they appear in play. The ordinary UV checker counted no
explicit UV rectangles. The dedicated check covers all six faces and requires no gaps after
composition. It does not emulate lighting, fog, optional shaders or a running client.

    python Workshop/reviews/check_compactmachines.py PINNED_JAR PREVIOUS_DIST PROOF_DIRECTORY

- 128x ZIP SHA-256 776e8d181ea8447096b8d5b64c2cd163d1b0bd62fdcacfad18e06b52f6e69aa8
- 64x ZIP SHA-256 de4ae6b1a83e66caf9837bb0dae573ff102f3f04d52a2de388ce43873d7f4df2
