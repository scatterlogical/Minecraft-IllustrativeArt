# Central Kitchen 2.6.2b with Create 6.0.10

Replaces the prior review for all 15 placed textures. These are renderer partials, with no local blockstates.
Checked the renderer and visual mixins, chef overrides, DungeonBlazeChefRenderOverride, CCKSpriteShifts,
Create's BlazeBurnerRenderer, five head parents, two hat shapes with four finishes and the OBJ bindings.
Used the original sheets and PureBDcraft wool, Blaze and fire for comparison. Kept the separate particle unchanged.

The first projection hid the eyes behind the band. Lowered and compressed the expression to fit the visible
face. Inert has closed eyes, idle has open eyes and kindled active adds a lit grin. Seething keeps the pair
in violet. Both rod sizes sample the first two units of the active cheek with flipped V. Inspected this crop
in green and violet. Broke up the first evenly pointed flame ribbon with bent tips and a detached ember.
Corrected a fractional overshoot at the last pleat after the exact alpha check failed.

Extract both JARs together. Run kitchen.cjs with the extracted assets directory and a PNG destination
to compare the five assembled dungeon states and six standalone hats at stock, 128x and 64x. Run
check_kitchen.py with the Central Kitchen JAR after production. Both sizes pass all 13 exact masks,
equal scroll quadrants in both axes, matching heat silhouettes and distinct expressions with fixed sides.
Both inventories match. Only the intended 15 PNGs changed. Offline projections do not simulate moving rods,
shader sampling or Flywheel. No in-game test.

0edbf7112281073a93ce8cd378b539f31b149ad7ead11c76d4d6bddaddf17ada  out/create_central_kitchen/dist/Illustrated-create_central_kitchen-128x.zip
596af6dc1053f3d138c7838972c8355c8891c7b675055d0f0d8bea085747d941  out/create_central_kitchen/dist/Illustrated-create_central_kitchen-64x.zip
