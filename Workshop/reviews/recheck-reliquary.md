# Reliquary 2.0.81.1579

Compared all 14 sheets in both exports with the mod and PureBDcraft cauldron, lily, torch and gold.
Checked the active/idle altar, three water heights and empty pot, pestle, six identical node faces
(the standalone top is unused here), floor and wall torch, lily, passive blue and switched red pedestals.
Kept the client XP texture pair and the cauldron water tint slot neutral with alpha 180.
Inspected the water without biome/potion colour. Pedestal item rendering is outside the projection.

First pass lost 12 UV regions at clipped corners. Backed the shapes within their masks, then replaced
dark corner specks on the crystal tip and pedestal bands with local colours after assembly review.
Both sizes now match every source alpha byte after scaling. 39 states and 47 models, no lost regions.
Three 32-frame strips keep their metadata and distinct frames, with wrap deltas comparable to playback.
Only the 14 block PNGs changed in either archive.

64dfd6f83bfcff505de22fcf67368c0204067ce0f466acecc5489ab5afa9bf50  out/reliquary/dist/Illustrated-reliquary-128x.zip
52cb5782693b0d35f49c5f1ea3a4df52341a118bc0dad59bbbaa77859a555e8c  out/reliquary/dist/Illustrated-reliquary-64x.zip
