# Independent block recipe review

These five namespaces now contain 1,469 explicit block recipes. The counts refer to texture paths, so a
separate mask, atlas or animation counts once. The render inputs are the recipe and its shared components.
I used the pinned mod JARs and vanilla PureBDcraft as references. I had no comparison copy of the ATM pack.

I checked native 128x and 64x PNGs next to enlarged source sprites. For dye families I inspected each distinct
design and selected alternate colours. The automated raster checks covered every variant at both sizes.
The assembled views below refer to 2D composites. I have not run a Minecraft client or a shader pack.

## Applied Energistics 2 19.2.17

207 paths. I followed blockstate variants, multipart selections, model parents and face UVs. I read the custom
glass, drive, crafting, paint, bridge and pylon models and the cell LED, sky chest and press renderers. The
material references included quartz, amethyst, polished blackstone, iron block, furnace, glass and TNT.

I reviewed all 207 designs and the nonblank animation frames. The first comparison showed similar pillar ends
and a purple shine on certus. I differentiated the ends and kept the pink reflection on fluix. The controller's
light quad draws before its casing, so I cut matching channels through that casing. I also inset quantum link
glass to the 2..14 model bounds, restored the assembler's low-alpha light and checked the wireless indicator
order. The JAR selects the amber has-channel status tile in both lit states. Their aerial cap still differs.

I checked the controller overlays, three-part pylon, connected glass, crafting light and animated ring and
cube against their bases. All 23 animation timelines and blank-frame phases match the JAR. The hand-drawn
pulses follow new grooves, so their exact routes differ from stock. Live LED blending, the moving press,
controller arrangements in 3D and shader-dependent treatment of the assembler light remain client checks.

## Aquaculture 2.7.22

Six paths. WormFarmBlock and its multipart level models use the composter level and a two-unit rim.
I compared the composter, plank and mineral surfaces to their vanilla counterparts. I corrected overflowing
slats, then inspected all six faces and a compost-in-rim composite. The worms stay inside the working opening.
I found the fish trap sprite but no matching model or class reference in this JAR. Its drawn openings are
verified on the flat texture only.

## All The Compressed 4.4.0

14 paths. The generated blockstate code and model templates pair a host and a separate compression layer.
The grass top does not request a biome tint. I used the vanilla grass, stone and metal fastener treatments,
drew nine stages of binding, and kept the blaze bundle ends separate from their longitudinal rods.
I inspected every face, all nine layers against alternating grass and flint, a grass repeat and the five antimatter
frames. I retained the 8-tick interpolated return sequence. These composites cover the selected hosts only.

## Another Furniture integration

18 paths. Dyenamics and Friends 2.2.2 supplies all 18 sprites here. The Cherenkov item model supplies
the fabric through the all slot of another_furniture:item/template/curtain. Each sprite is a 64-square item
atlas. The five placed fabric sprites per dye are in dyenamicsandfriends. I drew separate folds and hems
on the islands, corrected a lower-left mask mismatch at 64x and checked all 18 against stock. Their cutout
footprints match at both sizes. The optional base mod and its item parent are absent from the pinned set.
The exact assembled item and player-facing orientation still need a client check.

## Dyenamics and Friends 2.2.2

1,224 paths. I checked integration registration and the available model references, including Create seats
and sails, Handcrafted cushion, Supplementaries presents, Productive Bees petrified honey and the embedded
candle and sack templates. I used vanilla wool, glass, candle, lantern, glazed clay, honey and planks as
material references. I inspected the distinct face designs, including the smaller nine-dye families.
I adjusted cushion boundaries, overlapped the shingle courses, rebalanced glazing and corrected the curtain
folds and colour. The comparison exposed stair steps along the open panels, where I had retained the
16-pixel outlines too literally. The new free edges interpolate between the original cells. I compared all
36 open halves with their source silhouettes at the original resolution and checked that the two halves
meet pixel for pixel at 128x and 64x. The other 54 panels and all 18 item atlases retain their exact
cutouts. I inspected a mirrored pair alongside a closed pair in Cherenkov. The beaded strings have
new silhouettes. They are not identical alpha masks. Several optional parents including Another Furniture
and Furnish were unavailable, so those shapes were checked against sprites and available child references.
I did not visually compare all 1,224 colour permutations.

## Repeatable checks

Run the workshop raster and state checks, then run
`python Workshop/reviews/check_pilot.py <render-directory> <mods-directory> --proof <output-directory>`.
This expects the workshop catalogue and both PNG trees. It checks selected atlas footprints, animation timing,
the occupancy of all controller light and conflict passes, pylon partitions, dye channels, 15 glass masks and
108 curtain masks. The proof PNGs show flat assemblies at each native resolution. The script deliberately
does not assign aesthetic approval.

A clean production run subsequently flagged the intentionally dark phases in five AE2 overlays.
I marked the 40 empty frames from their pulse schedules in the export metadata. The JAR comparison
and production checks now pass at both sizes, including 480 unchanged non-block entries per size.
