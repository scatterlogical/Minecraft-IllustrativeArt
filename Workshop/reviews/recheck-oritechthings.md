# Oritech Things 0.0.48

Read ModBlocks tier registrations, support requirements, addon_used variants, UVs and client registrations.
The sensor renderer is separate. In the JAR the speed, efficient speed and cross-dimensional bases and
some contact faces reference an undefined #1. Added the same sheet as sampler 1 on those 17 models.
mounts.json holds deduplicated cuboids and face definitions only. masks.json clips art to stock alpha.
addons.cjs checks all 1,176 selectors and compares the packaged overrides to the original positions,
face bindings and UVs after dropping editor data and identity rotations. The stock comparison uses
the corrected sampler too so the underside shows the intended material.

Compared PureBDcraft copper, comparator and redstone against the original seven sheets. Inspected both
exports at full scale, tiers 2 through 9 and the dimensional arch, rear and mounting views. The first
arch lost its blue/green identity and the processor picked up a white foot. Corrected both, added the
capacitor bolt and efficiency readout to distinguish the fronts, and restored the acceptor's pale band.
The alternating blue and gold tier cells remain legible at 64x. Seven exact alpha masks per size.
No lost solid regions in the stock UV scan. Only the 17 model files added, unrelated bytes unchanged.
Offline checks only. Actual support occlusion, lighting and interaction need the client.

f8f99d93f780e5262edae8ecef7b3bd5dfa2643893f1cbec8849876eacef90a1  out/oritechthings/dist/Illustrated-oritechthings-128x.zip
4bee7bcf571147c8ee75e85f95d721c8c96244eedd5f9bc958a6ce195d14db7c  out/oritechthings/dist/Illustrated-oritechthings-64x.zip
