# Lootr 1.21.1-1.11.38.127

I followed ClientSetup, the barrel and brushable loaders, chest, pot, shulker, frame and item renderers,
the minecart dispatcher and trophy UVs. No competing owners surfaced in the pinned or nested mod archives.
The jar registers 15 relevant textures outside block, including the trophy's chest_opened and a pottery
pattern selectable via sherd data. Standard and vanilla material fallbacks remain in place.

The server sets BarrelBlock.OPEN while the client mixin supplies a separate per-player OPENED flag.
In the physically open model both current-style selectors pointed to closed children. I rebound only
those two parents to their existing open counterparts. The ZIP test compares the whole loader against
the pinned original plus that change and checks all eight combinations of style, viewer and lid.

I compared every export with stock at both sizes and studied PureBDcraft's chests, barrel, shulker,
pottery, frame parent and archaeology stages. After the first pass I changed the chest grain to
diagonal staves, moved trapped jewels clear of the clasp, joined the shulker trim across the teeth,
restored a legacy barrel jewel and adjusted sand ripples against neighbouring tiles. Repeat and
assembly views included moving lids, the trophy, framed borders, ordinary and marked pots and debris.

Both production packs pass 20 block and 15 renderer maps, original atlas masks, nine state files
and 157 projected UV regions. All three GUI sprites remain byte-identical. These are offline
projections with reconstructed vanilla geometry, including an approximate closed pot. I did not test
live multiplayer, minecart motion, arbitrary item contents, third-party sherd data or shader lighting.

Run `python Workshop/reviews/check_lootr.py out/lootr MODS PUREBDCRAFT_ZIP --proof CHECKS`.
