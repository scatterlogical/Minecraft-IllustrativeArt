# Second pass on solid faces and model bindings

[Artwork checkpoint](https://github.com/scatterlogical/Minecraft-IllustrativeArt/commit/bd815899a0a0ac03eb84f1a1fe6baea94d5377f5)

The full dependency census at [d95b2ec788](https://github.com/scatterlogical/Minecraft-IllustrativeArt/commit/d95b2ec78859c44428aa23b0a5ac6d84a7de6e68)
covered 224 namespaces. The only guard added since that census is [XyCraft Machines](recheck-xycraft-machines.md).
Its targeted check covered the same 202 paths. The combined guard list at this checkpoint covers 42,321
of 46,408 paths in 101 namespaces. Another 4,087 paths in 123 namespaces remain unguarded. A new
clean-checkout census and a combined build are outstanding. These counts track dependencies only.

## What escaped the earlier tests

A sprite can have the right dimensions, a plausible silhouette and a nonempty UV rectangle while
a model still has a hole. For example, a bevel that removes a small corner of a metal strap will let
light through when the model samples the full rectangle. A probe at the centre of each source texel
misses that corner at 128x. On a mixed sheet, filling the entire background can close a nearby window.

For explicit local cuboid faces, run [check_uv.py](check_uv.py) with the namespace, pinned JAR and
both standalone ZIPs. It resolves local parents and texture aliases, checks stored animation frames
and tests the full scaled region for source rectangles that were solid at the cutout threshold.
It does not establish the intended colour, transparency of glass, material, UV orientation or behaviour
of partial regions, external parents, procedural models and renderer-selected surfaces. Check those
against the actual render path. Use [model-check.cjs](model-check.cjs) with the original assets, the
active parent overrides and the packaged model changes. Its cutout projection cannot reproduce translucent
sorting, shader effects, dynamic parts or live state selection.

## What changed after the first comparison

| Pack or family | Finding and action | Follow-up |
| --- | --- | --- |
| Create and Steam 'n' Rails | Repaired rails, switch parts, hatch and other fittings. Preserved the sail opening. | [196 and 72 failing regions cleared](recheck-track-uv.md) |
| Track consumers | Verified the shared mount on 222 standard and portal sheets in eleven packs. Quark and Hex Casting already had backing. | [Comparison and fingerprints](recheck-track-uv.md) |
| Bits 'n' Bobs | Backing fixed 90 crops. A rotated west face still reached past the throttle rail. Extended the steel. | [872 solid crops and 100 views](recheck-bits-n-bobs.md) |
| Chipped | Separated cage, light and hook UVs. Restored material on two benches and separated coal from lattice after the second projection. | [90 lamp and bench views](recheck-decor.md) |
| Productive Trees | Replaced the leaf treatment with resin across amber drips and puddle levels. | [38 regions](recheck-face-repairs.md) |
| Refined Storage | Closed the transmitter cap and mast corners while keeping the opening around the emitter. | [17 regions](recheck-face-repairs.md) |
| Immersive Engineering | Backed the blueprint shelf rail and aligned the paper ends. | [One, five and nine rolls](recheck-face-repairs.md) |
| Five dedicated builders | Corrected selected parts in Create Enchantment Industry, Thrusters, Oritech, Silent Gear and Sophisticated Storage. | [Corrections and limits](recheck-legacy-uv.md) |
| DnDecor | Closed gaps on catwalk edge strips and equipment. | [1,690 solid regions](recheck-dndecor.md) |
| Merrymaking | Restored missing material on the lamp wreath and tray drawings. | [1,816 solid regions](recheck-merrymaking.md) |
| Twilight Forest | Restored door cross rails to their sampled width. | [1,300 solid regions](recheck-twilight.md) |
| Macaw's Holidays | Backed potion caps without closing the surrounding silhouette. | [1,677 solid regions](recheck-mcwholidays.md) |
| Handcrafted | All seven references to the reported tropical fish fin region have zero face area. Kept the artwork. | [Geometry check](recheck-world.md) |

The linked second-pass receipts supersede earlier fingerprints for the changed files. Other checks
and caveats in the individual reports still apply. In particular, the Silent Gear column overrun is
inside its opaque drum. The [Bits 'n' Bobs giant gear](bits-gear-conflict.md) remains an open model
problem. The registered ordinary and flanged partners require incompatible profiles. The texture work
leaves the model and gameplay unchanged. No client playtest or deployment is claimed.
