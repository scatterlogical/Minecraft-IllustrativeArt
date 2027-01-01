# RFTools Power 7.0.6

I inspected the 62 drawings at both sizes, the stock sprites, 16 states and 61 models, and compared
the casing, status lights, glass and redstone treatment to the vanilla BDcraft references. I followed
ClientSetup into PowerCellBakedModel, including the adjacency bits, three tiers, common lid and two port
overlays. I also inspected the generator, agitator, Endergenic and level renderers. The ten digits match
the original seven-segment patterns in raw texture orientation. The 24 playback records match the JAR.

The common glass model contained 52 cuboids. Checking all faces identified four identical copies of
each of the 13 unique elements. I retained each element once, preserving the single-unit rails, inner
window, texture mapping and render type. I inspected the twelve core and port combinations inside and
outside the case plus 16 projected device models. The cutout projection omits partial transparency, so
I checked the green glass in the sprites separately. It still needs a client blending test.

The first cell pulses had mismatched half-resolution stops at the tile boundaries. I shifted the pulse
starts away from those samples and rechecked all 48 coupled edges per size. I also broke up the regular
flame silhouette. All six monitor levels and all four frames of the separate coal glow now pass. The
standalone outputs verify with all 13 non-block entries unchanged at both sizes. The offline checks
exclude the live charge animation, slot item, flash blending and shader effects.

Run rfmeters.py with the pinned JAR directory, out and rftoolspower. Run rfcells.py with the Power
JAR and out/rftoolspower/dist to check both actual archives.
