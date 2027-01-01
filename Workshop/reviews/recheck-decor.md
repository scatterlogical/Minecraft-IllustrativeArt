# Decorative packs | second inspection

Each entry describes local raster checks at 128x and 64x. The checks used pinned JARs verified against the SHA-256
values in Workshop/setup/sources.json, model and blockstate JSON, client classes inspected with CFR, and comparisons
against the original sprites and a local PureBDcraft 128x vanilla pack. The latter supplied visual references only.
The pack checks below accept the original JAR and the directory containing the 64x and 128x release directories.
No Minecraft client playtest was performed.

## XTones Reworked 1.1.1

All 546 blockstate files resolve to 545 cube models and two lamp models. I followed 549 texture references and read
FlatLamp's six facing choices, powered state, four-tick shutoff and XGlass's no-occlusion setup. There are no
Athena selections. The references included BDcraft stone, iron, white stained glass and redstone lamps.

The previous generator applied common patterns by ordinal. That lost the different meanings of the numbers in
each family. The recipe now selects an explicit drawing for each industrial variant and separate palettes for
the colour series. Shared masonry, rock, mesh, metal, relief, glass and hardware generators supply the surfaces.
The lamp keeps a common housing in both states. Its side uses just the final three UV rows as the model requires.

I compared 279 designs with original sprites at native output sizes, including all 256 industrial variants, each
colour family's representative, the base tile and all four lamp sprites. On the first pass I found repeated
artwork in Korp, Kryp, Lave, Reds, Reed and Tank, along with poor differentiation of dark and light variants.
I separated those designs, revised the Azur sockets and Sync grilles, and corrected a four-sided highlight on
a five-sided spiral. I inspected the changes again, five 2 by 2 repeats, the assembled powered and idle lamp
fronts with side strips, and the Glaxx tint range.

Packs/xtonesreworked/check_decor.py passed at both sizes. All 549 renders were distinct, all 12 lamp state
selections retained their facing and the lamp's changed pixels stayed inside the lens. All 16 Glaxx tints
remained translucent. Kryp 7 and 8 have a near-opaque source texel and no window. They remain solid.
The industrial designs are interpretations of the motifs. The remaining palette swaps were checked by raster
tests. Shader behaviour, placement and redstone timing still require client confirmation.
