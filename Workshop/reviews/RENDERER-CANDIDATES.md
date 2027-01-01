# Placed textures outside the block inventory

At [721d5dfa98](https://github.com/scatterlogical/Minecraft-IllustrativeArt/commit/721d5dfa98cf9c32c7f11e73f866b71f9273ffc4),
the recipe guard covered 42,321 paths across 101 namespaces. It only checks registered recipes.
An unregistered texture can still be visible on a block. The [solid-face follow-up](SOLID-FACES.md)
covers the repairs through the preceding artwork checkpoint.

## Inventory findings

I checked 215 wave namespaces against the path guard, pack dispositions and placed texture declarations.
I also checked the selection order in Workshop/build.cjs and Workshop/blocks/recipes.cjs. A missing
placed declaration in the families below leaves the sheet outside the shared block recipes. For example,
the 328 Productive Trees signs have surface entries. Their block guard covers 2,270 other paths.
A different drawing route can still have good artwork.

The scan flagged **539 candidates**. Of those, 513 are in 12 guarded namespaces and 26 are in five
unguarded ones. The 513 include 420 signs, 18 bed sheets, 49 chest sheets, five kitchen doors,
19 railway signals and two bell attachments. Lootr's decorated pot is already registered and excluded
from these totals. The 4,087 pending paths in the block inventory are a separate count.

| Namespace | Block recipes guarded | Sheets to trace by family |
| --- | --- | --- |
| aether | Yes | 1 hanging sign, 1 sign |
| ars_nouveau | Yes | 1 sign, 1 hanging sign |
| biomesoplenty | Yes | 13 signs, 13 hanging signs |
| cookingforblockheads | Yes | 5 doors |
| dyenamics | Yes | 18 beds |
| farmersdelight | Yes | 17 signs, 17 hanging signs |
| forbidden_arcanus | No | 4 signs |
| iceandfire | No | 3 chests |
| immersiveengineering | Yes | 3 signs, 3 hanging signs |
| occultism | No | 1 hanging sign, 1 sign |
| productivetrees | Yes | 164 signs, 164 hanging signs |
| quark | Yes | 3 signs, 3 hanging signs |
| railcraft | Yes | 1 chest, 19 rail signals |
| securitycraft | No | 9 chests |
| supplementaries | Yes | 2 bell attachments |
| twilightforest | Yes | 48 chests, 8 signs, 8 hanging signs |
| undergarden | No | 4 signs, 4 hanging signs |

The figures count sheets, including variants. They give no defect rate. Resolve the registry, material
name, UVs and active resource priority before assigning work. Inspect each model with its actual texture,
keep sound designs and record any unused candidates. For example, the kitchen has both block and entity
door names. The [previous review](recheck-cooking.md) inspected door selection and kept the entity
drawings unchanged. Check which names the selected models sample before changing either set.

## Reproduce the inventory

Run `node Workshop/reviews/renderer-candidates.cjs --paths` at the repository root for the exact names.
Omit the switch for family totals. I exercised the scanner against GitHub's file contents in memory.
I could not rerun the local Node command or inspect these candidate models after the workspace disconnected.

This lookup targets selected directory and file names. It excludes the nine dedicated builders, item
and GUI paths, other custom names, resources absent from the wave manifests and assets supplied under
another namespace. The search cannot replace inspection of the JARs. In particular, the pinned
Deeper and Darker 1.4.1 JAR registers unqualified bloom and echo wood types. It supplies their regular
and hanging sign sheets under assets/minecraft/textures/entity/signs. Those four paths are outside
these totals. Check them as part of that pack, including validation of the combined archive.

## Recovery at 41b8b3f

The [current checkpoint](CHECKPOINT.md) supersedes the unfinished list below. Both production sizes
were inspected and reproduced for [Rechiseled Create](recheck-rechiseledcreate.md),
[Deeper and Darker](recheck-deeperdarker.md), [Ender IO](recheck-enderio.md) and
[Forbidden and Arcanus](recheck-forbidden_arcanus.md). The last report identifies four loose
sign files without corresponding sign blockstates. The original counts above remain historical.

## Unfinished inspections at the earlier checkpoint

- Deeper and Darker still needs its full build and all comparisons, including the pot renderer's ten
  materials, the stem's pot, the soundproof glass and the seven gel levels.
- EnderIO needs its first-pass scale and transparency corrections, followed by verification of the
  glass and conduit bindings, nested JAR and both production outputs.
- Forbidden and Arcanus still needs the single-sided kiln projection corrected and the remaining
  renderer sheets and animated views inspected.
- Rechiseled Create needs the last glass and quartz changes checked in the actual ZIPs.

These four remain pending. Their unfinished local edits are outside the committed art checkpoint.
