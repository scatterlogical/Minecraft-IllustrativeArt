# Immersive Engineering 12.4.2-194, NeoForge 1.21.1

The old block layouts and direct drawing data are gone. The 538 block paths now use shared materials with
separate drawings for the machine parts, fittings, timber, masonry, warning signs, liquids and shader layers.
The 89 aperture masks describe transparency only. The item, GUI and entity entries are unchanged.

I inspected the pinned JAR's sprites, blockstates, inherited models, nested split models, OBJ faces and MTL
texture aliases. I compared the material scale, chipping, rivets, glazing and lighting to the user's BDcraft
stone, wood, ores, metals, glass and machinery. Renderer inspection covered configurable faces, conveyor and
dye selection, furnace heat and pouring, turret recoil, wheel, drum and fan rotation, gauges and shader layers.

I inspected the 128x and 64x exports, including occupied atlas regions, mixed walls, crops, doors, signs and
scaffolds. I compared stock and both outputs on 152 material combinations from 93 OBJ paths using 117 block
textures. I also checked 96 compatible JSON models and all 23 mounted warning signs. I inspected every frame
of the four belts, paper, glow and fire, and sampled the start, middle section and end of each liquid strip.

The first projections showed misplaced hot metal on the arc furnace, rotated brickwork, clipped blueprints
and several misplaced ports. I repainted the electrode ends and preheater vents, corrected the brick courses,
fan, energy meter lamp, gun opening and workbench gauge, and aligned the lifting forks. The crusher and
refinery use a different lower socket position from the mixer and fermenter. I corrected both sizes of base
and rechecked the joins across their separate UV sheets. I also adjusted the lamp glass, plant stems and
belt stitches. Mixed walls exposed changes of shade halfway across a brick. I fixed the wraparound bricks
and kept complete bricks variable. The shared rock and granular generators now optionally vary only interior
features. Their 648 default comparison cases produced unchanged SVGs.

Both resolutions passed dimension checks, all 89 required footprints, 29 state groups and the 29 animation
timelines covering 779 frames. In each size 467 images matched the stock occupied mask at every source
pixel centre. Differences include the new foliage, signs, stencils, fire and scaffold openings. All eight
variants in six continuous finishes agree at the edges. Four running bonds match at every split brick.

These are source, raster and offline projection checks. OBJ views show raw groups together. They omit
client callbacks, splitting, mirror transforms, live motion, lighting, tint and external textures for the
sawblade item and vanilla amethyst. I did not test in Minecraft. Banner shaders index the vanilla base by
pixel, so the banner base must match the export resolution. I checked the supplied 512-pixel base for 128x.

Run `python Workshop/reviews/check_immersive.py OUTPUT PINNED_JARS --evidence PROOFS` on the PNG tree.
Use `--angles 34 -146` for front and reverse comparisons. The ordered PNG fingerprints are

- 128x `288a13a2168e1dcca6969874fcbd6656bf5a9b8e1bb83404583e478d433056f0`
- 64x `be336120131983adb302b993385e490d76678f83cb689c2085c7ee45157f839c`

Clean export follow-up. The workbench let seven drawings reuse identical clip IDs when repeating smelter
sections and treated window surrounds. Shared each identical definition and added a test that rejects
conflicts. Both production ZIPs now pass. The block fingerprints above still match, as do all 621 unrelated
entries at each size.
