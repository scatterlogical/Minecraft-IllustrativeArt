# Ars Technica 2.7.6

Traced SourceMotorRenderer to the rotating half shaft and ArcaneSchematiccannonRenderer to the
translucent, distance-faded pipe. Compared BDcraft amethyst, gold and enchanting table corners.
Checked both sizes against the stock horizontal and vertical motor, opposite end, inventory assembly,
shaft and pipe with pose-strip.cjs and Create's creative casing and display. The long gold rods
frame the violet lens without chopping it. The north UV extending to 20 on Between Rims is entirely
inside the body at z=9. No geometry override.

First projection exposed solid glass. Restored alpha 51/153 on the pipe and 84 in the end cap.
All five masks now match exactly at each size including the ten partial or small UVs. Nine solid
regions intact. Rechecked the open cage and the low-opacity star separately because the model proof
thresholds alpha. No in-game fade or kinetic spin test. Unrelated archive entries unchanged.

PreciseRelayRenderer constructs GenericModel("source_relay") from Ars Nouveau 5.13.3, which prefixes
its own namespace. The state also selects its relay_deposit. Redrew the loose precise_relay sheet
but it does not demonstrate a live relay replacement. The turret particle likewise uses ars_nouveau.

76484d7bf53e812fb7becfa4e949468e796b1bd505db70de3f3786bbb1088de0  out/ars_technica/dist/Illustrated-ars_technica-128x.zip
94453bb8ce17580024fe3ab9ebcc13a2b806e2bcaf0f5136c63e51e95db1234f  out/ars_technica/dist/Illustrated-ars_technica-64x.zip
