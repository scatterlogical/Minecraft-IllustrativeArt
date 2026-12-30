// Details that communicate damage, area and material composition even at inventory scale.
function anvil(f, wear) {
  const {plate, path, rot, gem} = f
  const {d, h, s, b} = f.c
  const grip = rot(43, plate(h, 53, 46, 20, 92, 6) + plate(b, 51, 78, 24, 12, 3) + gem(b, 63, 123, .34))
  const iron = path(s, 2, 'M35 12H119V43L104 50V62L118 72V91H46V74L62 62V50L35 42Z', 5) +
    path(s, 3, 'M41 17H114L94 38H55Z M66 48L79 53 65 65Z M53 77H111L94 85H53Z') +
    path(s, 5, 'M42 17H74L53 22 41 32Z') + path(s, 1, 'M55 43H110L99 50H65Z')
  const chip = path(d, 0, 'M92 11H107L91 26 96 33 72 48 86 31 82 25Z') +
    path(s, 5, 'M107 15L97 28 102 35 87 43 96 33 91 26Z')
  const split = path(d, 0, 'M55 10H73L63 25 82 37 63 33 50 44 55 27Z M82 92L77 79 90 66 96 73 87 81 93 92Z') +
    path(s, 5, 'M72 14L68 25 78 34 63 25Z M94 77L101 88H93L87 81Z')
  return grip + iron + (wear ? chip : '') + (wear === 2 ? split : '')
}

function drill(f, count) {
  const {plate, repeat, path} = f
  const {d, s, j, b} = f.c
  const pitch = 70 / count
  const board = plate(d, 15, 5, 98, 111, 11) + plate(s, 20, 8, 87, 98, 8) + plate(d, 26, 17, 76, 76, 5)
  const contacts = plate(j, 26, 101, 76, 20) + repeat(4, i => plate(b, 32 + 17 * i, 105, 12, 17, 2))
  const cells = repeat(count * count, i => {
    const x = 30 + i % count * pitch
    const y = 21 + Math.floor(i / count) * pitch
    return plate(i === (count * count - 1) / 2 ? j : s, x, y, pitch - 2, pitch - 2, 2)
  })
  return board + contacts + cells + path(s, 5, 'M24 13H60L29 16 24 30Z')
}

function fragment(f, m) {
  return f.path(m, 3, 'M20 42L66 12 111 39 81 46 94 61 43 116 50 80Z', 5) +
    f.path(m, 1, 'M51 103L68 44 100 39 76 45 89 61Z') +
    f.path(m, 4, 'M25 42L66 17 67 44 52 79Z') + f.spark(m, 50, 39, .53)
}

function crumbling(f, m) {
  return f.place(5, 4, 105, f.jewel(m)) + f.path(m, 0, 'M80 26L57 57 68 65 37 92 55 67 42 60Z') +
    f.path(m, 5, 'M79 32L64 57 76 66 56 79 68 65 57 57Z') +
    f.gem(m, 92, 96, .76) + f.gem(m, 64, 114, .43) + f.gem(m, 111, 70, .34)
}

function alloyDust(f, m) {
  const v = f.ramp('b546e3')
  return f.dust(m) + f.path(v, 3, 'M7 85L29 66 49 37 53 57 75 70 56 83 41 78 38 102 28 99Z', 2) +
    f.path(v, 5, 'M16 84L49 46 37 68 42 74Z') + f.gem(v, 87, 93, .46) + f.gem(v, 19, 47, .36)
}

module.exports = {anvil, drill, fragment, crumbling, alloyDust}
