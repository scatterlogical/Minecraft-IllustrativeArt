# Second solid-face review for Create and Steam 'n' Rails

A stock pixel-centre check missed holes where a chamfer met the corner of a rectangular model face.
I checked both production ZIPs against the pinned model UVs, including inherited faces and stored
frames. For each region entirely above the stock cutout threshold, I checked every exported pixel
in the scaled rectangle for alpha below 128. This excludes partial, subpixel, absent and dynamic UVs.

| Pack | States | Models | Solid UVs | Failing before | Failing after | PNGs changed per size |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Create | 643 | 1,901 | 2,772 | 196 | 0 | 230 |
| Railways | 617 | 6,007 | 1,174 | 72 | 0 | 83 |

**Create**. I backed bevelled straps and housings inside their original apertures. I widened the
central window bars across single and connected sheets, extended the table skirt to its fractional UV
and adjusted the hatch edge. My first sail correction closed the narrow slot. Four reinforced corners
now cover the frame without closing that opening. The other cutouts include chute and funnel mouths,
scaffolding, spout windows and door glazing. I reviewed the changed designs against stock at 128x
and 64x, including assembled door halves, connected windows, machine parts and paired redstone states.
Palette and connected permutations were sampled by design. Changes include the matching variants.

**Steam 'n' Rails**. I restored solid corners on the red switch flag, its shaft cap, switch housings,
buffer fittings and stack heads. I checked the exported flags, stop beams, pipe openings, semaphore
and stacks beside stock and reassembled connected panels at both sizes. Dyes share their repaired
templates. Dark recessed pipe ends remain solid. Phantom disappearance frames remain empty.

**Shared track mount**. The three by four texel mount is sampled as a square-cornered region even
though the metal fitting has clipped corners. I extended the shadow material underneath the fitting.
I compared the previous and current delivered pixels at both sizes for all 222 standard and portal
sheets. Every change on those sheets stayed inside this mount, including all four Dusk frames.
The six Quark and two Hex Casting sheets already had an equivalent underlay and remained byte-identical.
No crossing or mip sheet changed. I checked the isolated fittings and assembled standard and portal
examples, including the different metals and timber colours. The checks do not simulate in-game
mip transitions, moving trains or the renderer's alternate passes.

Run check_uv.py for Create and Railways and their respective review scripts. Run
`python Workshop/reviews/track_mounts.py out` on all eleven standalone exports. These are hashes of
the standard and portal members only, ordered by ZIP path and combining the name, NUL and PNG SHA-256.

| Pack | Size | Sheets | SHA-256 |
| --- | --- | ---: | --- |
| create | 128x | 2 | `2a4ceaf4a28bc6f92d15f448bd4c9f4993fb6d8ad47432600794b60439f2864d` |
| create | 64x | 2 | `99dfa846ccdb7cf8c9aaa129775f8e058fde6810d07c963232d1fcd7d4e8b519` |
| railways | 128x | 32 | `d53684a622ac17af515d6ba26292ef454b327275fab00ab673420dc139d726f7` |
| railways | 64x | 32 | `459805df047869b7e0f9269729ab8bbd05f3e6ff82d42ce88cccfd0425111faf` |
| twilightforest | 128x | 16 | `49208759764dc492b94c2e0828745ea868ec583596af91fe02ba7d3519da5b64` |
| twilightforest | 64x | 16 | `cb55e77f4ca37b078c1908eec7870e2ad9b84d30fbdf71c8870c1e4e17de3d8c` |
| quark | 128x | 6 | `0da24b751769dabd5f776fdac5403f212d12cc8f1607e100a47f0082b1cc0ef0` |
| quark | 64x | 6 | `0acf2b7b396d6a3114821e80af9583f97f66284a9095f7193885089eccdeb33a` |
| blue_skies | 128x | 12 | `1f293a34284672575762dcb21d26529229202d4d7ea3edea30b33f19052d714e` |
| blue_skies | 64x | 12 | `5407c8ee14f2abb2583ac0f32809b8fa34f1d69c51db198f0ad1d5c6a0adeaae` |
| byg | 128x | 56 | `2288ebaeb639a12a949de245cc3e8ff92fca61360ea971b437058eb2f4c1fc79` |
| byg | 64x | 56 | `ed9858564d5c41b044e63193bf3053b99b4ac58415b12b8e8ce7fb91593fc058` |
| create_dd | 128x | 8 | `75c5283250ac53c70419141be9b58a690edfd590745f63456d3a7ac3d1072fd5` |
| create_dd | 64x | 8 | `89546c95cb7aba5447a706dfcae025914daef9ef825ce7cc50f7cf2b48366c38` |
| natures_spirit | 128x | 28 | `8bed04869a78b01b054a7f99b9adf3fc9564efa2efbe8fe39af3a2ab5af84303` |
| natures_spirit | 64x | 28 | `68c67bf31ac3966ce31e384837640ef809e4b806fc80405a6b7bfdf408fe60a0` |
| tfc | 128x | 40 | `f6c0ead4329fb4c8b29942a361da2d3e8903c21e961a1cc0a10714b68c2a9cc2` |
| tfc | 64x | 40 | `85cbeaa5ce4ec296e3f31ba1f3ae1e0eb920f2bb2ecd3295476586c7c9240341` |
| biomesoplenty | 128x | 20 | `2ec67e596ce806bf0b05325177f453caabdbd39d684a1e7b5e54e1deba7304eb` |
| biomesoplenty | 64x | 20 | `9c5e5e7989f165d1bd2d21196220a0c6fd815763d07a82768710d04d34df71ef` |
| hexcasting | 128x | 2 | `120a35117b03a9ace6e48af47ed959a50a89af76aa425994121121dc751eb016` |
| hexcasting | 64x | 2 | `720abfb678ef498cf7b2aa75cc7ce7709430710f04c60a2f063e4d6654e12285` |
