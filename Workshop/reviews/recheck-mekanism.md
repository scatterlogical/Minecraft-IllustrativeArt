# Mekanism recheck

I compared the 10.7.19.85 JAR's sprites, models, UVs and overlay passes with vanilla BDcraft iron,
copper, ores, glass, planks, furnaces and redstone devices. I checked how RenderBin adds its item
and count, how DriveArrayBakedModel and EnergyCubeBakedModel sample the lamps, and how
TransmitterModelConfiguration switches straight runs to the rotated side material. The portal
stays neutral for RenderTeleporter's frequency colour. The auxiliary UV table records occupied
regions and opacity from the matching source atlases. It supplies no colour or internal artwork.

I inspected the 496 block sheets, 45 connected sheets and animation frames at native 128x and 64x,
including the 12 by 4 boiler and evaporation layouts. I compared representative shared tier designs
against their originals. I checked four flat connected walls and assembled the factory tier lights.
The first pass had overlapping combiner rams, extra rivets under the heating coil and on the SPS
rim, a missed chargepad lamp break and a reversed enrichment pipe. I corrected those, gave the
compressor its own press and billet in the active state and rechecked the revised views.

The workshop build and state tests passed. Run
`python Workshop/reviews/check_mek.py <render-directory> <mods-directory> --pack Mekanism --proof <directory>`
to check all 541 routes, original metadata, 43 external links, 21 neighbour IDs, 16 animation
strips, the connected meter and factory overlays. The opacity threshold matched 540 of 541 masks
at 128x and 539 at 64x. The liquifier's drawn glints differ inside its glass aperture. At 64x a
half-covered row sits just below the miner screen's sampled UV. The test confines both differences.
These are raster and source checks. Minecraft, CTM selection in a client, dynamic contents,
seasonal screen selection and every possible multipart connection were not playtested.
