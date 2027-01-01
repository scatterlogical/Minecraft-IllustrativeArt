# Industrial Foregoing 1.21-3.6.39 and Titanium 4.0.51

## Industrial Foregoing

I compared the 222 original sprites, casing families, conveyors, overlays and fluid strips with the vanilla
BDcraft metalwork, machines and glass. I followed the inherited base cube, tank overlays and belt geometry
through 72 blockstates and 189 model files. I read ConveyorBlockModel for upgrade and tint composition and
the fluid conveyor, transporter, contributor and mycelial reactor renderers for dynamic layers. The enamel,
feet, recessed screens and stamped marks share the new workcase component. The recipes draw the moving
mechanisms, instruments, shutters, ports and fluid families separately.

I inspected the first frames at 128x, checked the animated pairs and projected the flat and inclined belts,
tank, animal station, drill, hydroponic bed and reactors on their cuboids. The first drawings exposed holes
around four grilles, soil past the edge of the bed, a reversed belt and an incomplete drop gate. I backed
the grilles, clipped the soil, reversed the scroll and drew both trap panels. I also separated the cutter
designs, confined the ear and nose art to their UV regions, capped the reactor glow and restored the notches
where the tintable fluid meets the gauge. The CTM sidecar now targets the actual singular block directory.
I rerendered and rechecked the changes. Projecting a whole animation strip had made belt previews misleading.
The model viewer now reads the build catalogue and selects individual frames in playback order.

Both released sizes passed all 222 recipe checks and 50 playback comparisons, including belt speed and
direction. All 96 fully solid UV regions remained covered. The 24 partial or subpixel regions were excluded
from that test. Cutout occupancy was also compared independently to the originals. The 146 other texture
entries at each size matched the earlier build byte for byte.

## Titanium

The creative generator uses separate top and bottom castings and one repeated FE plate. The smashing table
uses only V 0 through 3 of its stone edge. I reviewed the source models, reference metal, stone and purple
material, all six 128x faces and the generator projection. The slab edge stayed inside its UV band in both
builds. The resource block stays neutral for tinting. All 61 other texture entries were unchanged at each size.
No art correction followed that pass. The original table uses a legacy Forge defaults path, titanium:smashing_table,
which the static state resolver could not map to the supplied block model. I checked the model directly.

Run `python Workshop/reviews/check_industrial.py PINNED_JARS out` after producing both packs. Repeat the UV
scan with `check_uv.py` per namespace. These are offline checks. Minecraft tint, CTM neighbour selection,
reactor blending, the OBJ appearance and legacy table loading still need client confirmation.
