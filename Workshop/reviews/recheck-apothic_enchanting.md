# Apothic Enchanting 1.6.4 | 86 sprites

Read Ench.Blocks, FilteringShelfBlock, shelf selectors, both library book UV maps, table cuboids
and the installed vanilla pack slot parents. Compared its bookshelf, chiseled bindings, tables,
end stone, nether brick and sculk. Created individual spine layouts and family ornaments. Checked
all three variants where present, both libraries, both tables and the seven blazing frames at
both sizes. Reserved space for the second ornament after fire covered books, changed the rigid
echo strokes and shifted the fire cycle so the wrap falls inside the normal step range.

The stock filtering body omits north. The vanilla pack parents cover only the inset books, leaving
visible holes around all six. Added twelve namespace-local model overrides to cover the whole front
in 5, 6 and 5 unit columns. The packer now admits plural blocks/ owners with the same binding checks.
filtering-shelf.cjs checks all 64 masks in four directions at each size and renders empty, single,
alternating and full north faces against stock with the installed parents. No vanilla overrides.

ZIP diff isolated 86 PNGs and the twelve new models per size. Exact source alpha and animation
timing passed. The JAR scan covered 34 state files and 78 models without lost bound regions.
Prismatic altar, reforging table and salvaging table state files point to absent models. No
matching registration found in this version's Ench.Blocks or corresponding names in the decompiled
mod code. Left these apparent leftovers alone. Live slot interaction and particles untested.

f245da9ddc199e9b8bf839485e84e518560d5bd68b64e2b6d3a19bedce8268bf  out/apothic_enchanting/dist/Illustrated-apothic_enchanting-128x.zip
0931d937645d9bc606bfa8e3c239036de2392a330c80abe6ad801f26babcddf6  out/apothic_enchanting/dist/Illustrated-apothic_enchanting-64x.zip
