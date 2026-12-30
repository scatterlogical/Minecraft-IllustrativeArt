# Silent Gear Plus

Original vector artwork for Silent Gear and Silent Gear Metalworks on Minecraft Java 1.21.1.
The two standalone resource packs use the installed mods' models and material tinting.
No donor packs or external remapping tools are required.

| Sources | Contents |
| --- | --- |
| [Silent Gear](svg/assets/silentgear/textures/) | Items, blocks, worn armour, entities and interfaces |
| [Metalworks](svg/assets/sgearmetalworks/textures/) | Casting moulds, materials and animated Uru metal |
| [Studies](svg/studies/) | 195 colour, assembly, pattern and pose previews |

The 981 game textures include 11 animation strips. Each pack uses the same source art. The 128x and 64x
sizes describe item icons and individual block frames. The other sheets preserve the models' UV layouts
and menu coordinates. The grey layers take material colours in game.

## Rebuild from the generators

Install Node.js 22.12 or later, Inkscape 1.4 and Python 3.10 or later. Put the executables on PATH.
On Windows, run [Rebuild.cmd](Rebuild.cmd). Alternatively, run these commands from this directory.

```sh
node build.cjs
node render.cjs --inkscape
node gallery.cjs
python package.py
```

Use `python3` on systems where that is the Python 3 executable. The Inkscape path needs no npm dependencies.
Running the renderer without `--inkscape` uses the root project's optional sharp installation.
The reference exports used Inkscape.

Open `Silent-Gear-Plus-Gallery.html` locally to compare both sizes and play the animations.
Copy either `Silent-Gear-Plus-128x.zip` or `Silent-Gear-Plus-64x.zip` into your instance's resourcepacks
directory and enable it. Disable older packs or remaps that replace the same models when testing in isolation.

## Edit the artwork

**Running build.cjs rewrites the SVGs and their manifests.** To render hand edits at the same dimensions,
skip the first command. The checked-in manifests support rendering directly from the SVG files.
For changes shared across many textures, edit the drawing modules and regenerate the set.

- [base.cjs](base.cjs) defines the palettes and reusable shapes.
- [build.cjs](build.cjs) assembles equipment layers, parts, blueprints, templates and casting moulds.
- [items.txt](items.txt) and [more.txt](more.txt) list the target paths for Silent Gear 4.2.1.1 and
  Silent Gear Metalworks 1.5.0. The generators leave technical placeholders and the trim lookup to the mods.
- [dimensions.json](dimensions.json) records full-size exports and frame timing. The Uru animation uses
  14 frames. The atlas filter excludes the mod's 139 redundant individual frame sprites.
- [package.py](package.py) packages the game textures and 69 item models and checks the resulting archives.
  The saw study supplies the pack icon. The remaining studies are for review only.

The gallery shows example material colours. Equipment tinting, moving parts and menu alignment need in-game
checks. The newer UV and menu layouts were checked against Silent Gear's 1.21.1 branch.
