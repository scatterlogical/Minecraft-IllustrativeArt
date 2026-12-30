// The controller and keyboard use separate atlases and the same 256-square source coordinate space.
// Mouse and keyboard handlers draw into the large inset. Leave it dark, including under the title.
module.exports = (kit, coral, sky) => {
  const {at, fit, box, times, plate, panel, disc, fixed, steel, soot, brass, teal, linen, copper, leather,
    pin, stroke, p, star} = require('./create-kit.cjs')(kit)
  const tile = (m, x, y, w, h) => fit(x, y, w, h, plate(m))
  const panelSheet = body => ({body, w:256, h:256, scale:2})
  const inset = (x, y, w, h) => box(soot, 0, x, y, w, h) + box(soot, 1, x+1, y+1, w-2, h-2) +
    box(soot, 3, x+1, y+h-2, w-2, 1)
  const socket = (x, y) => tile(brass, x, y, 18, 18) + inset(x+1, y+1, 16, 16)
  const heading = (m, y, w) => tile(m, 0, y, w, 15) + box(m, 2, 8, y+2, w-16, 11) +
    pin(5, y+7.5, .43) + pin(w-5, y+7.5, .43)
  const pointer = (x, y) => at(x, y, p(steel, [
    [0, 'M0 0L8 8V10L0 18Z'], [3, 'M0 2L6 9L0 16Z'], [5, 'M0 2L6 9L0 6Z']
  ]))
  const frequencies = (x, y) => tile(coral, x, y, 18, 18) + tile(sky, x+18, y, 18, 18)
  const drawer = (x, y, w, h) => tile(steel, x, y, w, h) + inset(x+6, y+6, w-12, h-12)
  // The renderer repeats the two centre pixels between the six-pixel caps. Keep the middle band flat.
  const key = (x, m) => at(x, 127, p(m, [
    [0, 'M1 2L3 0H11L13 2V12L11 14H3L1 12Z'], [1, 'M2 2H12V12H2Z'],
    [3, 'M2 2H12V10H2Z'], [5, 'M2 2L3 1H11L12 2V3H2Z'], [4, 'M2 3H4L2 9Z']
  ]))
  const trash = x => at(x, 127, tile(coral, 0, 0, 18, 18) +
    stroke('M4 6H14 M7 5V4H11V5 M5 7L6 14H12L13 7 M9 8V12', linen[5], 1.25))
  function controller(keys, trim) {
    const y = keys ? 165 : 97
    const frame = heading(trim, 0, 238) + tile(leather, 1, 15, 236, y-15) + inset(6, 19, 226, y-23) +
      tile(steel, 0, y, 208, 30) + tile(steel, 208, y, 30, 30) +
      socket(8, y+6) + socket(184, y+6) + socket(213, y+6)
    if (keys) return panelSheet(frame + tile(steel, 0, 225, 214, 30) + inset(6, 231, 70, 18) +
      frequencies(81, 231) + socket(167, 231) + socket(190, 231))
    return panelSheet(frame + pointer(238, 103) + frequencies(0, 127) +
      p(linen, [[4, 'M36 127H54L45 137Z', 1], [5, 'M38 128H51L44 131Z']]) +
      tile(brass, 54, 127, 6, 6) + key(60, brass) + key(73, leather) + trash(95) + trash(113) + socket(136, 127) +
      heading(trim, 145, 214) + tile(leather, 1, 160, 212, 50) + drawer(11, 169, 192, 32) +
      inset(18, 176, 70, 18) + frequencies(93, 176) + socket(179, 176) + heading(trim, 210, 214))
  }
  function altitude() {
    const rail = x => tile(steel, x, 0, 14, 206) + box(soot, 0, x+3, 4, 8, 198) +
      times(49, i => box(steel, i%5 ? 3 : 5, x+4, 6+i*4, i%5 ? 4 : 6, i%5 ? 1 : 2))
    return panelSheet(inset(12, 2, 18, 202) + rail(0) + rail(28) + tile(coral, 48, 0, 10, 200) +
      times(19, i => box(coral, 1, 48, 9+i*10, 10, 1)) + tile(brass, 64, 0, 26, 16) +
      inset(67, 3, 20, 10) + stroke('M69 8H87', brass[5], 1.5))
  }
  function assembly() {
    // The lower three rows are tintable rail previews, with arrows in the gaps between rows.
    const wagon = (x, y, w, row) => at(x, y, box(linen, 5, 0, 0, w, 3) +
      box(linen, 5, 2, 3, 2, 2) + box(linen, 5, w-4, 3, 2, 2) +
      (row === 2 ? '' : box(linen, 5, 1, -2, w-2, 1) + box(linen, 5, 2, -1, 1, 1) +
        box(linen, 5, w-3, -1, 1, 1)) + (!row && w === 17 ? box(linen, 5, 5, -4, 2, 3) : ''))
    const convoy = times(3, i => times(5, j => wagon([3,23,36,45,65][j], [210,221,231][i], [17,12,7,17,17][j], i)))
    return panelSheet(heading(sky, 0, 192) + inset(1, 15, 190, 16) + tile(steel, 0, 31, 192, 6) +
      tile(steel, 1, 37, 190, 111) + inset(22, 43, 148, 96) + box(soot, 3, 34, 57, 124, 1) +
      tile(steel, 0, 148, 162, 30) + tile(steel, 162, 148, 30, 30) + pointer(192, 154) +
      tile(teal, 167, 154, 18, 18) + stroke('M171 163L175 167L181 159', linen[5], 2) +
      tile(steel, 1, 179, 150, 18) + box(steel, 2, 1, 198, 150, 1) + tile(steel, 1, 200, 150, 4) +
      p(steel, [[4, 'M152 185L156 179L160 185Z']]) + convoy +
      p(linen, [[5, 'M0 214L2 215.5L0 217Z M0 225L2 226.5L0 228Z']]))
  }
  function cap() {
    // In eighths of a model pixel. The bill, crown and rotated side faces share the top 11 rows.
    const bill = tile(soot, 0, 0, 72, 16) + stroke('M3 8Q36 16 69 8', brass[4], 2)
    const crown = fit(0, 16, 72, 72, panel(soot)) + box(soot, 1, 0, 16, 72, 16) +
      times(9, i => box(steel, 2, 2+i*8, 19, 5, 1)) + stroke('M1 29H71', brass[3], 2) +
      tile(soot, 72, 16, 32, 72) + box(soot, 1, 88, 16, 10, 72) + box(brass, 3, 89, 16, 2, 72)
    const trim = tile(soot, 16, 112, 112, 16) + box(brass, 4, 16, 122, 112, 3) + pin(24, 119, .85)
    const wings = p(brass, [
      [1, 'M72 104L92 112 112 104 105 118 92 124 79 118Z'],
      [4, 'M72 104L92 112 112 104 108 111 92 116 76 111Z M77 113L92 118 107 113 103 118 92 122 81 118Z']
    ]) + disc(brass, 92, 117, 9) + disc(teal, 92, 117, 7) + star(linen, 92, 117, 6)
    return fixed(bill + crown + trim + wings)
  }
  return id => {
    if (id === 'altitude_sensor') return altitude()
    if (id === 'ship_dock_assemble') return assembly()
    if (id === 'pilot_cap') return cap()
    if (id === 'texture') return fixed(fit(0, 0, 32, 64, panel(steel)))
    const sheet = /^((advanced|analogue)_controller\/analogue_controller|linked_typewriter\/linked_typewriter)$/
    if (sheet.test(id.replace(/_keys$/, ''))) {
      return controller(id.endsWith('_keys'), id.startsWith('advanced') ? copper : brass)
    }
  }
}
