# Advanced AE and Extended AE

I compared all 154 block paths with their JAR originals and inspected the rendered designs,
including all 71 stored animation frames, at 128x and 64x. My vanilla BDcraft references
included iron, copper, observer, daylight detector, redstone lamp, sea lantern, glass and
amethyst at multiple growth stages. The machine finishes and cartridges use the same
components as the AE2 pilot.

## Advanced AE 1.6.12

I checked 41 sprites against 17 blockstates, 34 local models and the built-in models. The
missing JSON for quantum_core_formed is expected. AAEClient.initBuiltInModels registers
the QUANTUM_CORE variant. I checked the one-unit dormant core swatch, the powered 15-unit
nucleus, the providers and the chamber window with its separate rod. ReactionChamberTESR
supplies liquid and floating items. All alpha values matched within one level.

I followed QuantumComputerInternalBakedModel and QuantumComputerStructureBakedModel into
AE2 Addon Lib and assembled walls with a corner removed. The four mirrored quadrants join
on both inner and outer corners. I replaced the first winding with paired runs around a
diamond and moved the crafter lights off the bezel onto a circular path. I rechecked all
17 crafter positions and both winding frames. I also checked two-by-two repeats of the
alloy and four extra variants. I found no local model binding for those four.

## Extended AE 2.2.35

I checked 113 sprites against 35 blockstates and 80 local models. I assembled the three
position-selected glass faces using AssemblerGlassBakedModel, the two drive banks with
ExDriveBakedModel slot offsets and representative LED positions from ExDriveTESR, and
checked both sets of 18 wireless states. I checked silicon and crystal repeats and the
piston's central 12 units against ExInscriberTESR. The port inherits its bottom from AE2.
I also covered its loose bottom and the three loose charger faces.

I compared north projections of both figures with rotated limbs and five machines,
including the cutter. I fixed the reflection on the blade so it stays under the lamp as
the teeth advance one pitch across three frames, then inspected the loop again. Changes
in the cutout masks stay inside 17 permitted windows for glints, growth, hair and the saw.
Neither pack lost solid model regions.

## Reproduction and limits

Run `python Workshop/reviews/check_ae_machines.py <render> <mods> --proof <folder>`.
The drive proof uses the AE2 front when available. The proofs show sampled connections,
repeats and local orthographic projections. They omit external model parts and runtime
effects. I verified frame order and timing against the original metadata. I did not test
interpolation, world lighting, dynamic contents or live connection changes in Minecraft.
