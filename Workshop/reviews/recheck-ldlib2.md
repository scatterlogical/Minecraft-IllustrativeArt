# LDLib 2.2.44

Supersedes the old review. Traced test_2 to cube and both coplanar layers. The separate renderer_model
uses a custom loader. I found the connection metadata and sheets but could not establish a live
connection selector in this version. The sheet review therefore covers the supplied layout only.

Used the copper highlights and lit lamp palette from PureBDcraft. Both layers use one winding
drawing. The first build caught duplicate clip IDs, then I staggered the repetitive glints.
Compared the test cube with stock and inspected both layers, sheets and composites at 128 and 64.
The glow ends inside the casing. It replaces the original faint spill and pixel noise with a
controlled translucent field. check_coil.py checks the repeated interiors, vertical joins,
emission bounds and metadata. check_uv.py lost no regions. Only the four PNGs changed per ZIP.
No live shader or connected renderer test.

0bb3478e226ea7a8421be289771fb9639e7d207ce9d10b5f7a567ca9cf151323  out/ldlib2/dist/Illustrated-ldlib2-128x.zip
9a558df2d06c42f3e4a2e4f4708f5b8313a74811069228041b857e3236956947  out/ldlib2/dist/Illustrated-ldlib2-64x.zip
