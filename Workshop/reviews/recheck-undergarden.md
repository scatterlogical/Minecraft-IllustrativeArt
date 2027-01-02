# The Undergarden 0.9.6

Rebuilt 179 block paths. Compared the pinned JAR, models, client tint handlers and the bed and Gronglet renderers
with the vanilla pack's stone, ores, wood, plants, doors and lantern. Reviewed the generated sheets at 128 and 64,
paired all four doors, overlaid bulbs, and projected the pebbles, tinted deepturf, three infuser states and
floor, ceiling and wall mounts. Side and rear views expose the wall bracket hidden in the front projection.

The first drawings expanded the four host rocks eightfold and cropped away deposits. Fixed the unit conversion,
then checked all 17 ores against their hosts. Separated the round-mouthed totem from the gourd carvings,
closed the wigglewood window, changed the young bulb stalk and tightened the Gronglet burs to their UV strips.
Checked the bed surface halves joined and the four entity sheets by UV region. Entity motion, in-game lighting
and biome-specific tints remain untested. The projection uses the client fallback green.

Both builds passed check_uv (238 states, 416 models, no lost regions), check_motion (two seven-frame kelps
and the 32-frame portal) and undergarden.py. Compared both archives to the previous builds. Only the 179 PNGs
per size changed.

f9e6fc49d628cc54490953aee0efe04db68f022ca61416be4f62989878073221  out/undergarden/dist/Illustrated-undergarden-128x.zip
1f192eb18059fb78e825547d49feb11ede8d3864518edb46cf2372083f3ad621  out/undergarden/dist/Illustrated-undergarden-64x.zip
