# Actually Additions 1.3.26 for Minecraft 1.21.1

I inspected all 179 source sprites and mapped the custom parts against their model UVs. The JAR contains
125 blockstate documents and 194 block models. I used the vanilla BDcraft coal and diamond ores, lamp,
berry bush, wheat, observer, barrel, amethyst and metalwork as material references. The reconstructor,
battery box, display stand, empowerer and laser relay Java renderers add items above or in front of the
model. I left their lens and battery seats free of painted items.

I drew separate UV layouts for the press, barrel, coffee machine, booster, relay and crystal clusters.
The lamp pair uses the shared lighting component. Crops grow from stems with attached leaves, flowers and
fruit. Only packed UV islands have a source occupancy mask. I inspected the 128x designs and animation
pairs, then projected the exported parts at 128x and 64x. I also checked the reverse views of the feeder
and coffee machine. The cup, handle and reservoir occupy separate islands.

The first assembly showed indistinguishable power relay tiers. I moved the tier marks into the narrow
side strips, separated the relay colours and split the cup walls. I adjusted the battery meter,
crystal pulse, white lamp contrast and oil gauge. Six solid greenhouse regions were partly transparent
with a seven-pixel frame. Eight pixels cover the model band. Both sizes passed after rerendering.

- The 976 fully solid UV regions retained coverage. The scan excludes 10 external and seven partial regions.
- The JAR uses 56 explicit #missing face references in 12 models. The projection tool can mark these in
  magenta. None was visible in the 20 tested views. I did not alter the source models.
- Both sizes passed 179 recipe checks. I checked 27 animation definitions, the first two playback steps,
  four stages of each crop, 16 lit/unlit lamp pairs and six distinct relay projections. All 196 non-block
  texture entries at each size matched the prior build.
- Repeat with `check_uv.py` and `node Workshop/reviews/check_actually.cjs ASSETS out/actuallyadditions PREFIX`.
  ASSETS is the extracted JAR assets directory. PREFIX is the output path before the resolution suffix.

Offline checks do not cover live beam links, dynamically equipped items or Minecraft lighting.
