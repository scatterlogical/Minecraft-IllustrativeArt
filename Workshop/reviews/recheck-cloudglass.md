# Cloud Glass

The 16 translucent cube models sample the primary set. I found no blockstate using
the 16 transparent alternates, so I retained both sets separately. ClientTick fills
the screen at eye level with the dye RGB and alpha 128. That effect stays in code.

Compared the two flat stock fills with vanilla blue, white and tinted glass.
I drew wrapping diagonal reflections with no frame to break adjacent faces.
I checked all 32 tiles at 128 and 64 and projected blue, red and white on the cube.
White lost almost all contrast in the first pass, so I lowered its base and checked
both white tiles and the cube again. The projection shows orientation only.
check_static.py verified exact 163 and 102 alpha across both exports and unchanged
other entries. No in-game overlay or translucency sorting test.

b92f8ec90bbdfb4bd8a551189643f1e91cb9a8fdb2da08f8a8c935a936dc6374  out/cloudglass/dist/Illustrated-cloudglass-128x.zip
d63858187a88367bb61a43bfcab9e034ceb7780825613072e27460ccbc681a7c  out/cloudglass/dist/Illustrated-cloudglass-64x.zip
