# Create Thrusters

Standalone illustrated resource pack for Create Thrusters 2.0-pre-release-4 on Minecraft Java 1.21.1.
This folder contains its own artwork generator and build tools. No donor artwork is required.
The pack supplies 334 of 353 inventory paths. See the generated coverage.csv for individual decisions.
Some interface and mesh layouts use the 2.2.3 reference and need testing with the target prerelease.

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
Disable any remap that redirects the same models. Open CreateThrusters-Gallery.html locally for previews.

## Edit

Edit [createthrusters.cjs](createthrusters.cjs) and its drawing modules for permanent changes.
Rebuild.cmd generates local SVGs on first use. Run Rebuild.cmd --regenerate after changing the generator.
Running node build.cjs also overwrites the generated SVGs. To keep hand edits, skip that step.
Back up local artwork separately because Git ignores generated files.
For optional pixel and animation checks, install sharp and run node verify.cjs.
