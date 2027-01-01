# Applied Energistics add-on rechecks

I compared the mod originals with vanilla BDcraft iron, copper, redstone lamp, daylight
detector, observer, glass, amethyst and water references. I inspected all 106 block paths
and all 142 stored animation frames at both native sizes. The local SVG raster tests passed
at 128x and 64x, including the model occupation masks at the alpha threshold and all playback
metadata. This was a flat review. It does not test shader effects, runtime connection changes,
interpolation between frames or fluid motion inside Minecraft.

## AE2 Addon Lib 1.0.3

I used the nested library in AdvancedAE 1.6.12. WaterBasedFluidType supplies the three sprites
and leaves underwater rendering to vanilla. QuantumInfusionFluidType applies 0xff7362d3. I
checked neutral channels, opacity and two-by-two repeats with that tint. The first still pool
was too crowded. I reduced the number of cells and checked the new spacing through all frames.
Flowing water keeps the double-width frame at 256 or 128 pixels.

## Ars Energistique 2.1.1-beta

ArsEngClient shares the five label slots between regular and portable drives. I checked these
and the source acceptor's centre, also sampled at UV 2..14 and 5..11 by its cable model. The
jar uses a separate foot and small bridge and connector faces. Ars Nouveau supplies the glass
and neck, with source drawn by MESourceJarBlockEntityRenderer. No further change was needed.

## ME Requester 1.5.0

RequesterBlock.updateBlockStateFromBlockEntity selects the active face. I checked horizontal
and vertical rotations, the recessed UV 3..13 behind four-unit cheeks and both 16 and 2 tick
frames. The pink keypad stays in the visible central 4..12 area. No further change was needed.

## Expanded AE 2.1.1

I followed ExpCraftingUnitModelProvider into AE2 LightBakedModel and CraftingCubeBakedModel.
The three-unit edge strips and corners frame the coloured traces on the formed CPU. I
inspected all 20 assembled tiers at both sizes, plus the unformed faces. The 1m accelerator
and its light share a 38-frame colour sweep. I checked port states and the provider arrow
against its facing model. The port also ships loose side sprites while the model uses
generics/side. Both are covered. No further change was needed after assembly.

## MEGA Cells 4.11.0

MEGACraftingUnitModelProvider uses six lamp overlays and inherits the AE2 monitor light.
I checked each CPU assembly, the five charge levels, metal blocks, interfaces and provider
directions. I checked MEGACellsClient's drive registrations and combined the seven sleeve
rows and five two-unit insert rows using the model UVs. All 35 combinations closed cleanly
and the tops and undersides have matching reversed UVs. I checked both miscellaneous labels
separately. No further change was needed after assembly.

Run `python Workshop/reviews/check_ae_addons.py <render> <mods> --proof <folder>` to repeat
the comparisons and save the formed CPU and cartridge previews. Use `--pack <namespace>`
for render trees covering only one add-on.
