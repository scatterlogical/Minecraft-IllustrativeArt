# Nine dedicated builders, second review

The reviewed scope is the 1,897 generated block paths in the nine contracts. I checked the JARs against
the pinned hashes, resolved model parents and texture aliases, inspected affected blockstates and renderers,
and compared the illustrations with their stock sprites. The vanilla PureBDcraft references included stone,
oak timber and end grain, copper and iron, bookshelf, barrel, piston, furnace, glass and lighting. Neither the
original sprites nor a BDcraft archive is a drawing input. I had 1,895 matching mod images. The two exceptions
are noted below. I had no ATM comparison for this pass.

I removed the shared colour-run drawing route and routed block generation through each pack's recipes. The
remaining mask tables constrain UV placement or transparency. The mechanical parts tables contain named model
regions and face directions. The individual pack builders now request their non-block drawings separately.
An isolated comparison against the preceding SVG build found the same 2,416 non-block files byte for byte,
including items, GUIs and entities. This comparison excludes native pass-through files.

For each design I compared both export sizes, with stock enlarged next to the output. For the large device
atlases I also inspected native-resolution crops of the occupied regions. I reviewed colour families by design
plus sample colours and inspected representative animation frames and connected assemblies. I did not view
every colour permutation, animation frame or possible neighbour mask individually. All PNGs passed dimension
and declared alpha checks. All 95 suffix-matched state pairs differed at both sizes. A second check confirmed
visible changes in all 55 non-Fusion vertical strips. Neither count tests in-game timing. The assemblies were
2D composites. There was no Minecraft client, shader or modpack load-order test.

## Create Enchantment Industry 2.5.4b

34 paths. The augmentor moves the shaft separately from the powered plate. The cutter moves two sets of tools,
and the infuser draws its fluid separately from three needles. I checked their renderers plus the brass shelf
and bag renderers. The old plates were divided into small colour fragments. I rebuilt the housings, crystals,
book covers and powered details around the model coordinates. I adjusted the 64-unit grinder bearing and
kept the infuser gauge open. I inspected the 512 by 256 enchanter book spread at native size, including
the narrow spine and page blocks. Needle motion, emissive light and bag movement still need a client check.

## Create Thrusters, Gadgets and Gizmos bundle 2.0 pre-release 4

224 paths. I followed the thruster flame selectors, rotating joystick and aileron-bearing partials. The
Simulated dependency supplies inherited connector geometry. The recipes use 49 model layouts plus aliases.
The table item samples its own narrow side strips and the placed table's dial. I corrected the sparse item
sheet, restored the open centre of the belt wheel, separated the burner's four quadrants, and replaced
steel-looking andesite casings with timber inserts and metal rims. The first alternator windings were identical
in both states, so powered windings now light up. I checked display slots, the 16 clipboard dyes by template,
the 2 by 2 vault assembled from nonadjacent quadrants, battery and tank layouts and both flame sets.
Some atlases retain only referenced regions. Dynamic substitutions outside the resolved model faces, especially
the solid thruster and dock, remain a client risk. Shader data and unrelated art remain separate.

## Modern Industrialization 2.5.11

278 paths. MachineBakedModel chooses overlays by facing and state. TankRenderer supplies the actual fluid
height and lock. I replaced the old tank mosaic with an open window, two glints, fasteners and separately
drawn locks. My first device comparison showed too many fronts identified by an icon alone. I added ram
plates, two-column gauges, pilot lamps, grates, hatch terminals and the coke oven's brick liner. A second
check showed brickwork extending beyond the inset. I clipped it and checked it over a steel casing. I also
compared all raw blocks and both ore hosts, and checked 54 state pairs. Neither runic_multis front sprite
was present in the pinned JAR, so those two designs use the existing rune component without a stock comparison.
Actual fluid surfaces and pipe network combinations need a client check.

## Modern Dynamics 0.9.6

Four machine extender faces. The TOP state selects a normal column or the special top model. I kept the
existing stripes, gear and direction mark after checking the faces and parent models. The change isolates
the shared drawing from the old builder. Dynamic cable geometry outside the four paths was out of scope.

## Oritech 1.2.13

431 paths. I read the machine skin selector, tank renderer and shrinker override, and extracted the named
Java and GeckoLib UV regions. The 117 layouts include 30 geometry templates. I inspected all uncoloured
device sheets and used the assembler to compare the eight alternate skins. I replaced flattened islands
with individually fitted panels, windings, rails, gauges, sockets and ports. The first shrinker covered the
cutout because its moving bone uses a separate fluid. I excluded that override, differentiated the redstone
power states, revised the resource nodes and corrected emerald's colour. A later comparison caught floating
uranium crystals and a single purple plant where the crop model expects paired Soul Flowers. I grounded the
shards and drew two blue blooms with separate stems through all six stages. Ground contact now has a test.
The glow masks, transparent pipe windows and motor frames were inspected separately. Bone movement, dynamic
levels and shader emission were not tested in-game.

