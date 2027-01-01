# Farmer's Delight 1.21.1-1.3.4

Redrew all 205 block sprites after reviewing the pinned jar, its blockstates, local model parents and the original
art. Compared the crop silhouettes and material scale with PureBDcraft wheat, mushrooms, cake, pumpkin, hay,
farm soil, barrels, planks, brickwork, iron and furnaces. Rich farmland uses the irregular segmented ground
generator in both moisture states. The cabinets share the wood profiles and sides with Storage Delight. Verified
the extraction by comparing all 398 Storage Delight SVGs byte for byte. The 223 non-block Farmer's Delight SVGs
also matched their pre-change versions.

**What changed on inspection.** The first pass showed fruit before BuddingTomatoBlock hands off to the vine.
Removed it and kept the flower and fruit sockets fixed through ripening. Enlarged undersized cabbage heads,
onions and rice panicles, grounded the mushrooms, clipped a wrapped shrub edge, closed a carrot atlas gap
and confined the pot spoon's timber to its slot. Rechecked the revised art. Cabinet interiors follow OPEN.
OrganicCompostBlock advances through four breakdown textures. The two rice halves meet on five stalks.
The cut pies expose filling, serving reductions leave the tray in place and the last roast portions reveal bone.

**Evidence.** Inspected the full 128x and 64x preview sheets, including every stove frame. Compared 65 stock
and new projected model pairs per size, covering all 16 pie states, 33 feast and leftover states and 16 further
views of cookware, the board, baskets, gates, crops and rug. Also reviewed stacked rice, paired tatami and
12 repeated field, textile, rope and bale samples. The workshop recipe checks passed. Run
`python Workshop/reviews/check_farmers.py RENDER MODS --proof OUT` on the catalog and PNG tree to reproduce
the model comparisons. It checks all paths and playback, 297 distinct originally solid UV regions at each
size, crop growth and placement, and limits the fire to the opening and grate. The six front frames use three
ticks each and the four interpolated top frames use eight.

**Limits.** These were SVG raster previews and local JSON projections, with approximate face ordering. Some
rear rice rolls disappear behind the platter in both previews. The loose tatami_mat_even and tatami_mat_odd
paths remain covered although the matched bed halves use tatami_even and tatami_odd. Checked the stove,
skillet and cutting board renderers for runtime item positions. No client playtest of item stacks, animation
interpolation, particles, lighting or mipmaps.
