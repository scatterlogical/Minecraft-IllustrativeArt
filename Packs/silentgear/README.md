# Silent Gear

Standalone texture pack for Silent Gear 4.2.1.1 on Minecraft 1.21.1.
The [artwork](svg/assets/silentgear/textures/) contains 941 textures.
This pack replaces only its own namespace and registers its block and item sprites with Minecraft.
Disable previous combined Silent Gear Plus and overlapping remaps before enabling the replacement packs.

Run [Rebuild.cmd](Rebuild.cmd) on Windows with Node.js 22.12+, Inkscape 1.4 and Python 3.10+ on PATH.
On other platforms run these commands in this folder.

```sh
node build.cjs
node render.cjs --inkscape
node gallery.cjs
python3 package.py
```

Choose one Illustrated-silentgear ZIP at 128x or 64x. Open silentgear-Gallery.html to review both.
The [shared generators](../../Workshop/gear/) use this folder's items.txt and more.txt.
Edit the generators for permanent changes. To render hand-edited SVGs, skip the first command.
Rebuild.cmd regenerates the SVGs and overwrites hand edits.

The [studies](svg/studies/) show example equipment finishes and poses. Check actual tinting in game.