## Rechiseled 1.2.6

656 paths. I followed the Fusion provider and checked 590 connected sheets across five layouts plus 66
standalone paths. I inspected the distinct cuts, including the wood-specific drawings. I changed the soil
and compacted deposits to segmented granular material, checked the pitch of the three-gear engraving and
kept the irregular carved scroll. Wrapped grain protruded from fitted planks, and cut planks initially lost
their vertical joints. Explicit clipping and end bevels corrected both. I inspected 3 by 3 assemblies for
Full, Pieced, Simple, Vertical and Horizontal. Full leaves slot 41 empty. The preview simulates joins and
does not verify the installed Fusion version's model selection.

## Silent Gear 4.2.1.1

92 paths. I checked the lit salvager blockstate, shredder gearing, press, charger, lens and glass layouts,
plus the two door halves, timber and ores. I corrected the 80-unit active press head, the glass openings
and the door's lower backing. The fitted lens stays inside its 48-unit region. The meshed pair on the
salvager uses the shared involute profile. The separate five-unit shredder sprite now holds one rotor,
though I found no resolved model face for that sprite. I checked the stacked door, repeated planks and
the lavender End ore. I did not exercise the machines in a client.

## Silent Gear Metalworks 1.5.0

One Uru block. I checked the block model provider and the 139-frame strip with two ticks per frame. The
first finish was too pale, so I shifted the body towards navy and retained the moving highlight. I inspected
11 sampled frames including the first and last. The export retains the pack's reduced strip widths of 64
and 32 pixels at the two pack settings, keeping the heights at 8,896 and 4,448. This is an exception to
the single-block resolution. Playback on an actual graphics device remains untested.

## Sophisticated Storage 1.6.10.2206

177 paths. I checked the dynamic barrel model, limited barrel renderer and table UVs. The two fill strips
are three units wide, with heights 68 and 28. I replaced the packed barrel patches with a cross on the
ends and one vertical binding on the sides. I corrected the three-slot arrangement, fitted the table's
posts and paints and clipped the inner boards after seeing grain cross the frame. I checked the open and
closed faces and composited the three-compartment main and accent layers with contrasting test tints and
the oak body with diamond caps. These test colours do not predict the game's exact tint multiplication.

## Reproducing the evidence

Use the repository's Node dependencies and Inkscape. The first command exports both sizes and an index
per pack to a scratch directory. The second checks existing PNGs against those indexes. The third makes
the two assembly sheets. Replace the output path as needed.

```sh
node Workshop/reviews/legacy-raster.cjs ../review $(node -p "require('./Backlog/existing.json').join(' ')")
node Workshop/reviews/legacy-linkage.cjs ../review $(node -p "require('./Backlog/existing.json').join(' ')")
node Workshop/reviews/legacy-assembled.cjs ../review
```

The digest covers path, both dimensions and SHA-256 of both PNGs in recipe order. Any change invalidates
the corresponding output comparison. Different rasterizer installations can also change PNG bytes.

```text
create_enchantment_industry 73ef9edff7e58e78fb495657c12996ee9095d735664607b9d34eab8e8ff2dda6
createthrusters d92c8c28820583c1ed74970c79d77feffb13f42416a0b5908ef2ddc21dda1284
modern_industrialization 6a0c274e9d2a257ba56fc661cd6090f3f77ab78737f656e579f823df026fdf53
moderndynamics 8425bf6d6731646e7474d0b9c53e68d72f60cfbd0efc7d566bd9b01aba30e77a
oritech 13382a16e54608a24ab0c3c55f3890360bc7ce1cfa16a7c7fe971ed33291bcca
rechiseled c6981d0af4fe07aeaadff9f34d6b3817f97313e41fb39431eef106169b930262
sgearmetalworks 2d1950cc72b054c1289131c283ced178211a3f319718834358211e236f08fb01
silentgear 2dbb7277b12ca55f3075994aee049d8bce8d42e293aed317bf49eec5deacee97
sophisticatedstorage 943e24182d043524728521bb59075b6c858035bf6b5ae074693b2a66132de63a
```

A subsequent isolated master-build check found an absent frame sequence represented as an explicit
undefined property in Silent Gear's in-memory contract. Omitted that property when using the default
sequence. Both production packages now pass, including the ten animations. The active alloy forge
retains interpolation and ten ticks per frame with the default sequence.
