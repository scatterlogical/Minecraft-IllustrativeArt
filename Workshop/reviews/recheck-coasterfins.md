# Create Coasters Simulated Additions 0.2.5 (metadata 0.2.2)

Reviewed the 23 block images, including the cart sheets, using the pinned models, renderers, hinge constants
and three default paint colours. Checked the observer, rail and copper reference language. Used Create's
own casing sprites in station, sensor and fog machine projections. Compared the four restraint positions
together at 0 and 105 degrees on each cart. Inspected both sizes, including the separate cart nose.

Three model overrides were necessary. The two solid brass rim planes hid the fin polarity even on the stock
projection. Bound those exposed faces to the positive and negative drawings and checked four angles.
The floor on both Toutatis models reached V 16.1875. Clamped it to 16. coaster-carts.cjs checks the exported
models against the originals with only those bindings and coordinates changed, ignoring a comment.
Doubled front trim resolution so the 0.125-unit strip gets a sample at 64. Reduced the sensor eye to avoid
red on its rim. Effective UV checks at both sizes found 4,089 solid regions and nine partial or subpixel
regions with no losses. Only 23 PNGs changed and three models were added per ZIP. The default colours and
restraint poses are offline previews. Moving rides and in-world overlays still need client testing.

10d7ed860e8d27261733cf21072c5951fba67d224139c9914f7d1d560ab12dc4  out/coasterfins/dist/Illustrated-coasterfins-128x.zip
8f8b2424d9821c706fc83005bd17837497cf39a5e13f9c50302a242d240c70c7  out/coasterfins/dist/Illustrated-coasterfins-64x.zip
