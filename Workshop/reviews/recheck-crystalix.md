# Crystalix 3.0.3

Supersedes all 24 glass routes. Inspected the three blockstate files and twelve selectors, ordinary
and crystalix-fusion-overrides parents, onBlockColors and CrystalixGlassTile, and Fusion's
ConnectingTextureType and FullLayoutHandler. The ordinary UV is 0,0 to 2,2. The Fusion parent
uses the entire selected cell. Six face textures serve these models. Kept the parallel subdirectory
sheets and thin edges for compatibility. Compared the original against PureBDcraft panes and stained glass.

The old 8 by 6 output covered only three quarters of the first tile vertically without Fusion.
Restored the two transparent padding rows that Fusion explicitly crops. Preserved tintable grey,
the five percent and half-opacity plain fills and the intentionally invisible clear interior.
Changed rigid glints to a split tapered reflection after the first pass. Inspected the four distinct
connected designs, a joined three-by-three window, the plain glass and narrow edges in both sizes.
The three partial UV readings correspond to transparencies. No lost solid region.

check_crystalix.py verifies both model paths, all ten square sheets, 470 active slots per size at
four edges and the centre, slot 41, transparent padding and unchanged metadata. Compared prior ZIPs.
Only 24 PNGs changed. Updated the grid consumers, tested the blank-row rejection and reran the block
and metadata suites. The latter covers 147 current behaviour.json assets. The old totals included
six packs that migrated out of that fixture. Runtime tint and adjacency remain offline checks.

088758bcf337f0c9aca8e2bb87c6895a31cfab1679f46779ab52de1a3a0708b6  out/crystalix/dist/Illustrated-crystalix-128x.zip
1e552809cb0166edf71a0d2f0975b28b6c438ff2c0998a2085dcc3bb9f450e74  out/crystalix/dist/Illustrated-crystalix-64x.zip
