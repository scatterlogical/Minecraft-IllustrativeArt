# Assembly workshop

Run from this folder with Node and the parent workshop's Sharp dependency.

    node build.cjs
    node test.cjs
    node smoke.cjs
    node proof.cjs

Open ../out/Assemblies.html. The hosted edition links back to the previous 38 families in core.html.
The library functions return SVG fragments. Clip each to 128 units before compositing. sheet.cjs does
this for arrays of rows. catalog.cjs exposes the presets and controls through entries. Calling draw(options)
returns tiles and optionally a contextual view, sequence function or model UVs. No reference textures are read.

## Contracts

- layouts.cjs maps cardinal and diagonal neighbours into Create omnidirectional and Fusion full, simple,
  vertical, horizontal and pieced layouts. Athena uses five individual assets. Export each named cell separately.
  Unused atlas slots stay clear. A window interior may also be entirely transparent.
- furniture.cjs cuts the two halves of one continuous drawing at y=128. Both halves require the same options.
- world.cjs exposes growth, track, bonds and casing. Use identical gauge across track sections. The casing grid
  maps the nine roles on a 3 by 3 front. A repeat preview only makes sense on repeatable cells.
- uv.cjs place(regions, artwork) places one fragment per rectangle and supports reversed axes. Pass one enclosing
  rectangle for overlapping UVs where the same painted detail must be shared. Verify with the original regions.
- verify(before, after, width, height, regions, threshold) accepts two decoded straight RGBA buffers, UV arrays
  in 0 to 16 units and a minimum visible channel change. It measures alpha and premultiplied colour at texel
  centres, counts overlap once globally, and reports each rectangle separately. The strict workshop check
  requires visible change in every supplied region, no outside change and no alpha crossings at 128. Only
  include surfaces intended to change. Intentional transparency transitions need their own policy.
- The first four UV profiles are from the pinned mekmm block models. Observer and Console are demonstrations.
  The checks do not model mip filtering, light, shader effects, runtime tint or custom renderer logic.
