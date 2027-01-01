# NeoVitae 1.21.1-1.1.48

I matched the pinned JAR to all 299 block PNGs. I also brought 43 placed images into the block recipes.
AlchemyArrayRenderer rotates a dyed recipe image over a block, with a fallback. MasterRitualStoneRenderer
draws the ritual star. The 41 selected recipe marks, base array and ritual star now have their own
drawings. I left the unbound WIP and teleportation images in the non-block set. The production export
contains 924 illustrations and one native entry per size.

I checked the 244 blockstates, model parents, geometry and renderers. The OBJ material libraries select
the actual routing node surfaces. The particle names can point elsewhere. I followed AraVitaeRenderer
and the glow layer through the four rod bones, the fluid and tank selectors, SpiritAccumulatorRenderer,
the pillar, anchor, grill and routing colours, and the Sanguine multiblock coordinates. I compared the
stock sheets and both exports with vanilla PureBDcraft stone, brick, glass, metal, pillar, ore, lantern,
crop and device references. The artwork uses shared materials plus dedicated UV compositions, glyphs
and mechanisms. No comparison sprite enters the build.

- I rebuilt the Athanor around the current 64-unit atlas. There are separate animated door slits and
  five neutral grill lights. The 26 historical loose furnace faces do not drive this placed machine.
- I corrected the alternate blood lantern lid sampled by the BDcraft template, a leaking wrapped rock
  drawing, the altar edge, Tabula bottle placement, node shell transparency and tint contamination.
  A second corner check found 30 partially cut solid regions. Backing the edge straps filled those corners
  without closing tank windows. The JAR model check now passes all 196 solid UV regions at both sizes.
- I compared dungeon repeats, three complete casing sets around their controller, Tau growth, ritual marks
  and every stored animation frame. I corrected reverse-bond joints and grounded the Tau stems. The
  unused unsuffixed plants match the first used stage, as in the JAR. Strong ages 0 and 1 both use stage 2.

I inspected 42 stock and two-size JSON scene comparisons and 19 OBJ comparisons, including the five crystal
palettes on seven meshes. The latter use a binary alpha test. They expose internal cores but cannot predict
glass blending. Some unused crystallarium cap space is painted. The comparison does not simulate GeckoLib
motion, in-game fluid levels, dyes, shader emission, array rotation or client load order.

## Verification

Use the pinned mod archive directory as JARS. For projections extract its assets and the two PureBDcraft
lantern parents to ASSETS. For the themed charges supply the vanilla textures in the three comparison trees
as described in neovitae-models.cjs. Keep the production trees unchanged by staging links under VIEW.
The path and PNG digest covers all 342 placed paths in lexical order, including the decals.

```sh
python Workshop/produce.py neovitae --standalone-only
node Workshop/reviews/routes.cjs neovitae
python Workshop/reviews/check_neovitae.py JARS out/neovitae PROOFS
python Workshop/reviews/neovitae_obj.py ASSETS out/neovitae PROOFS
node Workshop/reviews/neovitae-models.cjs ASSETS VIEW PROOFS
```

The checker compared the packed images to production PNGs, 246 UV regions including GeckoLib, all 15
animation timelines and 186 stored frames, neutral tints, glow registration, aliases and casing edges.

```text
128 836299264299acc2bac4ddb236d4f51661554edf5830434f6d0375177d2df640
 64 850e4209444b83c435e015ab42f1cf68c306decbfb7adc36cec94dab0f78d802
```
