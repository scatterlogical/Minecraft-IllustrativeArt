# Scatternauts block workshop

Open out/Block-Workshop.html offline to edit a preset. Click a tile, change parameters,
check the 128x tiles in single, 3 by 3 or 5 by 5 repeats.
The SVG and PNG buttons export the current drawing. Edits persist locally in the browser.
For permanent edits change samples.cjs. The browser and Sharp can antialias edges differently.

Use Node 22.12+ or 24. Run Rebuild.cmd on Windows, or npm install followed by npm run build.
The first install needs npm access. Only the raster build and tests use Sharp.
The generators use local CommonJS modules and return SVG fragments in a 128-unit square.
No external artwork, fonts or pack files are needed for the tiles. The proof labels use system fonts.
The build overwrites generated files under out. Keep your own edits in source.

## Compose a tile

~~~js
const {svg} = require('./core.cjs');
const rock = require('./rock.cjs');
const ore = require('./ore.cjs');
const frame = require('./frame.cjs');
const device = require('./device.cjs');
const host = rock({seed: 139, color: '706966', depth: 19});
const fill = ore({host, color: '67a591', seed: 93, count: 7});
const casing = frame({fill, width: 10, trim: 'a99068'});
const body = device({casing, kind: 'vent', slots: 4, active: false});
console.log(svg(body, 128));
~~~

Use six-digit RGB without a hash. Pass an empty string for host, fill or casing to isolate a layer.
The SVG fragment can also be used inside an art.cjs drawing function with a matching viewBox.
Clip the result to its own tile if placing fragments in an atlas.

| Module | Key controls |
| --- | --- |
| rock | Periodic Voronoi cells. Open planes for stone, closed facets for rubble and slate. |
| ore | Host fragment, crystal sides, glint, patina, aspect, placement, scale and optional edge crossing. |
| masonry | Rows, columns, mortar, bond offset, chip shadows, cracks and moss. Use even staggered courses. |
| timber | Board count, quarter turns, knot, groove, bark, end grain and spiral turns. |
| foliage | Form, size, rotation, spread, density, vein and colour. Transparency follows the geometry. |
| panel | Subdivisions, inset depth, reflection strength, rivets per edge and stud shape. |
| frame | Fill, rails in top/right/bottom/left order, brace, width, corner plates and bolts. |
| device | Casing, trim, heat colour, vent slots and orientation, activity, tank level and device type. |

## Review scope

The included samples are design studies. No game assets are installed or model bindings changed.
The tile tests compare renders, alpha, uniqueness, ore perimeter pixels and half-tile translations
for rock, ore, foliage, masonry and bark. The translation test allows a mean premultiplied channel difference
below 0.4 on a 0-255 scale for raster rounding. Inspect out/repeat.png for all six variants per row.
Repetition is designed for the same tile in the same orientation. Different seeds are independent.
For identical edges across variants, keep the host fixed and vary only interior features.
Panels and devices retain deliberate boundaries. Frame edges can be omitted for connected surfaces.
These are static studies. Game tinting, animation, UV mapping and connected model selection are separate work.

The viewer smoke test selects all 228 presets in a simulated DOM and checks their SVG output.
It does not exercise a real browser or Minecraft.


## Second set

Farmland shares the segmented gravel geometry. Moisture runs from 0 (dry) to 1 (fully hydrated).
The optional furrows control remains available on the other soil presets.

Eight material generators and two shared tools add 60 presets. The vanilla references below
were inspected from PureBDcraft 128x MC121. No external pixels are required by these scripts.

| Module | References and treatment |
| --- | --- |
| soil | Dirt, coarse dirt, rooted dirt and mud. Broad earth planes with embedded inclusions. |
| granular | Sand and powder use sweeping bands. Gravel switches to smaller interlocking facets. |
| cover | Grass side, overlay, snow and mycelium. A clipped cap, fringe and offset contact shadow. |
| cut | Smooth stone, cut sandstone, quartz pillar and cap. Bevels, fluting and nested pentagons. |
| crystal | Amethyst buds, cluster, block and diamond block. Long facets, bright tips and matrix glints. |
| ceramic | Plain and glazed terracotta. Low relief under stronger rotational motifs. |
| glass | Clear and stained glass, ice. Open frames, diagonal reflections and frosted planes. |
| fluid | Still and flowing water and lava. Looping phase, bubbles, ripples and neutral tint bases. |
| layers | Furnace side and piston. Combine two materials with a configurable clipping mask. |
| edges | Stone bricks, planks, mossy joints and iron. Shade a lip and extend its chips into the field. |

