# Mekanism integration rechecks

I compared the nine sprites with the pinned originals and vanilla BDcraft iron, glass, lamps,
trapdoors and device faces. I inspected each result at native 128x and 64x, plus flat assemblies
of the two drive fronts. Workshop generation and recipe checks passed for the three packs.
All nine alpha planes exactly match nearest neighbour expansion of their originals at both sizes.
These are local raster comparisons. I did not run a Minecraft client, test dynamic inventory
updates or switch shaders in game.

## Applied Mekanistics 1.6.3

AppliedMekanistics.initializeModels registers both portable and regular cells to the same five
models. I checked each north and reversed top and bottom UV, DriveBakedModel's five rows of two,
and CellLedRenderer's separate lower-left indicator. The chassis shares its drawing and capacity
colours with AE2 and uses a pale green shell. I checked all five labels with and without a green
example light. No post-render change was needed. I compared the serialized drawings before and
after extracting the common cartridge helper. All 207 AE2 recipe outputs stayed identical.

## Mekanism Covers 1.3-BETA+1.21

TransmitterBakedModelMixin normally uses the chosen block model and routes its tint through 1337.
The transparent fallback uses the striped cube. Its interior keeps alpha 1 of 255. The opaque
empty cover is an item cube. I replaced overlapping stripe ends with corner fasteners on both,
scoped the repeated SVG clips separately and inspected the new joins and open centre.

## Refined Storage Mekanism Integration 1.2.0

Five cube-all models use the Refined Storage casing with a bolted centre and capacity bezel. I
added retaining clips, then removed the lower pair where they overlapped the tier markers.
ClientModInitializer registers one disk model for all capacities. I checked its three cuboids,
including the degenerate underside UV at U=7. I assembled the north faces at DiskDriveBakedModel's
eight offsets and checked the separate state lights fit the one-unit gaps.

Run `python Workshop/reviews/check_mek_addons.py <render> <mods>` for the alpha and label tests.
With the three packs in one render tree, add `--ae2 <ae2-render> --rs <rs-render> --proof <folder>`
to recreate the drive and cover previews. The AE2 light is a position marker. The Refined Storage
lights come from its LED atlas.
