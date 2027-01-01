# Simply Light 1.5.3+1.21.1-b4

I traced SLBlocks and LampBlock through the normal and inverted registrations. The default and
neighbour signal choose ON. Both blockstates select the same two models. I checked the separate
wall and vertical fixture bindings, multipart edge strips, post sections, rod caps and both
children of the composite bulb. The 160 JSON state files lead to 162 distinct top-level models.
The original glow.png remains available but none of those faces binds it. The translucent
child actually uses a 2 by 2 patch of omni at (0,11).

I compared the original sheets with the PureBDcraft redstone lamp pair and sea lantern.
The shared diffuser uses a subdued pentagonal reflection and a broad highlight inside the
housing. A separate thin rail leaves the panel face more open than the slab. Both share a
side sheet with the upper eight rows for the slab and the next four for the panel. All 150
paths now have dedicated recipes. I removed the redundant old block art and layout tables.

The first rod cap had cut corners. Filling the substrate under the lens restored the whole
sample. The first wall sides, bulb sides and end faces each borrowed part of a larger lens.
I split them at the model UV boundaries and compared all 447 distinct texture and UV pairs
with stock at both sizes. The small faces now have complete highlights. The black lamp stays
dark when lit, as in the original, and all 16 lit centres exceed twice the unlit luminance.

I inspected the 33 connected sheets at 128x. At both sizes I verified the metadata, dimensions,
shared centre, and open and framed edge spans for all four tile contexts. Every alpha sample
matches the original within one level, including white glow at 64 and dyed glow at 111.
The two GUI files and pack metadata match the previous build byte for byte.

    python Workshop/reviews/check_simplylight.py PINNED_JAR PREVIOUS_DIST PROOF_DIRECTORY

Run from the repository root after building Simply Light. Proof pages put stock on the left of
each pair. They show model crops, not lighting or rotated 3D assemblies. Runtime neighbour
selection, translucent sorting, shader bloom and interaction were not tested in Minecraft.

- 128x ZIP SHA-256 b55881dd924b5361874b4fbc98bca2e0bb3748b3567e9717f90b7f87e61a7765
- 64x ZIP SHA-256 969d0b13f011302b78c7f58dd115eb6a938c434be0402d0e78f4643cc18f14f0
