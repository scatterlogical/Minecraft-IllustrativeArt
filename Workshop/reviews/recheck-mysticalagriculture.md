# Mystical Agriculture 1.21.1-8.0.29

Replaced 230 block paths. The mod supplies 228 and Scatternauts supplies two more. Checked the
original sprites and PureBDcraft wheat, blossoms, amethyst, ores, storage blocks, furnace, enchanting
table, spawner, glass, stone, brick and obsidian. The new bloom and essence components share crop
growth, mineral cuts, face shapes and foundry cases. The build needs neither reference pack.

**Crops.** Followed ModCrops, ModelHandler and ColorHandler through the crossed stem models and
tinted flower faces. Checked all 16 stem stages, 138 head sprites and 146 mature or fallback
composites, including the four elemental colour multipliers. The first curls clipped or separated
from their stems at young ages. Reanchored them at each tip and rechecked contact through maturity.
The two custom crops were confirmed in scatterlogical/Minecraft-Scatternauts at
`047153af9a357c9a2bc79775c22a8b42898fa2da`. The KubeJS age-seven models for entro and xychorium_gem
select the sprites under block/flower. Matched their PNG hashes and restored the previously missing
five-frame interpolated Xychorium animation at 20 ticks per frame.

**Blocks and devices.** Compared the three ore overlays on their five model hosts, repeated stone
and metal faces, both translucent glass sets and assembled 3 by 3 connected windows. Fixed duplicate
clip IDs on the cracked brick seam. Inspected the 512 and 256 pixel enchanter maps, UV projections
of the enchanter, altars, pedestals, tinkering table and vessel, and the neutral fill with alternate
texture axes at quarter, half and full levels from EssenceVesselRenderer. Checked all 40 facing and
running combinations of five machines and compared the paired fronts, including moving harvester
jaws and the spawner's lit eyes. The two spare reprocessor fronts follow seed_reprocessor. No
separate placed use was found. Infused farmland keeps the game's farmland and dirt bindings.

**Evidence.** Inspected native production PNGs in both sizes, including all 21 animation frames.
The ZIP checks cover paths, dimensions, opacity, frame boundaries including wraparound and metadata.
The enchanter retains the original occupied atlas mask. Each ZIP retains all 561 non-block texture
entries byte for byte. The route scan reports 230 paths without flags.

```sh
python Workshop/reviews/check_mystical.py out/mysticalagriculture MODS ORIGINALS VANILLA --proof CHECKS
```

**Limits.** These are static comparisons. The orientable parent was reconstructed for visible faces
from its slots. Undersides, every stair or wall arrangement, runtime connected-texture selection,
mipmaps and lighting remain untested. Reviewed the renderer code for held items, projected hints,
vessel fill and the spawner mob without simulating the live objects. No client playtest.
