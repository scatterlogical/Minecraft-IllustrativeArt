# Minecraft Illustrative Art

A small SVG workshop for faceted Minecraft textures and HD player skins.

- [Illustration and skin specification](STYLE.md)
- [Aethernaut example](PlayerSkins/aethernaut.cjs)
- [Player renderer](renderer.js)
- [Pack production and rebuild guide](Workshop/)
- [Production inventory](Backlog/inventory.csv)
- [Wave results and remaining checks](Backlog/status.md)
- [Per-mod sources](Packs/)

## Build every mod pack

On Windows install Node.js 22.12+, Python 3.10+ and Inkscape 1.4. Use a short checkout path.
Run [Build-All.cmd](Build-All.cmd) from anywhere. It installs the root npm dependencies if sharp is missing.
On Linux or macOS run `npm install` then `python3 Workshop/build_all.py` with Inkscape on PATH.

Choose one combined ZIP from `out/all` or select individual mods from its `64x` and `128x` subfolders.
The manifest `packs.csv` lists texture counts per pack. Use only one resolution for each mod.
The script uses a temporary workspace, leaves player skins and individual SVG edits alone and replaces
the generated `out/all` directory after a successful build. Put personal files elsewhere.
It rebuilds from generator sources and skips review-only folders. Use the separate batch commands for galleries.

## Mod packs

Each pack lives in `Packs/<mod-id>/`. Run its `Rebuild.cmd` to produce both resolutions.
Folders containing just a pack.json record native resources or pending layout checks.
Silent Gear and Silent Gear Metalworks build separately. Replace the old combined pack with both
if you use both mods. See [Silent Gear](Packs/silentgear/) and [Metalworks](Packs/sgearmetalworks/).

## Generate the example

Use Node.js 22.12 or later with npm. In the repository root run `npm install`, then `npm run example`.
On Windows, double-click `Example.bat` to do both. Files are written under `out/`.
Open the resulting HTML locally for a rotatable comparison. The viewer embeds the PNGs and works offline.

## Render another skin

After installation run either command from the repository root.

```sh
node render.cjs "Pilot" classic 512 normal.svg talking.svg
node render.cjs "Scout" slim 128 scout.png
```

The name is a filename stem. Use letters, digits, spaces, hyphens or underscores.
The last file is optional. Use square modern-layout PNG or self-contained SVG files.
The size is the full texture width. Vector inputs are rasterised at the requested resolution.
PNG inputs are sampled with nearest neighbours. Use their native size for an accurate preview.
Use trusted local SVGs. Keep source files outside the generated output directory.

The preview uses the actual exported textures on a neutral standing model. It is a design proof.
Check the result in your game with your renderer, shaders, equipment and skin layer settings.

## DynamicSkins

Import the example's Normal and Talking PNG files separately in the Avatar Editor. Choose Wide
(Classic). Keep the SVG files for editing. Speech switching requires Plasmo Voice.
See [DynamicSkins](https://modrinth.com/mod/dynamicskins) for installation details.

## Reference skins

| Skin | Arms | Normal | Talking |
| --- | --- | --- | --- |
| [Aethernaut](PlayerSkins/Aethernaut/) | Classic | [PNG](PlayerSkins/Aethernaut/Aethernaut-Normal-512.png) | [PNG](PlayerSkins/Aethernaut/Aethernaut-Talking-512.png) |
| [Rumi](PlayerSkins/Rumi/) | Slim | [PNG](PlayerSkins/Rumi/Rumi-512.png) | [PNG](PlayerSkins/Rumi/Rumi-Talking-512.png) |

![Aethernaut three-view preview](PlayerSkins/Aethernaut/Aethernaut-Normal-512-Preview.png)

Edit the Aethernaut generator to change both expressions together. To make direct SVG edits,
copy the reference files and pass your copies to the renderer. To reproduce the Rumi pair use

```sh
node render.cjs Rumi slim 512 PlayerSkins/Rumi/Rumi.svg PlayerSkins/Rumi/Rumi-Talking.svg
```
