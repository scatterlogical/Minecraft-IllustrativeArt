# Steve's Carts 1.2.18

82 drawings. Compared the originals with the vanilla PureBDcraft rail family, iron, redstone,
furnace, piston, crafting table, observer and lamp. Read the rail, container and upgrade classes
and the 32 state and 30 model documents. Drew the managers with their actual orientation colours,
distributor faces, separate gauges, assembler impeller and all of the upgrade symbols.

- All twenty upgrade plates show only the centre ten units of the illustration. Their narrow edges
  repeat the two-unit side strip. I laid out the symbols and fasteners inside those cuts. Inspected
  the cropped plates at 128x and 64x, and checked the 160 facing and connection bindings. The JAR
  rotates its connected variants by a quarter turn. Kept that behaviour.
- The assembler and activator supplied down to cube_bottom_top, which expects bottom. The liquid
  manager bound its underside to the red face. Corrected these three model bindings, inspected the
  upper and lower views and verified the actual models inside both archives.
- The first rails sat two pixels too far out on each side. Matched the reference rail bands at
  x=16..35 and 92..111 on a 128x tile. The inside sleepers on the curve also touched the seam.
  Tapered them, removed a floating junction marker and rechecked both ends at both sizes.

Both standalone packs, all 21 comparable solid UVs and the register passed. Inspected the full
128x design sheet and 36 model projections plus four track views per size. The 325 other texture
files matched the earlier release byte for byte per size. Run check_carts.cjs with the extracted
assets, production folder and proof destination. The cube preview expands the vanilla face names
locally. It does not simulate a client.

The two rail blocks disallow slopes and use straight rail states. The junction asks a cart for
its direction in code. The two corner sprites are compatibility art. After repairs 50 paths bind
directly. Other unconfirmed drawings include the old detector families, three additional assembler
frames, the active solar icon and second upgrade edge. The historical upgrade.json still refers to
three absent generic models. The twenty individual upgrade blockstates have their own models.

SHA-256 over sorted block paths, a zero byte and the binary member digest for each model and texture.

| Size | Digest |
| --- | --- |
| 128x | `e98ca6eb50a3d5bb96f0b8fb3d7c50be9fa2b61dc1aca7ef0c0f8c1a2fce18dc` |
| 64x | `35abfa237be290b9cd3c7fc07fc5f96482e1d8f7218e966b89cf49a63e07f555` |
