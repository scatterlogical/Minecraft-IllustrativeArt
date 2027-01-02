# Create Cardan Shafts 0.1.6

CardanConnectorBlock returns ENTITYBLOCK_ANIMATED. The six facing variants point to a three-box stub,
but CardanConnectorRenderer draws the working joint. Read its loose, linked and telescoping paths and
the six ModelBox arrays actually used. Referenced PureBDcraft iron, heavy core and piston. Kept a dark
outer sleeve, lighter inner shaft, narrow collars, brass cross pin and separate bearings.

Inspected both sheets, loose fork, assembled cross at two rolls and a straight telescoping section.
cardan.cjs reads CFR output directly. All 96 sampled faces are fully opaque in stock and both exports.
The ordinary block UV scan alone covered none of them. The inventory comparison exposed a second fault.
Stock implicit UVs sliced through transparent atlas gaps. Matched the five inventory boxes by their
bounds to the loose fork and supplied explicit UVs only. Verified both packaged JSON files against
the original with those crops applied. The final view restores the missing shaft foot and pin. No icon
redraw. Same atlas mask. Offline checks exclude interpolated sublevel motion and preview blending.

3a73c7e3b210c8b4dbf12a688697241cd67b5bb9cbbcaf575aa2d8871e633d16  out/sable_kardanwelle/dist/Illustrated-sable_kardanwelle-128x.zip
257d0eb16a06c577479e78a06debb60e77b170bc9941a54399e073c0108941c5  out/sable_kardanwelle/dist/Illustrated-sable_kardanwelle-64x.zip
