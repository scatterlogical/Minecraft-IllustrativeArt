# Create Transmission 1.2.2

Supersedes the migration review. Traced CTSpriteShifts, TransmissionChainVisual and ChainDirection.
The moving partials use U 9 to 10. Painted pins and link breaks inside that strip, using the iron,
chain, andesite and gold references. The brass and stone casings share bearing geometry.
Retained transmission_chain as a matching spare. I found no direct model binding for that name.

Compared the five flats and three bare partials with stock. The first projection left a shaft
floating and skipped roll. Added Z rotation and oriented the north shaft and belt return before
reviewing all nine north poses per metal with Create 6.0.10 axis textures. Pins stay on the moving
strip. No artwork adjustment after assembly. transmission.cjs verifies two exact scroll copies and
the shorter link repeat. check_static.py matched all masks and unrelated files at both sizes.
31 models checked with no lost regions. Offline review excludes in-game speed and Flywheel lighting.

f3ca5e6d31b553d8dece4d937ba0dda54426fed5ac8426fab6b31935881bc967  out/createtransmission/dist/Illustrated-createtransmission-128x.zip
718c525b61f798e1a5af6ad9a302ae0c5fedc16494fc25551c35d87187dc7ac8  out/createtransmission/dist/Illustrated-createtransmission-64x.zip
