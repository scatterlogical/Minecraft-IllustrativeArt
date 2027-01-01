# Excessive Utilities 1.11.0, build 69

The pinned JAR contains 716 block PNGs. Shared recipes now draw 708. The remaining eight are transparent
Athena glass interiors, left native. The old block renderer, layouts and block entries in the artwork tables
were removed. The serialized drawing or table entry for each of the 210 non-block paths was unchanged.

## Sources and drawing

I examined the JAR's blockstates and model parents, including the 16 redstone lantern models. I read the
drum and spike OBJ and material definitions used by 14 models. The two drum meshes use different lid UVs
and a separate fluid-tinted wall layer. I checked ClientEvents, ModBlockStateProvider and the block entity
renderers for selections and dynamic details including the rotating manual mill item, quarry beam, QED,
rainbow rays, spawner entity, creative harvest text and range previews. Lapis Caelestis intentionally
remains white for client tinting.

I compared the originals with local BDcraft references for stone, bricks, planks, ores and mineral blocks,
lamp lattice, glass, metal, spawner, rails, furnace and enchanting table. The recipes compose rock, granular,
timber, masonry, vegetation, magic, hardware and carved ribbons. A shared instrument module supplies inset
lenses, bands, fittings, digit segments and repeated parts. The sixteen furnace generators share their shell,
with fuel-specific sides and separate fire apertures. No JAR or reference archive is used to draw.

## Visual review and corrections

I inspected every drawn path at both native sizes beside the original, including all 224 dyed faces. I also
checked all 179 animation cells, 16 assembled lantern levels, machine overlays, the six drum walls with a
sample blue fluid tint and nine simulated 3 by 3 Athena fields. The checks exposed these issues.

- Gaps in the conveyor and rainbow stripes let the background show through. Both now have solid backing.
- The player chest had three extra tabs. The lantern needed four windows onto the indexed power strip.
  I corrected both and checked the cutouts and the assembled readings again.
- I tightened the ender lily shoot, resized the red orchid, separated the darker mineral faces and adjusted
  the lattice, spawner braces, snow globe, lava mill, actuator, resonator, portal and low compression levels.
- Connected glass had interrupted inner lines. I joined them across the corner quadrants, adjusted the
  ethereal and swirl motifs, aligned the diagonal timber period and restored missing stone and rainbow
  borders. I inspected the affected faces and joined fields again.

## Verification and limits

Both sizes passed checks on 503 opaque and 205 masked paths, 291 distinct texture and UV combinations,
44 changed state pairs, all six drum layer pairs, both OBJ lid footprints, 16 compression levels and eight
stages of each plant. The 33 strips matched the source playback metadata and used distinct frames in
clipped sheet cells. I also compared 17 representative 128x SVGs in Inkscape and Sharp. The largest mean
absolute channel difference over grey was under 0.07 on a 0 to 255 scale.

Run `python Workshop/reviews/check_excessive_utilities.py OUTPUT PINNED_JARS` against the PNG tree to
repeat the stock inventory, model, coverage, frame, state and instrument checks. Ordered path and PNG
hashes from the local Sharp renders were

- 128x `972f1d0d3bc8f0710d33ce98bf5be1cf6afc98ff7ff4df172514e36b686f70f4`
- 64x `9dff5d73e65bf117ef10310b2d0ca875e0470aa9ffd50daa40fee992dae5c54d`

Of 35 Athena blockstates, 34 have populated sprite sets. The JAR ships a reinforced_glass state without
a model or sprites. Reinforced dark glass is present. The creative and player chest models lack a texture
binding for the latch underside. Some generator bottoms and QED and flux crystal active sprites have no
direct model binding. I preserved the shipped sprite inventory and left model definitions untouched.

The model coverage check resolves local elements and implicit UVs, excluding inherited vanilla boxes.
This was a two-dimensional review. Client lighting, transparency sorting, fluid colours, live connected
selection, moving renderers and animation timing still need in-game confirmation.
