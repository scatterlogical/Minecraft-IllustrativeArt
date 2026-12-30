// Draw the state represented by the resource key. Sampling the dye alone can collapse neighbouring variants.
function compass(f, index) {
  const {round, repeat, rot, gem, path, leaf} = f
  const {h, b, l, q, d, t, j} = f.c
  // The predicate at zero uses frame 16, with frame 24 pointing east and frame 00 pointing south.
  const bearing = (index - 16) * 360 / 32
  const dial = round(h, 64, 64, 1.34) + round(b, 64, 64, 1.22) + round(d, 64, 64, 1.08) +
    round(t, 64, 64, .96) + repeat(16, i => rot(i * 22.5,
      path(i % 4 ? q : b, 5, i % 4 ? 'M62 25H66L64 31Z' : 'M60 24H68L64 36Z')))
  const needle = path(q, 3, 'M54 64L64 102L74 64Z', 3) + path(q, 5, 'M57 67L64 90V67Z') +
    path(j, 4, 'M52 66L64 22L76 66Z', 4) + path(j, 3, 'M64 28L73 64H64Z') +
    path(q, 5, 'M56 59L64 29L61 56Z')
  const twigs = leaf(l, 27, 105, -13, .81) + leaf(l, 30, 105, -60, .68) +
    leaf(l, 94, 22, 112, .64) + leaf(l, 96, 25, 175, .62)
  return dial + rot(bearing, needle) + gem(b, 64, 64, .55) + twigs
}

function sign(f, name, fallback) {
  const {plate, at, repeat, ring, pin, ramp, path} = f
  const {s, h, q, d} = f.c
  const hanging = name.includes('hanging')
  const dye = name.replace(/(hanging_)?canvas_sign$/, '').replace(/_$/, '')
  const cloth = f.dyes[dye] ? ramp(f.dyes[dye]) : dye ? fallback : q
  const dark = ['black', 'blue', 'brown', 'gray', 'purple'].includes(dye)
  const support = hanging ? repeat(2, i => repeat(3, n => ring(s, 26+i*76, 12+n*13, .31))) :
    plate(h, 53, 68, 22, 53)
  const board = plate(h, 5, 0, 118, 68) + plate(cloth, 10, 5, 108, 58) +
    path(dark ? q : d, dark ? 5 : 1, 'M22 20H107V27H22Z M22 37H88L78 45H22Z') +
    repeat(4, i => pin(16+96*(i%2), 12+44*Math.floor(i/2), .59))
  return support + at(0, hanging ? 39 : 15, board)
}

// Shared copper edge connector, distinct status plates and a pictogram for each operation.
function upgrade(f, name) {
  const {plate, repeat, path, rune, small, gem, line, ring, at, tool, rot} = f
  const {d, b, q, t, l, v, j, s, u, a, e, h} = f.c
  const advanced = name.startsWith('advanced_')
  const automatic = name.startsWith('auto_')
  const action = name.replace(/^(advanced_|auto_)/, '').replace(/_upgrade$/, '')
  const icons = {
    compacting: () => rune(q, 'pull'),
    deposit: () => rune(q, 'down'),
    feeding: () => rune(j, 'heart'),
    filter: () => path(q, 4, 'M9 16H119L76 70V102L51 116V70Z', 6) + path(q, 2, 'M31 29H98L88 42H40Z'),
    magnet: () => line(j, 'M25 19V70Q24 111 64 111Q104 111 103 70V19', 26) +
      plate(q, 10, 9, 30, 24) + plate(q, 88, 9, 30, 24),
    pickup: () => rune(q, 'up'),
    pump: () => rune(u, 'water'),
    refill: () => rune(l, 'arc'),
    restock: () => rune(b, 'field'),
    tool_swapper: () => tool(q, 'wrench', b),
    void: () => rune(v, 'portal'),
    anvil: () => path(s, 3, 'M3 23H121V55L83 70V89L100 108H34L51 89V61L20 51Z', 6) +
      path(s, 5, 'M10 26H118L100 38H27Z'),
    blasting: () => rune(a, 'rays'),
    battery: () => rune(b, 'bolt'),
    alchemy_bench: () => rune(v, 'flask'),
    botanist_workbench: () => rune(l, 'plant'),
    carpenters_table: () => tool(s, 'axe', h),
    glassblower: () => rune(e, 'mist'),
    loom_table: () => repeat(4, i => at(i*26, 0, line(i%2 ? q : t, 'M24 14V111', 10))) +
      line(b, 'M9 35H119 M9 79H119', 10),
    mason_table: () => tool(s, 'pickaxe', b),
    tinkering_table: () => rune(b, 'gear'),
    crafting: () => repeat(9, i => plate(q, 8+i%3*38, 8+Math.floor(i/3)*38, 33, 33)),
    everlasting: () => rune(l, 'shield'),
    inception: () => f.bag(v, true),
    jukebox: () => rune(q, 'music'),
    smelting: () => rune(a, 'fire'),
    smithing: () => tool(s, 'hammer', b),
    smoking: () => rune(s, 'wind'),
    stonecutter: () => small(rot(-10, f.gear(s, 64, 64, 1.25)), 114) + plate(h, 8, 74, 112, 28),
    tank: () => rune(e, 'wave'),
    xp_pump: () => rune(l, 'water') + gem(q, 66, 77, .74)
  }
  const rim = advanced ? b : automatic ? t : f.ramp('ba6a4a')
  const badge = advanced ? gem(e, 104, 25, .66) : automatic ? ring(l, 103, 26, .37) : ''
  return repeat(6, i => plate(b, 20+i*16, 95, 9, 23, 2)) + plate(d, 7, 10, 114, 99, 10) +
    plate(rim, 11, 14, 106, 90, 9) + plate(d, 20, 23, 88, 72, 8, true) +
    at(0, -5, small(icons[action](), 73)) + badge
}

function rail(f, name) {
  const {s, b, d, v, a, h, q} = f.c
  const {plate, at, repeat, rot, pin, small} = f
  const metal = {standard:s, advanced:b, high_speed:a, reinforced:v, wooden:h, electric:d}[name]
  const sleepers = repeat(3, i => at(0, i*38, plate(h, 19, 19, 90, 15) + pin(25, 26, .42) + pin(103, 26, .42)))
  const tracks = repeat(2, i => plate(metal, 32+i*50, 4, 14, 120))
  const badge = name === 'electric' ? small(f.bolt(q), 56) : ''
  return small(rot(39, sleepers + tracks), 112) + badge
}

function metalColor(f, name, fallback) {
  return f.palette({
    iridium:'e8dbff', platinum:'9bcdd1', osmium:'608fc0', ruby:'d84253', sapphire:'416ad3', peridot:'84c441',
    signalum:'e54d2b', lumium:'fff28b', enderium:'24797c', saltpeter:'edeae4', coppepr:'d87e4d'
  })(name, fallback)
}

module.exports = {compass, sign, upgrade, rail, metalColor}
