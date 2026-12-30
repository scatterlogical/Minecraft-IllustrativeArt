# Modern Industrialization

Standalone illustrated resource pack for Modern Industrialization 2.5.11 on Minecraft Java 1.21.1.
This folder contains its own artwork generator and build tools. No donor artwork is required.
The pack supplies 1034 of 1098 inventory paths. See the generated coverage.csv for individual decisions.
Four fluid generation strips are source-only to avoid overallocating atlas space.

## Build

Use Node.js 22.12 or later, Inkscape 1.4 and Python 3.10 or later on PATH.
Run [Rebuild.cmd](Rebuild.cmd) on Windows or run these commands in this folder.

```sh
node build.cjs
node render.cjs
node gallery.cjs
python3 package.py
```

Enable one of the two ZIPs from dist in your resourcepacks folder. Choose 128x or 64x.
Disable any remap that redirects the same models. Open ModernIndustrialization-Gallery.html locally for previews.

## Edit

Edit [modern_industrialization.cjs](modern_industrialization.cjs) and its drawing modules for permanent changes.
Rebuild.cmd generates local SVGs on first use. Run Rebuild.cmd --regenerate after changing the generator.
Running node build.cjs also overwrites the generated SVGs. To keep hand edits, skip that step.
Back up local artwork separately because Git ignores generated files.
For optional pixel and animation checks, install sharp and run node verify.cjs.
