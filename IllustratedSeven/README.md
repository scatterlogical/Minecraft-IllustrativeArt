# Seven workshops

Original illustrated textures for the Scatternauts Minecraft Java 1.21.1 inventory. Resource pack format 34.
Each mod works independently with its own normal dependencies. The combined pack contains the same seven sets of
PNG files and sprite metadata. The packs contain no replacement models, atlas redirects or donor art.

| Mod | Target version | Installed textures | Inventory |
| --- | --- | ---: | ---: |
| Modern Dynamics | 0.9.6 | 46 | 46 |
| Sophisticated Storage | 1.6.10.2206 | 343 | 343 |
| Create Thrusters (Gadgets and Gizmos) | 2.0-pre-release-4 | 325 | 353 |
| Create Enchantment Industry | 2.5.4b | 57 | 57 |
| Oritech | 1.2.13 | 637 | 638 |
| Modern Industrialization | 2.5.11 | 1,034 | 1,098 |
| Rechiseled | 1.2.6 | 682 | 682 |
| **Total** | | **3,124** | **3,217** |

## Installation

Choose either one combined ZIP or individual ZIPs extracted from the collection. Place the chosen ZIPs, still zipped,
in resourcepacks and enable them. Use one resolution per mod. You can mix the individual editions. Switching Rechiseled
or Oritech to 64x first reduces a large portion of the image data. Silent Gear Plus is separate.

The Scatternauts Max remap can override model bindings and atlas entries. To test these textures, switch off that
remap or run the separate compatibility helper against your current remap and use the new copy in its place.
Keep the regular donor enabled for unrelated patches if you use the remap. Put the illustrated packs above it.
The helper changes the remap for all seven namespaces together. Other packs that change the same models may still
affect the result. Check the standalone packs in isolation if you see a mismatch.

## Editing and building

Run the generator once to create the local svg folder and catalog.json.
It writes one editable drawing per authored path. The catalog records dimensions, animation timing and
Fusion layouts. The meta folder lists the target texture keys. The JavaScript modules generate the artwork from
shapes, palettes, UV coordinates, layered parts and repeated motifs. No mod jars or donor files are required to build.

Use Node.js 20 or newer, Inkscape with its command line available, and Python 3.9 or newer. Extract to a short path
on Windows. Avoid opening the scripts directly from the ZIP.

- Run Rebuild.cmd to generate SVGs on first use, render both sizes, write Illustrated-Gallery.html and package dist.
  Subsequent runs reuse the local SVGs. Keep hand edits backed up because generated files are ignored by Git.
- Run Rebuild.cmd --regenerate only when you want to overwrite the SVGs and catalog from the drawing code.
- On other systems run node build.cjs first, then node render.cjs, node gallery.cjs and python3 package.py.
  Skip node build.cjs when rendering hand edits. Run it again after changing the drawing code.
- Run node overview.cjs for the optional sample board. It uses DejaVu Sans and DejaVu Serif.
- For an optional deeper check, install the Node module sharp and run node verify.cjs. This decodes the PNGs at both
  sizes, checks cell occupancy, animation frame indices, static sequences and solid Rechiseled block alpha, and writes
  checks.json with duplicate groups and raw pixel counts. This step includes the four source-only templates.

The package step checks dimensions, inventory counts, frame bounds and ZIP contents. Full uses 128 pixels per
ordinary square and Lite uses 64. Connected grids, animated strips, GUI and model texture sheets have their own
aspect ratios and density. The two editions have matching texture keys. An illustrated path can be an overlay or
one piece of a larger model. Some paths intentionally share identical artwork. The 3,124 outputs include 590 Fusion
sheets and 140 animations. The gallery plays animations without colour interpolation and can show whole sheets.
The overview shows illustrative cube projections. It is not an in-game screenshot.

## Native resources and testing

The coverage.csv file lists every inventory path with its exact treatment and reason. There are 3,128 SVG masters.
Four Modern Industrialization fluid generation strips are rendered locally and omitted from the packs.
Keeping the compact inputs in the mod avoids adding large nonvisual strips to the block atlas. All 72 finished
MI still fluids have illustrated animations. The other 89 paths keep their native resources. These include fixed
colour tables, shader channels, contributor skins, click maps, unused layers, and some unverified Thrusters bindings.

The inventory follows the supplied builder reports. The upstream texture names, UV extents, layout rules and timings
informed compatibility. The installed Thrusters prerelease differs from the available 2.2.3 reference, so some
interface and mesh UV placements remain uncertain. The packs have been reviewed outside the game. Test connected
walls, full and empty pipe runs, barrel fill indicators, double chests, animated fluids, machine skins and controller
interfaces on the actual mod versions. A valid texture sheet does not guarantee the model will select it.
