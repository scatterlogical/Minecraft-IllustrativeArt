# L_Ender's Cataclysm 1.21.1-3.33

**Source.** Redrew the 142 block paths after comparing the mod's originals with PureBDcraft
prismarine, purpur, sandstone, obsidian, brick, ice, metal and gem families. Checked ModBlocks,
138 blockstate files, 1,112 resolvable model references, the item renderer and eleven Java models
and their block renderers. Found no competing Cataclysm sprites across 201 local archives and
85 nested jars. The shared marine and monument components require no donor textures.

**In-world layout.** Verified bottom-row-first mural numbering against acropolis_2 structure data.
Inspected all four assembled multi-block pictures, single motifs, pillar ends, repeated masonry,
chorus wood, icicles in both directions and both dart trap states. Trimmed Scylla's outer arms,
moved the plank seam, rejoined frost and void courses and carried the dart mouth around the corners.

**Devices.** Compared stock and new model projections, including the mirrored five by eight gate,
four altars, tombstone states, statue, cage, moving anvil and egg. Reworked the anvil legs and badge,
restored violet foot caps and replaced the EMP gem hidden by its moving ring with slanted highlights.
A stricter cutout check caught filled keyways, bracket gaps, hair and skull undersides. Reopened and
rechecked them. The fire altar's loose quad and two inventory planes now share the same silhouette.
Both renderers use frames zero through six. Retained the eighth frame as a spare.

**Evidence.** Inspected native production art at 128x and 64x, including the occupied atlas regions.
ZIP checks cover all sprites, playback metadata, 596 solid, 257 partial and 237 blank model faces per
size. Measured the 24 and 12 tooth wheels at 361 steps over one revolution. Both shared pinions stay
within 0.035 tooth of target phase. The fixed main plane crops a few outer tips near the casing.
All 655 non-block texture entries per size stayed byte-identical. No route flags.

```sh
python Workshop/reviews/check_cataclysm.py out/cataclysm MODS CFR_JAR --proof CHECKS
```

**Limits.** The spear and sandstone spear trap states lack matching models and registrations. Retained
the loose spear and the four melting netherrack ages without confirming a live use. Projections
approximate the ghost blend and EMP travel. Lionfish's interpolation code was absent. No client
playtest, full animation, shader, mipmap or exhaustive stair and wall arrangement check.
