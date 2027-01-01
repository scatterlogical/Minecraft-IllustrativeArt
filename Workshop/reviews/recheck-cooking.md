# Cooking for Blockheads 21.1.24

Redrew all 183 block sprites from the NeoForge 1.21.1 jar's references, blockstates, model parents and client
bindings. Compared the original art with PureBDcraft concrete, iron, terracotta, glass, furnaces, oak, crafting
table, glazed tiles and cow. The new enamel, metalwork and bottle components keep the controls, gasket,
shelves and glass separate. The cleaver uses one drawing split across 15 rotated strips. The board under it
still comes from vanilla oak. All 19 non-block SVGs match the earlier versions byte for byte.

**Changes after inspection.** Widened the floor grout so the 64x joins repeat cleanly. Restored the empty
margin of the fridge back. Rechecked all 16 dyes. The static oven selector uses the active model when off,
while OvenRenderer chooses the lit door when burning and nearly closed. The handle uses the active map
in both states. Kept the shared controls and handle identical, with the light behind the glass and the two
different edge masks intact. The toaster lever and wall reuse the same strip, so motion is subtle head-on.

**Placed and inventory art.** Placed surfaces use 128x and 64x per block. CowJarRenderer adds the game cow
at one fifth scale to the milk jar. Only the inventory model samples cow_jar.png. Its 256-unit UV layout
uses 512 and 256 pixel sheets to keep the smallest three-unit regions aligned. The calf is drawn into those
regions only. The two jar atlases and two loose glass sprites have new angular windows. The other 179 binary
silhouettes matched stock. Nine sprites remain without confirmed model use, including the loose cow, milk
glass pair and lid, two cooking table faces, two counter faces and toaster.

**Evidence.** Reviewed the 128x and 64x raster previews at native size, 16 repeated floor samples and 80
stock/new projected pairs at each size. Checked both oven states, a partial door swing, shelves, flipped
and stacked fridges, counters, cabinets, both toasters, racks, sinks, cutting board, milk levels and the jar
item. The workshop checks passed. Run
`python Workshop/reviews/check_cooking.py RENDER MODS --proof OUT --vanilla EXTRACTED` on the catalog
and PNG tree to repeat the projections. The test resolves 573 concrete models, checks the 174 bound maps,
all paths and playback data, 1,969 originally solid UV regions per size and the oven change boundaries.
Omit the last option for checks without external vanilla surfaces.

**Limits.** The pictures use approximate face ordering. Some handles disappear at oblique angles on both
stock and new models. Checked the actual renderers for the doors, rack contents, milk level, cow and sink
water. The previews do not test client tint, lighting, mipmaps, live items or entity animation.
