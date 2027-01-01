# Merrymaking 1.21.1-17

## Scope and decisions

Read the pinned JAR, including MMBlocks, ChristmasTreeBlockEntity, TopperBlock, connecting lights
and garlands, trays, dreidel, candle stands and fireplace state logic. The tree can place presents.
Connections and lit overlays are model-driven. I found no custom block renderer. Of 467 state files,
the 369 registered names resolved to 1,053 model names with no missing models. There are 49 stale
state files pointing at absent models outside that set. Some item and orphan flame models also
refer to absent textures. I left those bindings alone.

Checked all 1,403 block models. Registered models name 132 illustrated block sprites plus the native
transparent null pass. Kept the 60 other historical or alternate block paths in scope. Added the 11
item samplers mounted in-world, including six bow colours, two mugs, produce and the berry string.
The remaining inventory, GUI and armour inputs retained their previous digest. Neither blank pass is
overridden. The reference packs had no competing Merrymaking sprites.

## Review and changes

Compared the JAR originals with PureBDcraft wool, endgrain, bamboo, spruce, stone, metal, cake,
berries, vegetables and cooked foods. Used the shared seasonal components, timber, textile, foliage,
rock, masonry and animation sheets. The small tray UV masks control occupancy only. Brightness,
facet shapes, frosting, Hebrew lettering and sliced food are drawn separately.

Inspected all 203 drawings at both output scales, including 21 double-size atlases, 98 animated
frames, repeated surfaces and rotated samples. Compared 90 JAR face projections with stock, including
both sides of strings, all 12 gift models, full and depleted trays, four dreidel faces and all three
log states. Also inspected door, gate, roof, lamp, fireplace and tray combinations with vanilla
PureBDcraft materials. Five wide presents needed more paper under the model UVs. The present
state lists 11 variants, skipping model 9. Preserved the particle-only use of paper 16.
After the first pass I joined miniature lamps to their wires, moved diagonal garland lights onto
sprigs, extended the four icicle drops, enlarged dim bulbs to meet the cap leads and completed the
ham's scoring. Rechecked the affected projections and animation transitions.

The follow-up UV review found four incomplete solid crops. Added back sprigs to the lamp wreath,
filled the tiny spruce end caps while retaining gaps between the main needles, and extended the
cookie crust by a quarter texel where tray sides begin at 4.75. Inspected those projections and
all six affected drawings at both scales. Both ZIPs retained all 1,816 solid block UVs checked.

## Evidence and limits

Run `python Workshop/reviews/check_merrymaking.py out/merrymaking <jar-folder> --evidence <folder>`.
The production ZIPs passed all populated explicit UV checks, dimensions, first-frame alpha extrema,
all 23 sidecars, the 14 animation envelopes and nine single-frame timing records. The route audit
found no rejected renderer. Digests cover the 203 mounted sprites plus metadata in path order.

| Size | Populated UVs | SHA-256 |
| --- | --- | --- |
| 128x | 2,657 | `c1653d82e8795e4a454891185c50da6108ca850e38a4acb7d827b17c1fb178fc` |
| 64x | 2,655 | `219f4433205b4f0cc92f872b91f3957798502f92df812430fefa929111198bd5` |

No client playtest. The reproducible projections omit external assets, most 3D rotations, animated
vanilla flames, light emission and depth testing. In-game mip edges and occlusion remain unverified.
