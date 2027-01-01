# Productive Metalworks shared block pilot

The wave manifests list 44,613 block/ or blocks/ paths in 224 namespaces. This is a candidate count.
It excludes standalone legacy builds and paths outside those directories. It includes technical sprites.
No visual pass is implied by a manifest entry.

## Inputs checked

- Productive Metalworks 1.21.1-1.15.1 and Fusion 1.3.15a match the pinned SHA-256 values in setup/sources.json.
- Inspected original sprites, blockstates, model parents, Fusion overrides and compiled renderer logic.
- Vanilla PureBDcraft 128x references include bricks, nether bricks, stone bricks and both blast furnace fronts.
- The donor inventory reports 90 of 112 paths matching the 128x ATM10 patch by name and none at 64x.
  Its images were unavailable for direct comparison. In-game rendering remains unverified.

## Pilot scope

The pack imports shared CommonJS modules during production. Art remains in the standalone ZIP as PNGs and metadata.
The builder stages the common source files and includes them in the existing global checkpoint fingerprint.
Remove conflicting generic recipe entries on migration because Workshop/build.cjs dispatches those first.

- Sixteen fire bricks use one staggered masonry bond with separate clay colours.
- Sixteen capacitor faces use that same material behind a six-unit-wide recess. The block entity renderer
  samples power_level from the sprite origin up to twelve units high. The old lightning emblem obscured its purpose.
- The attached property selects the controller front. The model supplies dyed brick underneath a cutout.
  Both states share a smelter fitting. The active sprite retains sixteen frames at five ticks per frame.
- Both resolutions rebuilt. Exactly 35 PNGs changed in each archive. All other entries retained their content.
  Inspected brick and capacitor sheets, simulated charge, controller overlays and every lit frame at both sizes.
  Run python Workshop/test_block_sources.py to test dependency propagation in a disposable build.

## Open checks

59 of the 94 block paths remain outside the pilot. Start with the 16 tank and 16 window faces.
The tank renderer draws fluid separately. Its vertical layout uses disconnected, bottom, both, top.
Windows use the full Fusion layout. The original sheet has padding below the active 8 by 6 region.
Preserve the ordinary single-tile fallback when Fusion is absent. Test the assembled resource stack,
mixed-colour connections and empty, partial and full tanks. Review other blocks, fluid tints, animation,
UVs and live client behaviour before treating this pack as complete. GUI work is separate.
