# Scatternauts block workshop

Open out/Block-Workshop.html offline to edit a preset. Click a tile, change parameters,
check the 128x tiles in single, 3 by 3 or 5 by 5 repeats.
The SVG and PNG buttons export the current drawing. Changes in the viewer are temporary.
For permanent edits change samples.cjs. The browser and Sharp can antialias edges differently.

Use Node 22.12+ or 24. Run Rebuild.cmd on Windows, or npm install followed by npm run build.
The first install needs npm access. Only the raster build and tests use Sharp.
The eight generators use local CommonJS modules and return SVG fragments in a 128-unit square.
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

The viewer smoke test selects all 48 presets in a simulated DOM and checks their SVG output.
It does not exercise a real browser or Minecraft.
