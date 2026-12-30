// Run directly for the SVG master check or pass a Workshop render directory to inspect exported PNGs.
const assert = require('node:assert/strict')
const path = require('node:path')
const sharp = require('sharp')
const {createHash} = require('node:crypto')
const kit = require('../fittings.cjs')(require('../base.cjs'))
const draw = require('./index.cjs')
const root = process.argv[2]
const families = {
  naturescompass: [32, /^item\/naturescompass_\d{2}$/],
  sophisticatedbackpacks: [45, /^item\/.+_upgrade$/],
  farmersdelight: [34, /^item\/.*canvas_sign$/],
  ars_nouveau: [2, /^item\/archwood_(hanging_)?sign$/],
  framedblocks: [2, /^item\/framed_(hanging_)?sign$/],
  alltheores: [188, 'metals'],
  railcraft: [75, 'metals']
}

async function pixels(ns, key, recipe, size) {
  let source
  if (root) {
    source = sharp(path.join(root, 'png', String(size), 'assets', ns, 'textures', key + '.png'))
  } else {
    const {body, w, h} = draw(kit, ns, key, recipe)
    assert.doesNotMatch(body, /undefined|NaN|Infinity|<image|<script/, key)
    source = sharp(Buffer.from(kit.svg(body, w, h))).resize(size, size)
  }
  const {data, info} = await source.ensureAlpha().raw().toBuffer({resolveWithObject:true})
  assert.deepEqual([info.width, info.height], [size, size], key)
  const pixel = (x, y) => {
    const offset = 4 * (Math.floor(y * size) * size + Math.floor(x * size))
    return data.subarray(offset, offset + 4)
  }
  if (ns === 'naturescompass') {
    const angle = (Number(key.slice(-2)) - 16) * Math.PI / 16
    const [r, g, b, alpha] = pixel(.5 + .148 * Math.sin(angle), .5 - .148 * Math.cos(angle))
    assert.ok(alpha > 240 && r > 1.4 * g && r > 1.4 * b, 'Needle orientation ' + key)
  }
  if (key.endsWith('_sign')) {
    const post = pixel(.5, .88)[3]
    assert.ok(key.includes('hanging') ? post === 0 : post > 240, 'Sign support ' + key)
  }
  return createHash('sha256').update(data).digest('hex')
}

async function test() {
  for (const size of [64, 128]) {
    let total = 0
    for (const [ns, [count, pattern]] of Object.entries(families)) {
      const recipes = require('../../Packs/' + ns + '/direct.json')
      const seen = new Map()
      for (const [key, recipe] of Object.entries(recipes)) {
        const selected = pattern === 'metals' ?
          recipe.kind === 'tool' || /^item\/.+_rail$/.test(key) : pattern.test(key)
        if (!selected) continue
        const id = await pixels(ns, key, recipe, size)
        assert.ok(!seen.has(id), ns + ' duplicate ' + key + ' and ' + seen.get(id))
        seen.set(id, key)
      }
      assert.equal(seen.size, count, ns)
      total += seen.size
    }
    console.log(size + 'x passed ' + total + ' item variants across ' + Object.keys(families).length + ' namespaces')
  }
}
test().catch(error => {
  console.error(error)
  process.exitCode = 1
})
