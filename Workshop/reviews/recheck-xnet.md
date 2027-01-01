# XNet 7.0.7 and RFTools Base 6.0.11

## RFTools Base

I checked the seven states, 15 models, infuser module and information screen renderer, and compared the ten
original faces with the 128x BDcraft stone, End stone, netherrack, diamond ore, iron, lighting and redstone
references. All ten exports were inspected at both sizes. The three shard ores share the deposit shapes on
separate hosts. The infuser crystals initially reached through the upper lip. I moved their ends into the
socket. The thin information screen takes the last model unit of the casing, the logic base takes five.
I kept both clear of the five vents and left the display dark for runtime text. I checked both cuts in
projection, all six opaque explicit UV samples, the infuser, frame and Nether ore. The native empty pass
remains untouched. The 17 other texture entries are byte-identical at both sizes.

## XNet

I read GenericCableBakedModel, CablePatterns, CableColor, the controller and router registrations, 17 states
and 18 block model files. I compared all 57 stock and exported faces, the two eight-frame sweeps and the
paired green and red states. The housings in the six controller and router projections come from RFTools
Base. Both redstone proxies bind the torch on all six sides. I checked the three flip-V OBJ meshes with
their actual material libraries against stock, 128x and 64x. Their 75 faces sample either steel or dish
enamel. I kept the dish pale and the antenna shaft quiet so the many narrow UV islands stay legible.

I changed the blue routing connector to the continuous contacts used by the original. A half-pixel boundary
gave the 64x corner a different edge from the straight. I moved the boundary to an even coordinate.
The rerun compared every edge pixel on all 16 rotations per colour, five colours and two sizes. It also
checked the position of every controller light in both eight-frame sweeps. Both ZIPs verified. The five
other original 64x entries matched byte for byte. Only the 64x XNet baseline was present. The underlying
non-block input records are unchanged.

The terminal model names an old blocks/ path and no class references terminal in the pinned JAR.
I drew the compatibility face but left its registration alone. The facade can render a mimicked block.
I did not count that sprite, the template or the spare machine casings as confirmed live appearances.

## Reproduction and limits

Use xnet.cjs with CFR output for GenericCableBakedModel.java, out/xnet/png and an output prefix.
Use xnet_obj.py with the XNet JAR, out/xnet/png and an output PNG. For model-check.cjs provide both
namespaces in the same assets tree, the standard cube_all parent and the animation metadata.
These are offline geometry and raster checks. Runtime screen text, tint, disconnected cable dimming,
mimic selection, live network state, mipmaps and shaders have not been playtested.
