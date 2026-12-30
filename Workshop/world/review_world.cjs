// Create row-aligned review plates for in-game world captures, with a full-frame mode for large entities.
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const sharp = require('sharp')
sharp.cache(false)

const [report, output, flag] = process.argv.slice(2)
if (!report || !output || (flag && flag !== '--full')) {
  throw Error('Expected the compare_world.py report, a fresh output directory and optional --full')
}
const full = flag === '--full'
const frames = JSON.parse(fs.readFileSync(path.join(report, 'frames.json'), 'utf8'))
const sizes = ['stock', '64x', '128x']
const width = 1024
const height = full ? 512 : 288
const top = full ? 0 : 96
const rows = full ? 1 : 2
const gap = 26
const background = '#1b2430'
const index = ['plate\trow\tgroup\tpage\tsample\tfile\tsubjects']

function label(value, y) {
  const text = value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const fontSize = Math.min(14, Math.floor(1650 / value.length))
  const xml = '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="26">' +
    '<text x="8" y="18" font-size="' + fontSize + '" font-family="DejaVu Sans Mono" fill="#edeee9">' +
    text + '</text></svg>'
  return {input: Buffer.from(xml), top: y, left: 0}
}

function caption(subjects) {
  const parts = subjects.map(subject => {
    const [action, target] = subject.includes('=') ? subject.split('=') : ['', subject]
    const short = target.split(',')[0].split('@').map(id => id.split(':').pop()).join('@')
    return {action, short}
  })
  if (parts.every(item => item.action && item.short === parts[0].short)) {
    return parts[0].short + '   ' + parts.map(item => item.action).join(' / ')
  }
  return parts.map(({action, short}) => action && action !== 'single' ? action + ' ' + short : short).join(' / ')
}

async function render() {
  if (!frames.length) throw Error('Empty review index')
  fs.mkdirSync(output)
  for (let first = 0; first < frames.length; first += rows) {
    const group = frames.slice(first, first + rows)
    const layers = []
    const name = 'world-' + String(first / rows).padStart(3, '0') + '.png'
    let y = 0
    for (const frame of group) {
      for (const size of sizes) {
        const data = fs.readFileSync(path.resolve(report, frame.images[size]))
        if (crypto.createHash('sha256').update(data).digest('hex') !== frame.digests[size]) {
          throw Error('Capture changed after analysis: ' + frame.images[size])
        }
        const panel = await sharp(data).extract({top, left: 0, width, height}).png().toBuffer()
        const reference = frame.group + ' ' + frame.page + ' #' + (frame.sample + 1)
        const title = [reference, size, caption(frame.subjects)].join('   ')
        index.push([name, y / (height + gap), frame.group, frame.page, frame.sample, frame.images[size],
          frame.subjects.join(' ')].join('\t'))
        layers.push(label(title, y), {input: panel, top: y + gap, left: 0})
        y += height + gap
      }
    }
    await sharp({create: {width, height: y, channels: 3, background}})
      .composite(layers).png().toFile(path.join(output, name))
  }
  fs.writeFileSync(path.join(output, 'index.tsv'), index.join('\n') + '\n')
  console.log(frames.length, 'sets of three captures on', Math.ceil(frames.length / rows), 'plates')
}

render().catch(error => {
  console.error(error)
  process.exitCode = 1
})
