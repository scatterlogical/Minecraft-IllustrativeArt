// Productive Metalworks and its integration mods multiply the entire still by the fluid tint.
// Use neutral values and keep the waves periodic across both edges of every tile.
const {path, rect, at, scale} = require('../surface.cjs')

module.exports = function molten(frame, count) {
  // The native playback list reverses at the last frame. Ease into both turns.
  const time = (1 - Math.cos(Math.PI * frame / (count - 1))) / 2
  const wave = (offset, amplitude) => Math.round(amplitude * Math.sin(offset + time * 3.7))
  const facet = (color, points) => path(color, 'M' + points.join(' ') + 'Z')
  function ribbon(y, phase, width) {
    const positions = [0, 14, 31, 49, 68, 86, 109, 128]
    const edge = positions.map((x, i) => {
      const angle = phase + 2 * Math.PI * x / 128
      const bend = (i === 0 || i === 7) ? 0 : wave(angle, 5)
      return [x + bend, y + wave(angle, 7) + wave(phase - 2 * angle, 3)]
    })
    const underneath = edge.map(([x, v], i) =>
      [x, v + width + wave(phase + 4 * Math.PI * positions[i] / 128, 3)])
    const crest = edge.map(([x, v], i) => [x, v + [3, 5, 2, 4, 6, 3, 1, 3][i]])
    return facet('#999999', [...edge, ...underneath.reverse()]) +
      facet('#ececec', [...edge, ...crest.reverse()])
  }

  function eddy(x, y, size, phase) {
    const swell = size * (1 + .15 * Math.cos(phase + 4 * time))
    const highlight = path('#ffffff', 'M-18 1L-8 -5 4 -6 15 -3 1 -3 -7 -2Z') +
      path('#f6f6f6', 'M-24 4L-15 3 -20 6Z M4 -9L15 -8 20 -5Z')
    const hollow = path('#858585', 'M-19 3L-4 -2 16 -1 22 2 7 1 -3 5Z') +
      path('#aeaeae', 'M-11 4L-1 1 14 1 6 4Z')
    return at(x + wave(phase, 6), y + wave(phase + 1, 4), scale(swell, swell, hollow + highlight))
  }

  return rect(0, 0, 128, 128, '#c5c5c5') +
    ribbon(12, .3, 11) + ribbon(55, 3.8, 14) + ribbon(98, 1.6, 10) +
    eddy(42, 39, 1.04, .2) + eddy(100, 82, .77, 2.6) + eddy(22, 117, .53, 5)
}
