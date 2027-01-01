# Macaw's model and material checks

I compared the JAR sprites, variants, model parents and explicitly mapped face regions with the vanilla
BDcraft door, ironwork, plank, trapdoor and glass references. The shared openings module draws rails, spars,
short and long hinges, braces and glazing. The recipes choose these parts according to the individual design.
The only imported masks in these three packs are the stepped UV islands of the Western doors and the tied
curtains. The openings and glass highlights are independently drawn.

## Doors 1.1.5

I inspected representatives of each design including the paired shoji textures, the upper and lower images
and the portcullis pieces. I projected closed and open barn, waffle, Western and portcullis assemblies
alongside the stock models. I widened the crossbars to fill the sampled strips, shifted the modern glazing
inward by a pixel, restored the lower edge of the waffle cutout, added the Western pivot and moved handles
away from the top edge UV. I drew the handles last where raised panels had covered them.

All 450 recipes passed both production sizes. The solid region check first found 11 exposed modern edges.
All 1,488 fully covered regions passed after correction. All 252 unrelated assets matched at both sizes.
The JAR includes a cherry waffle door blockstate referencing four absent models. It supplies no corresponding
cherry waffle PNGs. I left this upstream discrepancy open. The two doornew sprites and standalone glass image
lack local model references, so I inspected those as flat artwork only.

## Trapdoors 1.1.5

I examined all 18 designs including the metal warning hatch, separated slats, glass and paper and assembled
both states of the beach and mystic models. I added the missing metal fasteners and narrowed the beach opening
by two output pixels at 128x. That corrected ten strips sampled by the thickness faces. All 157 recipes passed
at each size with 222 solid regions retained. Two references outside the pack were skipped. All 12 other
assets matched at both sizes.

## Windows 2.4.2

The shutter face uses eleven units of the atlas. Its return uses the last two. I checked the shutter, curtain,
pane and mosaic sheets and projected the oak and birch models in both states. The first pass cut apertures
in three solid shutters. I restored the pale birch infill, dark oak panels and iron-strapped spruce separately.
The one-way glass has a solid back and translucent front. I also corrected the different brown mosaic opacity
and removed a reflection that ended abruptly between stacked panels. All 159 recipes passed at each size
with 2,424 solid regions retained. All five other assets matched.

## Reproduction and limits

Use the folders containing assets as the PNG roots. Run the scripts from the repository root.

    python Workshop/reviews/check_uv.py mcwdoors JAR PNG128 PNG64
    node Workshop/reviews/check_openings.cjs SOURCE_ASSETS BUILT_ASSETS doors.png mcwdoors oak_barn_door oak_waffle_door
    node Workshop/reviews/check_openings.cjs SOURCE_ASSETS BUILT_ASSETS hatches.png mcwtrpdoors oak_beach_trapdoor

The region test checks alpha at 128 for unique fully covered rectangles in explicit local JSON faces.
It skips partial, implicit and subpixel regions. The model previews apply the selected blockstate rotations
and use binary alpha. They do not simulate blending, lighting, motion or gameplay. I sampled colour variants
visually and checked all paths programmatically. I have not run Minecraft.

## Paths and Pavings 1.1.1

I checked the 146 source textures and the stone, engraved, stair, carpet, plank and paving models.
I compared them with vanilla BDcraft stone, brick, moss, cut stone, wood and granular ground. The cutout
pavers use their actual paving courses and model silhouettes. Both wooden planks on the model use the same
six-unit interval. I kept the two strips in the texture. I replaced the flat central diamond with stone
planes and added a second lip to the clover. The cobbled deepslate dumble mask was displaced by one unit in
the stock sprite relative to the model. I aligned it to the shared dumble parent and inspected that assembly
beside the andesite version.

I compared stock and generated assemblies for six paving layouts, the second dumble material and oak
planks. I examined the full faces by design at 128x including soil, gravel, podzol, both sands, running
bond and moss. Both production sizes passed, including 4,784 fully covered explicit regions. The check
excluded two references outside the pack and 52 partial or subpixel regions. I did not test every material
in both stair orientations or playtest the mod.

## Bridges 3.1.2

The seven local textures supply the iron plate, mesh deck, X brace, horizontal and hanging leads, stepped
lead and red wood. I resolved the iron middle, pillar and rope parents and compared the faces with the
chain, log, plank and metal references. The stair and level ropes sample different vertical intervals.
I corrected the lower branch of each rope loop and rotated the grain on the stripped wood after the first
export. The new iron span, pier, oak level span and oak stair were projected alongside the pinned models.
The remaining wood on those assemblies comes from Minecraft references in the models. Both exports matched
all seven source silhouettes, all 169 solid regions and the three unrelated files. I did not test a bridge
spanning multiple chunks in a client.
