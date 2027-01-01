# Macaw's Holidays 1.1.2 for Minecraft 1.21.1

Replaced all 203 block sprites. Reused the core, foliage, surface, hardware and rock generators.
Added shared seasonal parts for sprigs, ribbon bows, faceted glass and small decorations. Removed
the superseded block renderer and layout tables. The candy cane inventory input digest is unchanged.

## Inspection and adjustments

- Examined BlockInit, StringLights, Snowman, Garland, AwakeBat, Pine and the facing and attachment
  logic. Checked 334 blockstates and 488 block models including local parents. No custom loader,
  connected sheet or competing resource in the ten reference packs was found. Blue and purple
  ribbon sheets have no confirmed model use. The other four missing names are test gift textures
  and an ornament parent slot replaced by its children.
- Compared the original sprites and PureBDcraft 128x pumpkins, lamps, spruce, oak, ice, snow,
  wool, masonry, grass, fern and webs. Matched five distinct lit and carved faces to the vanilla
  pumpkin sides and top. Kept six lamp regions and a separate cable on the same atlas. The centre
  lamp column stays steady on multicolour strings. Both outer columns alternate every five ticks.
- Inspected all 203 production drawings, including the full bat sheet, all animation frames,
  repeats of foliage, plaid, garlands and candy stripes and the two-block winter plants. Compared
  42 flat JAR model views against the originals. Checked paired presents, split bow UVs, the two
  bat states and caps on ornaments. Closed a gap at the centre of the hanging sprigs and separated
  the two trailing web designs. The 64x webs lost full opacity on thin spokes. Added a solid knot
  and rechecked the renders at both scales.

- A follow-up found clipped corners in the red and blue potion cap UVs. Backed all three caps in
  glass colours and compared the pair and triple models from the sampled directions at both sizes.
  The production ZIPs retained all 1,677 originally solid explicit block UV regions.

## Verification and limits

Run `python Workshop/reviews/check_mcwholidays.py out/mcwholidays <jar-folder> --evidence <folder>`.
Both production ZIPs passed. Checked all 21 string-light state families and seven animations.
All 2,058 previously populated explicit model UV rectangles remained populated. Alpha ranges
matched for every first frame and 96 masks matched exactly. The route check flagged no old renderer.

| Size | SHA-256 over ordered block paths and member digests including metadata |
| --- | --- |
| 128x | `e3681f5268c1ccbc7a3051b0528e0a4adb2a3a1291cf1d9c48040d55f5882d59` |
| 64x | `86be47a41670b825c18f58c61a0e4f78a982dad42e49c3e0acf0d62dfa2d49d1` |

No client playtest. The projections omit external materials, element tilt and lighting. They
cannot confirm in-game depth order or biome colour on inherited tinted crosses.
