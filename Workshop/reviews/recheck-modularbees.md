# Modular Bees 3.4

Compared stock sheets with vanilla hive faces, oak, piston and observer. Followed ModularConnectModelLoader,
ModularConnectBakedModel and ConnectBorderlineBakedModel. The border contains four independently mirrored
quarters for outside corners, concave corners, verticals and horizontals. A bevel left the concave joint
transparent at its apex. Replaced that cap with square coverage and reran bee-border.py on the originals
and both ZIPs. Checked all 19 front faces across two banks with holes. Silver and purple chevrons point
in for imports and out for exports. The red overclockers remain distinct from ME ports.

Reviewed both sizes flat, extractor and base models including the separate feet, and the 64 flow and
32 still frames of dragon breath. Both loops wrap within their internal delta ranges. The ordinary UV
check found no lost regions. Only 30 PNGs changed per ZIP. The JAR supplies only the fluid blockstate
as static JSON. The bank proof exercises the loader directly, without live neighbour updates.

d3e0149251245e4518dfee36a3e0d09f256dcfd26681e56b4232c381c3579ec9  out/modularbees/dist/Illustrated-modularbees-128x.zip
5bf895fca8016f8a6a4b3da095ce2b02ccbebb69cbc6b2a56bd3a3bc5b7f76f0  out/modularbees/dist/Illustrated-modularbees-64x.zip
