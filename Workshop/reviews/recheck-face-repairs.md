# Solid faces follow-up

All 56 reports indicated real holes. I checked the pinned classes and JSON, compared stock and new sprites
at 128x and 64x, and inspected offline projections from both production ZIPs for each pack. References included
PureBDcraft honey, slime, redstone torch and lectern. The only changed entries were the 20 PNGs below per size.

* **Productive Trees** had 38 affected regions. TreeRegistrator gives brown amber a ProductiveDrippyFruitBlock.
  Its ticks can grow a SnowLayerBlock puddle. The leaf cube and item, all eight fruit ages, seven snow heights
  and full puddle use the same sheet. Replaced the perforated canopy with amber resin. Confirmed uniform stock
  alpha 179, checked a 2 by 2 repeat and projected every drip and layer, reconstructing the vanilla snow parents.
* **Refined Storage** had 17 clipped transmitter caps. The base is transparent behind the emitter. Backed the
  cap at UV 7,6 through 9,8 and the mast, retaining open space around both. Checked each active dye, inactive
  state and item colour linkage across all six facing selections. Inspected opposite views and enlarged caps.
* **Immersive Engineering** had one clipped edge repeated on all nine shelf rolls. BlueprintShelfBlockEntity
  controls each occupancy flag. Backed the rail at UV 3,13 through 15,16, aligned the paper highlights and
  drew an end spiral. Checked all six orientations in JSON, the stock alpha mask and one, five and nine rolls
  from both sides. The 538-output recheck passed. These fingerprints supersede the earlier ones.
  * 128x `f9517ecfdfaed3abe38a1adaba97a992862b4e34fc249f9353c5363328a139bf`
  * 64x `9ebea5c8f3ef7b0e1c43cdd2dd3de1d6457b873cd896defb3507b7fcfd73db51`

Run `python Workshop/reviews/check_face_repairs.py out PINNED_JARS --proof PROOFS`. Across 490, 125 and
509 solid regions respectively there were no further losses. This excludes unbound slots, external and
partially transparent regions and four unresolved Immersive Engineering state references. Projections use
approximate depth order. Client transparency, lighting and interaction remain untested.
