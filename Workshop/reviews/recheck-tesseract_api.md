# Tesseract API 1.12.19

Supersedes the overlay route. CubeOverlayRenderHelper builds six directional quads and supplies RGBA
and light at draw time. No local blockstates. This is a neutral selection mask. Decorative glass edges
would change the supplied colour. Drew four white rails on an 80-unit atlas. Reviewed on a dark backing
at 640 and 320 pixels. The aperture stays transparent, with 77,824 and 19,456 opaque white pixels.
check_static.py confirms exact alpha. No adjustments. The live blend and depth path remain untested.

31351bd0f16a1a20cf673542c88a0bd0bb416b3e1fc9fcff47ce1ce0fb17dc99  out/tesseract_api/dist/Illustrated-tesseract_api-128x.zip
b3e6180a05518885fead435c08ca108b5d1c1cbba28d315637e97516316504ac  out/tesseract_api/dist/Illustrated-tesseract_api-64x.zip
