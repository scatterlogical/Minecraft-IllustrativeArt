# ForgeEndertech

No blockstates or models ship in this library. I checked the decompiled library,
GlassMeter and the locally staged JAR classes and model references for the names.
I found no direct binding. I retained all three paths. Downstream or dynamically
constructed consumers remain unverified.

I compared the stock sprites with reference leather, glass and ice. The first hide
looked like fractured stone, so I replaced it with a shared wrapped fold and pore
drawing. Reviewed both tones again at 128 and 64 and the light hide in a 2 by 2
repeat. Both remain solid. The seven glass shards leave open cracks and have mean
alpha 148 against stock 147. The fracture silhouette is new. Other entries match.
This is a flat material review only.

56a5e1c18a4d326f7e21b266f82bd7395802636ec5617bd132c240fee84e8aea  out/forgeendertech/dist/Illustrated-forgeendertech-128x.zip
8db3d91dcac1c3c9eba52a72e181a268e15ac3f62493036ef46ac1668b3913d1  out/forgeendertech/dist/Illustrated-forgeendertech-64x.zip
