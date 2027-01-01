# Five dedicated builders, solid face review

The previous review checked occupied samples. I also checked each model region that was solid across
all stored frames, including the small corners and thin faces between samples. I rebuilt both standalone
sizes using the isolated legacy jobs from Workshop/build_all.py. I compared the changed templates with
their enlarged JAR sprites, checked both export sizes and reran the UV scan on the ZIP entries. No
unrelated inventory or metadata changed in these five packages. I sampled dye variants by template.

| Pack | Solid UVs | Findings and adjustment |
| --- | ---: | --- |
| Create Enchantment Industry | 165 | Added the missing 1 by 1 brass end of the augmentor shaft. |
| Create Thrusters | 905 | Restored the solid blade under the tapered VU needle, the joystick grip and all 17 clipboard faces and clips. |
| Oritech | 3,920 | Closed the augment station and fluid addon reservoirs. Reinstated tank caps, crop-filter and fertiliser floors while retaining actual glazed openings. |
| Silent Gear | 150 | Widened the press and salvager window rims to their full face width. One upstream overrun remains enclosed. |
| Sophisticated Storage | 138 | Filled the eight decoration table skirt edges beneath the rounded timber trim. |

In Thrusters the vector bearing has one-texel faces in a 128-unit atlas. Halving the sheet collapsed
some rows completely. The bearing, advanced controller and both alternator engine variants now use
256-unit sheets at 128x and 128-unit sheets at 64x to protect thin or fractional faces. This increases
their pixel area fourfold. The controller still uses three animated frames. The Thrusters JAR is nested
inside Gadgets and Gizmos.

The Silent Gear model references U=14..16.5 on the four corner columns in both recrystallizer states.
The overrun occupies the last 0.6 model units of a three-unit face. Those tails are 0.65 to 1.25 units
inside the opaque central drum, between the two gold caps. I checked the drum on every animation frame.
The PNG itself is solid. I left the upstream model intact. There were no other flagged regions.

Run `python Workshop/reviews/legacy_solid.py JARS RELEASE` with pinned JARs and the standalone ZIP directory.
This checks explicit local cuboid UVs, including inherited locals, and the column geometry. It does not
simulate shader sampling, dynamic substitutions or movement. No live client test was performed.

These ordered path and packaged PNG digests supersede the earlier raster receipts for these five packs.

```text
create_enchantment_industry 128 34 eec39237a4ef24f30d4ad75e101c46970bea2fd702d36dcaac1bde06e1b5c2c2
create_enchantment_industry 64 34 16ad32d6ec0d6ca22ceb437b34f685a81f7a0b765cc5aa5cb6457f1d8c36d949
createthrusters 128 224 bb317bb1221684a9ade814c62fdc458af468680f44e4d0b41750db48e18cfd55
createthrusters 64 224 e4aba42bc455248e913aacea11608e7ddc580199c9527d4a196fcd0d2101424b
oritech 128 431 7b38c5c18885018af08da9595f81892ef0a846edbc8f7bbf739b0177ce024de6
oritech 64 431 4d07e2498f476edb8676e1edfa5ed8590c145bbcec2569aa95e113149bd8eaa6
silentgear 128 92 f40eeeea9db2c5f88d86db45b4813ac8e0937be6d0aedcb250ff94d14fac7224
silentgear 64 92 97c4973817c6c22eb373d0f23148b417d43a7e160128123037eb92c06bfb0320
sophisticatedstorage 128 177 a61f0779947e2d61c6da8187bbbda4ab801c584b0361cee8673f0abd3ca160f6
sophisticatedstorage 64 177 3e8da1cd0822e14f4be372200c0356f6ea0cccb03722d2f88a4d472efaec0626
```
