# Block recheck checkpoint

See the [model checks](SOLID-FACES.md) and [renderer inventory](RENDERER-CANDIDATES.md).

Source commit [9fc85a4ca1](https://github.com/scatterlogical/Minecraft-IllustrativeArt/commit/9fc85a4ca152421528fdb7a628be94c08780d990).
The dependency check covers the registered block recipes. Read each report for the actual
visual checks, corrections and limits. Counts include atlases and strips once per texture path.
A guarded pack has a regression check against the rejected drawing routes. This says nothing
about game testing. The previous master archives and first-round reviews are superseded.

| Group | Namespaces | Paths | Old relief | Old exact grids |
| --- | ---: | ---: | ---: | ---: |
| Still flagged | 0 | 0 | 0 | 0 |
| Guarded with reports | 224 | 46,777 | 9,333 | 2,389 |

Old relief counts refer to the e240f1e build. They record the colour-region bevel route.
Exact grids are its first-frame recipes with 64 aligned equal rectangles on an eight-by-eight grid.
The two historical columns overlap. They help prioritise work. They do not measure current defects.
A flag applies to the whole namespace if any recipe depends on a rejected module.

## Still flagged

| Namespace | Paths | Old relief | Old exact grids | Report |
| --- | ---: | ---: | ---: | --- |

## Guarded with reports

| Namespace | Paths | Old relief | Old exact grids | Report |
| --- | ---: | ---: | ---: | --- |
| actuallyadditions | 179 | 163 | 119 | [Evidence](recheck-actually.md) |
| additional_lights | 6 | 0 | 0 | [Evidence](recheck-additional_lights.md) |
| advanced_ae | 41 | 40 | 22 | [Evidence](recheck-ae-machines.md) |
| ae2 | 207 | 183 | 98 | [Evidence](recheck-pilot.md) |
| ae2addonlib | 3 | 0 | 0 | [Evidence](recheck-ae-addons.md) |
| aeronautics | 59 | 12 | 0 | [Evidence](recheck-aeronautics.md) |
| aeroworks | 63 | 2 | 0 | [Evidence](recheck-aeroworks.md) |
| aether | 82 | 54 | 21 | [Evidence](recheck-aether.md) |
| allthecompressed | 14 | 9 | 0 | [Evidence](recheck-pilot.md) |
| allthemodium | 124 | 59 | 26 | [Evidence](recheck-world.md) |
| alltheores | 124 | 0 | 0 | [Evidence](recheck-alltheores.md) |
| allthetweaks | 5 | 4 | 2 | [Evidence](recheck-allthetweaks.md) |
| amendments | 4 | 0 | 0 | [Evidence](recheck-amendments.md) |
| another_furniture | 18 | 0 | 0 | [Evidence](recheck-pilot.md) |
| apotheosis | 20 | 13 | 3 | [Evidence](recheck-apotheosis.md) |
| apothic_enchanting | 86 | 1 | 1 | [Evidence](recheck-apothic_enchanting.md) |
| appmek | 1 | 1 | 0 | [Evidence](recheck-mek-addons.md) |
| aquaculture | 6 | 5 | 2 | [Evidence](recheck-pilot.md) |
| ars_additions | 30 | 17 | 2 | [Evidence](recheck-ars_additions.md) |
| ars_creo | 1 | 0 | 0 | [Evidence](recheck-ars_creo.md) |
| ars_elemental | 53 | 20 | 12 | [Evidence](recheck-world.md) |
| ars_nouveau | 223 | 173 | 24 | [Evidence](recheck-ars-nouveau.md) |
| ars_ocultas | 2 | 0 | 0 | [Evidence](recheck-ars_ocultas.md) |
| ars_technica | 5 | 0 | 0 | [Evidence](recheck-ars_technica.md) |
| arseng | 3 | 1 | 0 | [Evidence](recheck-ae-addons.md) |
| bellsandwhistles | 52 | 49 | 0 | [Evidence](recheck-bellsandwhistles.md) |
| bibliocraft | 74 | 6 | 0 | [Evidence](recheck-bibliocraft.md) |
| bigreactors | 287 | 148 | 112 | [Evidence](recheck-bigreactors.md) |
| biomesoplenty | 385 | 263 | 24 | [Evidence](recheck-biomesoplenty.md) |
| bits_n_bobs | 403 | 105 | 0 | [Evidence](recheck-bits-n-bobs.md) |
| blue_skies | 30 | 5 | 0 | [Evidence](recheck-track-compat.md) |
| botanypots | 61 | 0 | 0 | [Evidence](recheck-botanypots.md) |
| buildinggadgets2 | 8 | 4 | 0 | [Evidence](recheck-buildinggadgets2.md) |
| byg | 140 | 0 | 0 | [Evidence](recheck-track-compat.md) |
| cabletiers | 72 | 64 | 0 | [Evidence](recheck-rs-addons.md) |
| cataclysm | 142 | 53 | 31 | [Evidence](recheck-cataclysm.md) |
| charginggadgets | 5 | 0 | 0 | [Evidence](recheck-charginggadgets.md) |
| chipped | 12,040 | 0 | 0 | [Evidence](recheck-decor.md) |
| chisel | 5,050 | 0 | 0 | [Evidence](recheck-decor.md) |
| cloudglass | 32 | 0 | 0 | [Evidence](recheck-cloudglass.md) |
| coasterfins | 23 | 10 | 5 | [Evidence](recheck-coasterfins.md) |
| coastersengineered | 20 | 3 | 0 | [Evidence](recheck-coastersengineered.md) |
| coasterssimulatedextratypes | 8 | 3 | 0 | [Evidence](recheck-coasterssimulatedextratypes.md) |
| cobblegengalore | 21 | 0 | 0 | [Evidence](recheck-cobblegengalore.md) |
| compactmachines | 21 | 12 | 6 | [Evidence](recheck-compactmachines.md) |
| cookingforblockheads | 183 | 115 | 18 | [Evidence](recheck-cooking.md) |
| copycats | 8 | 6 | 0 | [Evidence](recheck-copycats.md) |
| create | 977 | 669 | 135 | [Evidence](recheck-create.md) |
| create_abyss | 11 | 7 | 0 | [Evidence](recheck-create_abyss.md) |
| create_aeronautics_ftb_chunks | 1 | 0 | 0 | [Evidence](recheck-create_aeronautics_ftb_chunks.md) |
| create_aquatic_ambitions | 5 | 1 | 0 | [Evidence](recheck-create_aquatic_ambitions.md) |
| create_central_kitchen | 15 | 15 | 4 | [Evidence](recheck-create_central_kitchen.md) |
| create_dd | 20 | 20 | 0 | [Evidence](recheck-track-compat.md) |
| create_dragons_plus | 6 | 2 | 2 | [Evidence](recheck-create_dragons_plus.md) |
| create_enchantment_industry | 34 | 0 | 0 | [Evidence](recheck-legacy.md) |
| create_high_seas | 26 | 7 | 0 | [Evidence](recheck-create_high_seas.md) |
| create_submarine | 66 | 16 | 0 | [Evidence](recheck-create_submarine.md) |
| createaddition | 75 | 72 | 21 | [Evidence](recheck-createaddition.md) |
| createdeliveryrequired | 23 | 0 | 0 | [Evidence](recheck-createdeliveryrequired.md) |
| creategeoresonance | 19 | 2 | 0 | [Evidence](recheck-creategeoresonance.md) |
| createpropulsion | 61 | 29 | 1 | [Evidence](recheck-createpropulsion.md) |
| createthrusters | 224 | 0 | 0 | [Evidence](recheck-legacy.md) |
| createtransmission | 5 | 1 | 0 | [Evidence](recheck-createtransmission.md) |
| crittersandcompanions | 2 | 2 | 0 | [Evidence](recheck-crittersandcompanions.md) |
| crystalix | 24 | 0 | 0 | [Evidence](recheck-crystalix.md) |
| dashpanels | 28 | 9 | 0 | [Evidence](recheck-dashpanels.md) |
| deeperdarker | 111 | 23 | 10 | [Evidence](recheck-deeperdarker.md) |
| disenchanting_table | 2 | 0 | 0 | [Evidence](recheck-disenchanting_table.md) |
| dndecor | 2,469 | 284 | 4 | [Evidence](recheck-dndecor.md) |
| domum_ornamentum | 53 | 8 | 3 | [Evidence](recheck-domum_ornamentum.md) |
| draconicevolution | 68 | 31 | 10 | [Evidence](recheck-draconicevolution.md) |
| dyenamics | 180 | 51 | 0 | [Evidence](recheck-world.md) |
| dyenamicsandfriends | 1,224 | 85 | 14 | [Evidence](recheck-pilot.md) |
| dysoncubeproject | 6 | 0 | 0 | [Evidence](recheck-dysoncubeproject.md) |
| easy_villagers | 1 | 0 | 0 | [Evidence](recheck-easy_villagers.md) |
| enderio | 190 | 51 | 2 | [Evidence](recheck-enderio.md) |
| energymeter | 32 | 0 | 0 | [Evidence](recheck-energymeter.md) |
| entangled | 2 | 1 | 0 | [Evidence](recheck-entangled.md) |
| everythingcopper | 97 | 93 | 19 | [Evidence](recheck-everythingcopper.md) |
| evilcraft | 86 | 52 | 19 | [Evidence](recheck-evilcraft.md) |
| excessive_utilities | 708 | 54 | 29 | [Evidence](recheck-excessive_utilities.md) |
| expandedae | 61 | 5 | 3 | [Evidence](recheck-ae-addons.md) |
| exposure | 16 | 3 | 0 | [Evidence](recheck-exposure.md) |
| extended_industrialization | 87 | 6 | 0 | [Evidence](recheck-extended_industrialization.md) |
| extendedae | 113 | 34 | 11 | [Evidence](recheck-ae-machines.md) |
| extradisks | 22 | 2 | 2 | [Evidence](recheck-rs-addons.md) |
| extrastorage | 22 | 18 | 5 | [Evidence](recheck-rs-addons.md) |
| farmersdelight | 205 | 171 | 41 | [Evidence](recheck-farmers.md) |
| farmingforblockheads | 12 | 0 | 0 | [Evidence](recheck-farmingforblockheads.md) |
| forbidden_arcanus | 202 | 43 | 8 | [Evidence](recheck-forbidden_arcanus.md) |
| forgeendertech | 3 | 0 | 0 | [Evidence](recheck-forgeendertech.md) |
| framedblocks | 24 | 19 | 0 | [Evidence](recheck-framedblocks.md) |
| ftbquests | 12 | 5 | 0 | [Evidence](recheck-ftbquests.md) |
| functionalstorage | 67 | 33 | 12 | [Evidence](recheck-functionalstorage.md) |
| gastronomancy | 1 | 1 | 0 | [Evidence](recheck-gastronomancy.md) |
| gatezero | 3 | 0 | 0 | [Evidence](recheck-gatezero.md) |
| handcrafted | 917 | 397 | 0 | [Evidence](recheck-world.md) |
| herbsandharvest | 527 | 44 | 0 | [Evidence](recheck-herbs.md) |
| hexcasting | 5 | 1 | 0 | [Evidence](recheck-world.md) |
| hostilenetworks | 11 | 6 | 5 | [Evidence](recheck-hostilenetworks.md) |
| iceandfire | 118 | 8 | 6 | [Evidence](recheck-iceandfire.md) |
| immersiveengineering | 538 | 332 | 94 | [Evidence](recheck-immersive.md) |
| industrialforegoing | 222 | 196 | 174 | [Evidence](recheck-industrial.md) |
| industrialization_overdrive | 4 | 0 | 0 | [Evidence](recheck-industrialization_overdrive.md) |
| integrateddynamics | 49 | 10 | 3 | [Evidence](recheck-integrateddynamics.md) |
| integratedscripting | 5 | 0 | 0 | [Evidence](recheck-integratedscripting.md) |
| integratedterminals | 5 | 0 | 0 | [Evidence](recheck-integratedterminals.md) |
| interdimensionalwirelesstransmitter | 18 | 17 | 0 | [Evidence](recheck-rs-addons.md) |
| interiors | 23 | 3 | 0 | [Evidence](recheck-interiors.md) |
| justdirethings | 130 | 30 | 11 | [Evidence](recheck-justdirethings.md) |
| kubejs | 56 | 5 | 2 | [Evidence](recheck-kubejs.md) |
| laserbridges | 6 | 0 | 0 | [Evidence](recheck-laserbridges.md) |
| laserio | 4 | 4 | 0 | [Evidence](recheck-laserio.md) |
| ldlib2 | 4 | 0 | 0 | [Evidence](recheck-ldlib2.md) |
| let_it_walk | 23 | 10 | 0 | [Evidence](recheck-let_it_walk.md) |
| little_big_redstone | 73 | 32 | 32 | [Evidence](recheck-little-big-redstone.md) |
| livingthings | 3 | 0 | 0 | [Evidence](recheck-livingthings.md) |
| logisticsnetworks | 2 | 1 | 0 | [Evidence](recheck-logisticsnetworks.md) |
| lootr | 35 | 8 | 8 | [Evidence](recheck-lootr.md) |
| luminax | 16 | 0 | 0 | [Evidence](recheck-luminax.md) |
| mahoutsukai | 26 | 8 | 1 | [Evidence](recheck-mahoutsukai.md) |
| mcwbridges | 7 | 6 | 0 | [Evidence](recheck-macaw.md) |
| mcwdoors | 450 | 302 | 62 | [Evidence](recheck-macaw.md) |
| mcwfences | 59 | 5 | 0 | [Evidence](recheck-mcwfences.md) |
| mcwfurnitures | 17 | 0 | 0 | [Evidence](recheck-mcwfurnitures.md) |
| mcwholidays | 203 | 94 | 19 | [Evidence](recheck-mcwholidays.md) |
| mcwlights | 57 | 20 | 0 | [Evidence](recheck-mcwlights.md) |
| mcwpaths | 146 | 1 | 0 | [Evidence](recheck-macaw.md) |
| mcwroofs | 29 | 2 | 0 | [Evidence](recheck-mcwroofs.md) |
| mcwtrpdoors | 157 | 95 | 17 | [Evidence](recheck-macaw.md) |
| mcwwindows | 159 | 97 | 65 | [Evidence](recheck-macaw.md) |
| megacells | 37 | 32 | 21 | [Evidence](recheck-ae-addons.md) |
| mekanism | 541 | 462 | 137 | [Evidence](recheck-mekanism.md) |
| mekanismcovers | 2 | 2 | 1 | [Evidence](recheck-mek-addons.md) |
| mekanismgenerators | 52 | 32 | 12 | [Evidence](recheck-mekanismgenerators.md) |
| mekmm | 212 | 49 | 0 | [Evidence](recheck-mekmm.md) |
| merequester | 2 | 0 | 0 | [Evidence](recheck-ae-addons.md) |
| merrymaking | 203 | 37 | 1 | [Evidence](recheck-merrymaking.md) |
| mffs | 17 | 0 | 0 | [Evidence](recheck-mffs.md) |
| mininggadgets | 5 | 5 | 3 | [Evidence](recheck-mininggadgets.md) |
| mob_grinding_utils | 40 | 8 | 0 | [Evidence](recheck-mob_grinding_utils.md) |
| modern_industrialization | 278 | 0 | 0 | [Evidence](recheck-legacy.md) |
| moderndynamics | 4 | 0 | 0 | [Evidence](recheck-legacy.md) |
| modularbees | 30 | 0 | 0 | [Evidence](recheck-modularbees.md) |
| modularrouters | 10 | 2 | 2 | [Evidence](recheck-modularrouters.md) |
| moonlight | 14 | 4 | 0 | [Evidence](recheck-moonlight.md) |
| morered | 79 | 37 | 8 | [Evidence](recheck-morered.md) |
| mysticalagriculture | 230 | 58 | 22 | [Evidence](recheck-mysticalagriculture.md) |
| mysticalautomation | 14 | 1 | 1 | [Evidence](recheck-mysticalautomation.md) |
| natures_spirit | 68 | 12 | 0 | [Evidence](recheck-track-compat.md) |
| naturesaura | 109 | 3 | 0 | [Evidence](recheck-naturesaura.md) |
| neovitae | 342 | 28 | 8 | [Evidence](recheck-neovitae.md) |
| numismatics | 39 | 2 | 0 | [Evidence](recheck-numismatics.md) |
| occultism | 114 | 29 | 2 | [Evidence](recheck-occultism.md) |
| offroad | 11 | 7 | 0 | [Evidence](recheck-offroad.md) |
| oritech | 431 | 0 | 0 | [Evidence](recheck-legacy.md) |
| oritechthings | 7 | 1 | 0 | [Evidence](recheck-oritechthings.md) |
| parcool | 1 | 1 | 0 | [Evidence](recheck-parcool.md) |
| pipez | 5 | 5 | 0 | [Evidence](recheck-pipez.md) |
| pneumaticcraft | 72 | 13 | 0 | [Evidence](recheck-pneumaticcraft.md) |
| powah | 146 | 66 | 14 | [Evidence](recheck-powah.md) |
| productivebees | 679 | 74 | 36 | [Evidence](recheck-bees.md) |
| productivemetalworks | 94 | 0 | 0 | [Evidence](../../Packs/productivemetalworks/block-reviews.json) |
| productivetrees | 2,598 | 190 | 74 | [Evidence](recheck-world.md) |
| quark | 431 | 335 | 106 | [Evidence](recheck-quark.md) |
| railcraft | 714 | 353 | 109 | [Evidence](recheck-railcraft.md) |
| railways | 699 | 696 | 154 | [Evidence](recheck-railways.md) |
| rangedpumps | 3 | 0 | 0 | [Evidence](recheck-rangedpumps.md) |
| rechiseled | 656 | 0 | 0 | [Evidence](recheck-legacy.md) |
| rechiseledcreate | 196 | 0 | 0 | [Evidence](recheck-rechiseledcreate.md) |
| redstone_computer | 1 | 0 | 0 | [Evidence](recheck-redstone_computer.md) |
| redstonepen | 26 | 5 | 1 | [Evidence](recheck-redstonepen.md) |
| refinedstorage | 453 | 420 | 20 | [Evidence](recheck-world.md) |
| refinedstorage_mekanism_integration | 6 | 1 | 0 | [Evidence](recheck-mek-addons.md) |
| refinedtypes | 35 | 3 | 0 | [Evidence](recheck-rs-addons.md) |
| refurbished_furniture | 475 | 249 | 0 | [Evidence](recheck-refurbished-furniture.md) |
| relics | 1 | 0 | 0 | [Evidence](recheck-relics.md) |
| reliquary | 14 | 12 | 2 | [Evidence](recheck-reliquary.md) |
| restrictions | 6 | 0 | 0 | [Evidence](recheck-restrictions.md) |
| rftoolsbase | 10 | 1 | 1 | [Evidence](recheck-xnet.md) |
| rftoolsbuilder | 38 | 34 | 4 | [Evidence](recheck-rftoolsbuilder.md) |
| rftoolspower | 62 | 49 | 17 | [Evidence](recheck-rftoolspower.md) |
| rftoolsstorage | 8 | 2 | 2 | [Evidence](recheck-rftoolsstorage.md) |
| rftoolsutility | 59 | 58 | 18 | [Evidence](recheck-rftoolsutility.md) |
| rootsclassic | 21 | 3 | 0 | [Evidence](recheck-rootsclassic.md) |
| sable_kardanwelle | 1 | 1 | 0 | [Evidence](recheck-sable_kardanwelle.md) |
| sabletrees | 3 | 0 | 0 | [Evidence](recheck-sabletrees.md) |
| sauce | 6 | 1 | 0 | [Evidence](recheck-sauce.md) |
| sawmill | 11 | 0 | 0 | [Evidence](recheck-sawmill.md) |
| securitycraft | 141 | 17 | 7 | [Evidence](recheck-securitycraft.md) |
| sfm | 23 | 3 | 2 | [Evidence](recheck-sfm.md) |
| sgearmetalworks | 1 | 0 | 0 | [Evidence](recheck-legacy.md) |
| silentgear | 92 | 0 | 0 | [Evidence](recheck-legacy.md) |
| simplylight | 150 | 18 | 0 | [Evidence](recheck-simplylight.md) |
| simulated | 176 | 30 | 0 | [Evidence](recheck-simulated.md) |
| simulatedcoasters | 31 | 5 | 0 | [Evidence](recheck-simulatedcoasters.md) |
| sliceanddice | 8 | 5 | 0 | [Evidence](recheck-sliceanddice.md) |
| solargeneration | 14 | 0 | 0 | [Evidence](recheck-solargeneration.md) |
| sophisticatedbackpacks | 12 | 11 | 0 | [Evidence](recheck-sophisticatedbackpacks.md) |
| sophisticatedcore | 2 | 0 | 0 | [Evidence](recheck-sophisticatedcore.md) |
| sophisticatedstorage | 177 | 0 | 0 | [Evidence](recheck-legacy.md) |
| starbunclemania | 14 | 4 | 0 | [Evidence](recheck-starbunclemania.md) |
| stevescarts | 82 | 80 | 64 | [Evidence](recheck-stevescarts.md) |
| storagedelight | 398 | 0 | 0 | [Evidence](recheck-cabinets.md) |
| structurize | 194 | 66 | 64 | [Evidence](recheck-structurize.md) |
| supplementaries | 629 | 93 | 10 | [Evidence](recheck-supplementaries.md) |
| sushigocrafting | 40 | 3 | 0 | [Evidence](recheck-sushigocrafting.md) |
| tempad | 12 | 8 | 1 | [Evidence](recheck-tempad.md) |
| tesseract_api | 1 | 0 | 0 | [Evidence](recheck-tesseract_api.md) |
| tfc | 100 | 0 | 0 | [Evidence](recheck-track-compat.md) |
| theurgy | 39 | 6 | 1 | [Evidence](recheck-theurgy.md) |
| titanium | 6 | 0 | 0 | [Evidence](recheck-industrial.md) |
| torchmaster | 3 | 0 | 0 | [Evidence](recheck-torchmaster.md) |
| treetap | 10 | 4 | 0 | [Evidence](recheck-treetap.md) |
| twilightforest | 540 | 216 | 40 | [Evidence](recheck-twilight.md) |
| undergarden | 179 | 13 | 2 | [Evidence](recheck-undergarden.md) |
| utilitarian | 19 | 8 | 4 | [Evidence](recheck-utilitarian.md) |
| vegandelight | 18 | 0 | 0 | [Evidence](recheck-vegandelight.md) |
| waystones | 22 | 21 | 0 | [Evidence](recheck-waystones.md) |
| xnet | 57 | 57 | 36 | [Evidence](recheck-xnet.md) |
| xtonesreworked | 549 | 0 | 0 | [Evidence](recheck-decor.md) |
| xycraft_machines | 202 | 19 | 0 | [Evidence](recheck-xycraft-machines.md) |
| xycraft_override | 82 | 1 | 0 | [Evidence](recheck-xycraft-override.md) |
| xycraft_world | 104 | 0 | 0 | [Evidence](recheck-xycraft-world.md) |
