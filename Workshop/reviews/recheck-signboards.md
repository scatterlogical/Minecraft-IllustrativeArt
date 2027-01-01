# Sign renderer follow-up

## Productive Trees 1.21.1-1.1.1

I traced TreeRegistrator, the four sign subclasses and ClientEventHandler in the pinned mod.
The empty base model does not describe the board. The client registers vanilla SignRenderer
and HangingSignRenderer with a namespaced WoodType. Registration failure can fall back to oak.
There are 652 sign blockstate files for 163 woods. Acacia has two sheets without local sign
blockstates. I retained the pair without claiming it renders. Bay leaf uses bay particles.

I compared the original 64 by 32 layouts, alder and the unusual materials against the PureBDcraft
oak reference. The first pass had flat boards and uniform hardware. The shared composition now
gives the writing surface a quiet two-board bevel, a darker reverse, straps over the beam and
alternating link faces. Productive Trees uses the species plank palette. All 328 sheets now
use placed recipes, leaving the 2,270 existing block keys intact.

The opaque pass lost five exceptions. I restored Water Wonder at alpha 128, Slimy Delight at
179, Foggy Blast at 179 with a 204 post and Brown Amber at 179 with a 252 post and 230 hanging
board. Brown Amber simplifies the original interior opacity bands at 232. The hanging Soul Tree
keeps the skull openings and rail gaps. I reviewed all 164 pairs of front faces at both sizes.
The special materials remain distinct and the ordinary grain stays clear of strong contrast
through the middle of the writing area.

- 128x ZIP SHA-256 047895320ee8d66eeef1b710c0bc981174650c34ff4dbb4fe7243f07f75caab6
- 64x ZIP SHA-256 5767a5726253ad09c10e182b39e4ccce6d35d15b9f61df5b17e4b34401b41ccb

## Deeper and Darker

I checked both wood pairs again at both sizes after revising the shared drawing. The blue and
pale green boards retain a readable centre. Four canonical sheets and four aliases changed per
size. See the [pack review](recheck-deeperdarker.md) for the updated hashes.

## Verification

Build both sizes and supply the pinned JAR directory and the two pre-change dist directories.

    python Workshop/reviews/check_signboards.py STOCK PREVIOUS_TREES PREVIOUS_DARKER --proof PROOF

The check compares unrelated members byte for byte and exercises the board faces, cutouts,
post, rail, links and material opacity. No in-game test of lettering, glow, attachment transforms
or shader blending was performed.
