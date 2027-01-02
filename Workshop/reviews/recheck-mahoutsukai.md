# Mahou Tsukai 1.36.29

Read MahoujinRenderer and its nested MahoujinData. Both editable seals must be 256 square even in
the 64 pack. The scan uses exact packed RGBA. Replaced fractional row rectangles after the first
export left 510 blue pixels at alpha 254. mahoutsukai.py exercises the three keys in both ZIPs.
Each seal now has 1020, 188 and 52 exact hits. The original green disc has four more pixels.
The white casting wheel and rune strip retain neutral tinting. Preserved the three ring widths,
smaller square bounds and the white barrier flash.

Viewed the mod originals, vanilla fire, soul fire, wool, enchanting table and glazed motifs, then
both exports and the circuit, projector, cloth, barrier and fire models. Aligned the fine boundary
stroke at 64 and replaced straight grass-like flames with hooked tongues and a brighter first layer.
Reviewed the four 32-frame strips. Wrap deltas fall within each strip's internal range. Preserved
the offset fire sequence and still-water timing. 62 state files, 49 models, no lost UV regions.
The unused black_fire_item model names two absent textures without underscores. The actual item
uses black_fire_layer_0. Only 26 block PNGs changed per archive. Shader effects remain untested live.

fa9e0692224b2daa95a4de93d6659e5caa3862186fe40c72718a61d686a28980  out/mahoutsukai/dist/Illustrated-mahoutsukai-128x.zip
91f3506e1b5ad0876d87f4c0081f0b99c1cd46aa3583257220d6d400142a3142  out/mahoutsukai/dist/Illustrated-mahoutsukai-64x.zip
