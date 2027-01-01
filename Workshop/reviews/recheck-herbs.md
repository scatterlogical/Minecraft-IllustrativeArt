# Herbs and Harvest 1.21.1-24

Redrew 527 block paths after checking the pinned jar, growth code, models, renderers and original PNGs.
PureBDcraft wheat, berry bushes, tall flowers, saplings, leaves, bark, barrels, cauldrons, glass, quartz,
glazed tiles and cakes guided the scale and shading. The Farmer's Delight stand uses the same pastry
generator as that pack. Neither reference pack is a drawing input.

**Crops and equipment.** DoubleTallCropBlock places the second block at age 3. Lower stages 3 through 7
connect to art stages 8 through 12. The unused upper ages 5 through 7 are empty in the jar. Rechecked the
20 reachable two-block pairs, fruit through harvest and cinnamon through bark regrowth. Shortened crowded
roots and broccoli, finished exposed corn tips, branched the berry stems and opened the canopy around
the fruit. Strengthened the basket weave and corrected the cinnamon sapling, glass lips, label pictures,
icing roses and tiny garnish regions after seeing clipped or missing parts.

**Food on display.** The full cheddar wheel sampled an item icon along its rim. Some stand models pulled
dark outlines or the wrong colour from the icons. The placed models now use the cheese rind, cut Wellington,
grapes and packed bakery surfaces. The wrapper sheet is 256 or 128 pixels square to hold the small parts.
Reduced oversized cookie chips and browned their edges after checking both stands. The 261 local model
overrides preserve geometry, rotations, unrelated UVs and particle bindings. They affect 208 muffin,
cupcake and cookie states, 32 rolls, 10 boards or plates, 8 beef trays and 3 cheddar models. All 435
non-block texture entries in each ZIP still match the pre-migration files byte for byte.

**Evidence.** Inspected the production 128x and 64x sprites at native resolution, including packed maps,
188 animation frames, repeats and 287 stock/new model comparisons per size. These include multiple
meal portions, wedges, all eight drinks and four pitcher levels. Against 1,216 model files the raster
check covered 5,556 distinct local block UV pairs, including 5,395 originally solid regions. The archived
overrides also passed 542 distinct placement checks per size. All seven playback records match the jar.
Repeat with the shipped review scripts and local inputs.

```sh
python Workshop/reviews/check_herbs.py out/herbsandharvest MODS --proof CHECKS --vanilla EXTRACTED
```

**Limits.** SpiceJarRenderer assigns the basil label and contents to chopped cilantro. Both cilantro
sprites are present, but the shared Java binding cannot distinguish them in a texture pack. Some spare
assets, including grape plant alternates, lack confirmed in-world use. The churn dasher, jar fill scaling
and item stacks on plates and in baskets were checked in code. The projections use face-centre sorting
and can show contents through a pot wall on both versions. They do not reproduce client lighting,
mipmaps, moving parts or live contents. No client playtest.
