# Deeper and Darker 1.4.1 on NeoForge 1.21.1

I traced the 97 block textures and added ten Gloomslate Pot sheets and four sign sheets. The sign
sprites in the JAR are outside the mod namespace. DDBlocks registers bare bloom and echo WoodTypes.
I kept canonical copies in the pack and bound the four Minecraft paths explicitly. Combined packaging
checks identical bytes and rejects an unrelated Minecraft sign. The eight sherd glyphs plus the plain
side and neck follow GloomslatePotRenderer and GloomslatePotModel. The item shares those patterns.
The emotion pots are mobs. Two glooming sculk sprites have no local model selection.

I compared the source with the vanilla reference's stone, sculk, wood, foliage, pot and glass treatments.
The new ore beds use the same shared rock drawing as their host. Colony mouths, two separate jaw
states, root buds, five blossoms above the actual stems, panelled doors and the net for the ancient vase
replace unrelated reliefs. The biting state changes the top alone. I checked the door halves together,
repeated bark, planks, stone, ore, leaves, sculk, bricks and portal, plus connected vine sections.

Two model corrections are confined to this namespace. The reference honey parent uses its own honey
for both amber layers. I rebound the inset and shell, kept translucent rendering and checked the alphas
against stock. The reference flower pot leaves holes under the stock potted stem UVs. I retained the
two cuboids and culling, and mapped only this pot onto spare clay and soil panels on its stem sheet.
The echo sapling still inherits the reference flower pot cross.

I inspected both production sizes, the 17 strips and 12 source/export model pairs at each size.
First renders had horizontal bark, clipped sapling branches and grain spilling past sign islands.
I rotated the bark, composed a branching crown and clipped each board. I shortened the tip bend,
restored orange root buds and adjusted the tendril pulse. The filled porous side originally became
indistinguishable from the cap. It now retains the two filled sockets. The first amber face read as
wavy wood. I changed it to faceted resin with glints and air bubbles. I inspected the revisions again.

## Reproduction and limits

Use the pinned JAR and both production ZIPs. Run Workshop/reviews/check_uv.py with deeperdarker,
the JAR and the two ZIPs. It counted 149 blockstate files, 301 models, 32 solid and eight partial
or subpixel regions with zero lost solid regions. Run Workshop/reviews/check_deeperdarker.py with
the JAR and --previous pointing at the old standalone ZIP directory. Both sizes passed the 76-frame
playback, plant joins, fill progression, atlas and scoped combined packaging checks. All 161 unrelated
PNGs per size matched byte for byte. Each archive has 272 canonical textures and four sign aliases.

For the visual pairs run Workshop/reviews/deeperdarker-models.cjs with the extracted JAR assets directory
including the vanilla reference under minecraft, the extracted output assets directory and a PNG destination.
The orthographic probe uses alpha testing. It cannot reproduce translucency sorting, biome colour, client
animation, sign text, fossilized amber contents, dynamic pot placement or shader behaviour. No client run.

The [shared sign revision](recheck-signboards.md) supersedes the original hashes.

- 128x ZIP SHA-256 fa697eb16ac7e18d06e21caeb9047f31faf663dd99b6db68b908daf9f053c69c
- 64x ZIP SHA-256 948e63a7760df5b87ed78d566ae1cadd309c0a7836ccf925e315f58bd64441ef
