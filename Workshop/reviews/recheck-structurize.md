# Structurize 1.0.832 for Minecraft 1.21.1

Replaced the block drawing path for all 194 sprites, including the 64 historical grid matches.
Only four sprites have local block model bindings. The other 190 remain in the JAR and pack.
The 92 generated non-block inputs had the same digest before and after. The transparent GUI
asset stays native.

## Source and visual inspection

- Checked ModBlocks, 10 blockstate files, seven block models and the related item parents. Followed
  ClientLifecycleSubscriber, OverlaidModelLoader, OverlaidGeometry, OverlaidBakedModel,
  TagSubstitutionRenderer and BlueprintRenderer. The small marker maps the full face to a
  six-unit cube. The tag draws over an inset captured block. A blueprint can instead display the
  replacement or air. Kept the translucent stencil at alpha 183, blue tools on an open tag layer,
  and white tools on the wood and water substitutions. The solid and fluid cubes each bind one
  image on all six sides.
- Inspected all original sprites against the vanilla PureBDcraft 128x timber, barrels, doors,
  glazed surfaces, markers, masonry, water and dark stone. Used the shared material and geometry
  components for the new compositions. Inspected all 194 rendered faces at 128x and 64x, including
  tag overlays, repeated masonry and roofing, joined door halves and timber brace arrangements.
- The first paper fill read like stone. Replaced it with fine fibres, added mortises at rail
  ends, varied the clay ridges and corrected a short roof lip and the clipped gold vein. Re-rendered
  and inspected the changes at both sizes.

## Verification and limits

Run `python Workshop/reviews/check_structurize.py <render-folder> <jar-folder> --evidence <folder>`.
Production exports at both sizes also preserved all 92 unrelated texture files byte for byte.
Both sizes passed the workshop verifier and matched all 194 source dimensions and alpha ranges.
190 alpha maps matched exactly, including the 40 stepped roof cutouts. Redrawn contours change
the tag and stencil, the older cactus door top and its trapdoor. The test also checks the model
bindings, roof variants, clay slab correspondence and 12 distinct brace and cap designs per timber.
For the stock tag, the checker skips ancillary PNG chunks rejected by Pillow and reads the original
palette, transparency and image data. No animations were present.

| Size | SHA-256 of ordered block paths and PNG digests |
| --- | --- |
| 128x | `91b9cd2b4637992e21f6d75072f7d32036592a893bf6c2e13815346a5784ee28` |
| 64x | `13ad082abddc16f44cb78f45de1337978f0d050c2a4356eedfbf29f3c66e6b37` |

No client playtest. The overlays are flat composites. They cannot establish depth sorting or
every captured state in the world. No binding for the historical decorations surfaced in the
local models or the pinned Domum Ornamentum references. Their checks cover the artwork, joins
and texture layouts only.
