# Everything Copper 1.21.1-2.4.5

I checked 97 source block sprites, the 130 blockstates and 192 block models against ModBlocks, ClientSetup
and WeatheringStationRenderer. The renderer asks Minecraft to draw the displayed block's default state.
Only the station gets the water colour callback. The mod jar includes a set of cauldron models referring
to 12 missing aged sprites. ModBlocks does not register those cauldrons. I drew the four supplied cauldron
textures and kept the unused British spelling of the hopper lining in sync with the registered spelling.

I compared the vanilla BDcraft copper stages, anvil damage, bars, chain, doors, grate, ladder, hopper and
lantern. Each family uses its model's proportions and the same oxidation sequence. Anvil chips accumulate
on a fixed face. The four lamp modes separate the luminous pane from the small power indicator.

## Corrections and evidence

- The first curved rail carried the wooden sleeper onto the adjoining track. I tapered the three inner
  sleeper ends and checked every pixel along both rail exits at both scales for all four oxidation stages.
- The first projected lantern exposed the full-strip masking defect. The new lantern draws its own bail
  and top face, including the separate 4 by 4 cap region in the BDcraft lantern parent. I inspected the
  hanging and standing versions, ordinary and soul light, both hopper directions, chain and cauldron.
- BDcraft's ladder parent expects three rungs and the bars post rotates a strip along a different axis.
  Eight pack-local JSONs bind the four-rung ladder and isolated upright post to their correct slots.
  I checked those eight projections as well as the individual faces. The model overrides stay within the
  mod namespace. Other connection states still use the original multipart selection.
- Run python Workshop/reviews/check_copper.py with the jar and out/everythingcopper/dist. Both production
  sizes passed the slot checks, including all 24 lantern cells, the four rail pairs, all 16 lamp modes
  and 12 anvil tops. All 85 non-block files compared unchanged at each size. The ordinary solid UV test
  alone was insufficient here because the models use implicit UVs and external parents.

The comparison covered offline meshes and sprites. I did not test a client, a weathering transition or
all combinations of adjacent bars. Several spare model and lamp files in the jar have no active blockstate.

- 128x `8debb27df2c5459ed16d129df28022a824bd8038cc918959f809a7ed4d46dce6`
- 64x `4ad19599fb769a653efb52383d055bedc494d686ce7cb37c4b956bd43380a31c`