The surface module exports compose(), accepting an ordered list of SVG strings or objects with
body, opacity, mask (SVG path data) and reverse. Its trim() function draws optional rails in
top, right, bottom, left order. Use the Layers and Edges rows for concrete composition examples.
Fluid export saves the displayed frame. Generate a loop by stepping phase from zero up to but
excluding one. These are art studies, with no mod-specific animation metadata or UV bindings.

## Machinery studies

The first eight rows add 48 editable presets. Each module uses original geometry.
The table identifies vanilla PureBDcraft visual references, including analogues for modded parts.

| Module | References and treatment |
| --- | --- |
| pipe | Hopper sockets, lightning rod and powered rails. Match bore, fitting and colours across joins. |
| mechanical | Grindstone, piston and curved rail. Faceted rims, spokes, recessed drive sockets and pentagonal pins. |
| storage | Barrel, chest and crafting table. Timber grain, shadowed rims, iron bands and diagonal braces. |
| tank | Cauldron, brewing stand and tinted glass. Recessed frames, clipped animated contents and glass reflections. |
| control | Observer, comparator and copper bulb. Nested pentagons, light wells and adjustable gauge markings. |
| fastener | Iron doors, trapdoors, piston and metal blocks. Hardware with transparent surrounds. |
| structure | Scaffold, ladder, rail and blast furnace. Continuous members and braced panels. |
| mesh | Iron bars, copper grate and spawner. Periodic crossings and optional borders. |

Connections are ordered top, right, bottom and left before the angle is applied.
Elbows and tees need neighbours with matching ports. Shafts snap to quarter turns.
The viewer tests edits and reset for each machinery preset. Connection tests compare opposite
pipe ends in four orientations and check continuous cage bars at every supported pitch.

## Priority 3

Six families add 36 presets at the top of the workshop. The reference names below identify the
vanilla PureBDcraft textures studied for the drawing conventions. No reference images are bundled.

| Module | References and treatment |
| --- | --- |
| textile | Wool colours, bed and banner. Scalloped courses, diagonal light, folds and alternating threads. |
| vegetation | Poppy, oxeye daisy, short grass, vine and wheat. Staged silhouettes with shaded contours. |
| organic | Bone side and top, nether wart, dark prismarine and mushrooms. Separate shaft, pore and skin patterns. |
| relief | Chiseled quartz, tuff, stone bricks, copper and deepslate. Mirrored cuts and reversible relief. |
| magic | Enchanting table, respawn anchor, sculk, end portal frame and crying obsidian. Faceted light inlays. |
| weathering | Copper stages and cracked and mossy stone bricks. Tinted metal, runoff and deposits at joints. |

Crop stages range from 0 to 7. Keep the seed and density constant to preserve root positions.
Vines repeat vertically. Grounded plants occupy a single block height. Canvas rounds up to an even
thread count to preserve the weave. The drape, carpet and framed reliefs have deliberate borders.
Weathering uses the base selector. Brick has its own joint-aware treatment. Choose an empty base
for a standalone ornament or stain. Magic power affects baked colours and does not emit game light.

## Continuous runs and carved surfaces

For exactly two ports, clear Junction for a straight or curved run. Opposite ports give a straight,
adjacent ports give an elbow. Collars are independent. The four connection boxes use top, right,
bottom and left order before rotation. Other port counts keep the central fitting.

Magic and Relief share ribbon.cjs. Seed and Irregularity control the contours and thickness.
Repeating tendrils keep fixed terminals. Masonry clips both sides of a fracture to the local
brick outline before laying out the courses. The tests cover mortar clearance, tendril alpha at
the borders, straight profiles and all four turns across five fittings and four bore sizes.

## Priority 4

36 presets across six families. Visual references from the vanilla pack were studied separately.
No original images are loaded or bundled.

- Connected uses glass, tinted glass, iron, chiseled copper, smooth stone and stone bricks.
  Joins run clockwise from north. Diagonals start at northeast. Joined wall and Inside corners
  calculate the neighbours for every tile independently.
- Joinery follows oak and iron door halves and oak and spruce trapdoors. Door pairs stacks the
  halves for each position. Open is an edge-on preview of a hinged leaf, not a game model.
- Machinery uses the blast furnace and crafter for face and state alignment.
- Electrical draws on repeaters, comparators, observers, daylight detectors and redstone lines.
- Lighting references lamps, copper bulbs, lanterns and sea lanterns. White marks emitting areas.
- Industrial extrapolates from rails, pistons, hoppers, copper grates and iron trapdoors.

Choose a palette to set compatible base, trim and accent colours together for the selected preset.
Use the same palette on another preset to coordinate them. Individual colours remain editable.
The comparison selector offers related states, face layouts or assemblies where supported.
Sheet PNG exports use 128 pixels per cell. Single PNG and SVG exports follow the selected parameters.
