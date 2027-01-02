# Waystones 21.1.46

Reviewed all 22 paths in both builds. Compared the ten complete columns with the original models
and the corresponding PureBDcraft rocks, brick bonds and moss. Inspected joined halves with a
test tint for RuneRenderUtil, both sides of sharestones and portstones, the portstone item gem,
three plate models and the memorial. The memorial centre stays clear for its text renderer.
The portal uses one continuous 16 by 32 design per frame. Checked all eight phases joined across
the midline and verified metadata at 128 by 256 and 64 by 128, three ticks per frame.

The first test caught 32 thin regions with clipped corners. Added backing, isolated each stone crop,
extended masonry onto the ledges and replaced repeated sprigs with moss clusters. Reworked the
sparse rune pair into two rows and lightened the lock. Rechecked 171 solid and 21 partial/subpixel
regions with no losses. Ten column silhouettes match exactly, runes and glow are new silhouettes.
The moss template and inner plate are flat checks only. No other archive entries changed outside
block PNGs and portal frame dimensions. Offline checks exclude live tint selection, effects and text.

5f6badd8c27fd9829184a5b4d61c51618316944f22f5542a6b8c7dac7adc13dc  out/waystones/dist/Illustrated-waystones-128x.zip
b97492dfd4e0a290f029e970e179fb762bc89cce0a69706a7f0f26cc801949f8  out/waystones/dist/Illustrated-waystones-64x.zip
