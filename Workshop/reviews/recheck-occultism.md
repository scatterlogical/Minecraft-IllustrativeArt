# occultism block recheck

Input was occultism-1.21.1-neoforge-1.224.6.jar.

Checked light and dark bowl variants, chalice, mineshaft, stable wormhole and a flat tinted chalk
glyph against the model faces. Split out foot trim and replaced a clipped circular rim with four
rails matching the portal UVs. Reviewed glyphs and crop stages on both sheets. Restored glass,
crystal, matrix, unlinked centre and grindstone translucency and compared mean nonzero alpha.
In-world tints, portal effects and the full range of external model references remain untested.

Production export covered 114 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 228 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
occultism 164 states 238 models Counter({'solid': 700, 'outside pack': 510, 'partial or subpixel': 98}) 0 lost regions
74d6e24fa670864f87b280d4c4691b19ac76e4c631240dd0347a0739986eb702  out/occultism/dist/Illustrated-occultism-128x.zip
7002d61c894ccf6c9f20ed2be62024cf0b9d3056cfa76d40bfd8b68e0dbc4b39  out/occultism/dist/Illustrated-occultism-64x.zip
```
