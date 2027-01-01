# Powah 6.2.10

All 107 block sprites and 39 placed model textures now use shared procedural drawings. I removed the
old block artwork, overlay layouts, model tables and direct block entries. The 62 unrelated recipe inputs
matched their pre-change hash, including the separate reactor GUI. The 15 native book screenshots stay
outside the build. No donor assets are needed to draw the pack.

## Source and placement

I inspected the pinned JAR's sprites, 106 blockstate files, 144 block models and client classes. I compared
the local BDcraft stone, ore, raw storage, metal, ice, lamp, furnace and dispenser materials. The new
recipes use the common rock, granular, ore, electrical, fitting, instrument and animation generators.
The mod uses multipart geometry and renderer-selected layers. I found no connected texture sheets.

- Local block models bind 99 sprites. FurnatorRenderer supplies the hot layer separately. It draws a
  bright cube behind the grille. MagmatorRenderer draws fluid through the central opening. The Magmator
  model includes 100 source faces using `#missing`, including internal faces. No model files were changed.
  Both cell cores, raw uraninite, legacy transmitter and wall, starter heater and orb glass have no direct
  local block-model binding. All seven remain available.
- CableModel uses a 64 by 32 layer with six connector orientations. Cable-to-cable joins use the JSON
  models. For external energy connections, RECEIVE uses the out sheet and EXTRACT uses the in sheet.
  I retained this mapping and the mirrored directions of the chevrons. The beam is a blurred, repeating
  strip tinted by rod tier. OrbModel draws the low-intensity charge cube around separately rendered items.
- CubeModel applies the seven part sheets to individual reactor blocks. ReactorModel draws the built
  48 by 64 by 48 cuboid with a 256 by 128 layer. Its power light, two fuel windows per side and six
  non-starter tier accents composite independently. Each model unit receives eight pixels at 128x,
  four at 64x. The largest output is 2048 by 1024.

## Visual pass and changes

I inspected the production drawings at both sizes alongside the originals, including all 34 animation
cells, the cable and part sheets, reactor base and overlay composites, beam and orb charge. I also checked
twelve repeated fields and projected model UVs for the cells, generators, solar panels, hopper, discharger,
cables, transmitter, orb, rod and gate. These views use orthographic face crops without game lighting.

- The first projections showed repeated partial fasteners across the thermo generator's centre braces.
  Those reuse the edge of the top face. I changed the outer two UV units to continuous rails.
  I also moved the solar panel fasteners over the rails so all four heads remain visible.
- The nitro crystal flash washed out the lightning bolt. I retained a darker, smaller bolt through
  the pulse. I added terminals to the reactor circuit ends and moved the lower bolts clear of the
  live fuel windows. I checked the combined tier, running and fuel layers again at both scales.
- I restored the fading rim of the spare orb glass and dropped isolated, low-alpha marks outside
  the cable UVs and below the legacy transmitter faces. The glass retains its opening and three
  opacity bands. The maximum difference from its softened source corners is 16 alpha levels.

## Checks and limits

The full Inkscape render and workshop verification passed all 208 generated paths at both sizes. The
route audit found no flagged dependencies. Run `python Workshop/reviews/check_powah.py OUTPUT PINNED_JARS`
against the raster tree and catalog. It verifies the source hash and inventory, 146 masks with the exceptions
above, 1,501 UV rectangles, 336 directional arrow positions, 32 overlaid reactor sides, nine exact
animation schedules, 34 cells and beam metadata. Ordered path and PNG hashes were

- 128x `bb14cd20e5232533d2853cf55d2aef007fd90690fe54e352254f840931fba65a`
- 64x `ed62c5e444d45edaae8f43231df14bfd1819e8df3e1d487022aaad7cd0da913f`

I did not run a client. Live multipart selection, renderer transforms, brightness, additive beam and
orb blending, fluid height, animation timing and visibility of the source model's missing faces remain
untested in game.
