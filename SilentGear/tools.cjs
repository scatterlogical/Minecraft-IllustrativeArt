// Original Silent Gear tools. Coordinates are relative to the ferrule, with the edge pointing up.
module.exports = ({paint, group, steel, wood, brass, pin}) => {
  const leather = '351e29 512332 843235 a54235 de7041 ffba62'.split(' ')
  const result = {}
  const polygon = points => 'M' + points + 'Z'
  const panel = (palette, shade, points, width) => paint(palette, [[shade, polygon(points), width]])
  const surface = (silhouette, shadow, deep, light, glint) => paint(steel, [
    [3, polygon(silhouette), 3.8], [2, polygon(shadow)], [1, polygon(deep)],
    [4, polygon(light)], [5, polygon(glint)]
  ])
  const muted = art => art.replace(/#[0-9a-f]{6}/gi, value => {
    const rgb = value.slice(1).match(/../g)
    return '#' + rgb.map(c => Math.round(51 + parseInt(c, 16)*0.68).toString(16).padStart(2, '0')).join('')
  })
  const wrap = paint(leather, [
    [3,'M-9 -1 L8 -6 10 2 8 7 10 13 8 18 10 25 9 30 -8 34 -10 27 -8 21 -10 15 -8 9Z',2.9],
    [1,'M5 -3 L9 2 7 8 9 13 7 18 9 27 8 29 -6 32 -8 29 1 26Z'],
    [1,'M-8 8 L8 1 7 5Z M-8 18 L8 11 7 15Z M-8 28 L8 21 6 25Z'],
    [4,'M-8 0 L5 -4 -5 3 -7 7Z M-7 10 L3 7 -5 13 -7 17Z M-7 20 L4 17 -5 23 -7 27Z']
  ])
  const ferrule = paint(brass, [
    [3,'M-11 0 L10 -1 12 6 8 12 -8 13 -12 8Z',3.2],
    [1,'M4 1 L9 0 10 6 7 11 -7 11 -10 8 4 7Z'],
    [4,'M-9 1 L3 1 2 6 -9 7Z'],[5,'M-9 1 L0 1 -6 4 -9 6Z']
  ])
  const socket = paint(steel, [
    [2,'M-11 -10 L4 -14 12 -10 12 7 5 12 -9 9 -13 0Z',3],
    [1,'M7 -10 L10 -8 10 6 5 10 -7 8 4 5Z'],
    [4,'M-11 -9 L3 -12 7 -10 -4 -6 -9 4Z'],
    [5,'M-11 -9 L2 -12 -6 -8 -10 -3Z']
  ])
  const guard = paint(brass, [
    [3,'M-28 -10 L-19 -4 0 -6 17 -3 26 -9 25 2 17 8 5 6 0 10 -5 6 -21 7 -27 2Z',3.2],
    [1,'M-24 1 L-16 3 -1 0 15 4 24 -2 23 2 17 6 5 4 0 8 -6 4 -20 5Z'],
    [4,'M-26 -7 L-20 -2 0 -4 11 -2 -10 0 -23 -1Z M17 -2 L24 -6 22 -3 17 0Z'],
    [5,'M-15 -2 L-2 -4 -7 -1Z']
  ]) + pin(0,0,1.12)
  function staff(length) {
    const y = length
    return paint(wood, [
      [3,`M-6 -3 L6 -3 8 ${y-16} 10 ${y-4} 5 ${y+6} -5 ${y+6} -10 ${y-1} -7 ${y-16}Z`,3.4],
      [1,`M2 0 L5 0 6 ${y-18} 8 ${y-4} 4 ${y+4} -5 ${y+3} 2 ${y-12}Z`],
      [4,`M-4 6 L0 4 -2 ${y-22} -5 ${y-16}Z`],
      [2,`M-4 ${y-28} L2 ${y-44} -1 ${y-27}Z`]
    ]) + group('translate(0 '+(y-6)+') scale(.94)',ferrule)
  }
  function centered(shape, art) {
    const coords = shape.match(/-?\d+\s+-?\d+/g).map(pair => pair.split(' ').map(Number))
    const u = coords.map(([x,y]) => (x-y)*Math.SQRT1_2)
    const v = coords.map(([x,y]) => (x+y)*Math.SQRT1_2)
    const mid = a => (Math.max(...a)+Math.min(...a))/2
    const span = a => Math.max(...a)-Math.min(...a)
    const scale = 107/(Math.max(span(u),span(v))+4)
    return group(`translate(64 64) scale(${scale}) translate(${-mid(u)} ${-mid(v)}) rotate(45)`, art)
  }
  function make(name, length, outline, shade, deep, light, glint, edge, cut, kind='socket') {
    const orientation = `translate(14 114) rotate(45) translate(0 ${-length})`
    const assembled = art => group(orientation, art)
    const inset = kind === 'socket' ? socket : ''
    const face = surface(outline,shade,deep,light,glint)
    const head = face + inset
    const rod = assembled(staff(length))
    const binding = assembled(group('translate(0 7)', ferrule))
    const grip = assembled(group('translate(0 '+(length-40)+')',wrap))
    const bladeGuard = kind === 'guard' ? guard : ''
    const complete = assembled(head + bladeGuard)
    const boss = assembled(pin(0,-1,kind==='socket' ? .86 : .66))
    const sharp = panel(steel,5,edge)
    const smooth = panel(steel,4,light)
    const mask = (id, path, contents) => {
      id = name+'-'+id
      return `<defs><clipPath id="${id}"><path d="${path}"/></clipPath></defs>` +
        `<g clip-path="url(#${id})">${contents}</g>`
    }
    const flakes = paint(steel, [
      [2,'M-8 -17 L1 -29 6 -28 1 -21 3 -19 -6 -10Z M-32 -5 L-29 -14 -15 -11 -24 0Z'],
      [4,'M-11 -22 L-7 -31 -2 -34 -2 -30Z M-4 -40 L-1 -48 4 -50 3 -47Z M21 3 L27 -7 30 -2Z']
    ])
    const spots = mask('flakes',polygon(outline),flakes)
    const jag = name==='mattock' ? '-17 -90 -18 -12 -14 -9 -19 -6 -15 2 -18 5 -18 90 90 90 90 -90' :
      name==='sickle' ? '-90 -41 -34 -41 -31 -34 -28 -39 -18 -30 0 5 12 8 12 90 -90 90' :
      cut === 'left' ? '-18 -95 -21 -10 -14 -13 -22 1 -17 3 -23 12 -19 14 -24 95 100 95 100 -95' :
      cut === 'short' ? '-90 -17 -14 -13 -6 -8 -3 -16 4 -11 4 -15 13 -20 15 -13 90 -15 90 90 -90 90' :
      '-90 -35 -18 -32 -10 -27 -3 -39 1 -29 11 -35 22 -29 90 -35 90 90 -90 90'
    const wound = name==='mattock' ? '-18 -12 -14 -9 -19 -6 -15 2 -18 5 -15 5 -10 1 -14 -5 -9 -11' :
      name==='sickle' ? '-37 -40 -31 -34 -28 -39 -18 -30 -25 -29 -28 -32 -34 -28' :
      cut === 'left' ? '-21 -9 -14 -13 -22 1 -17 3 -23 12 -19 14 -18 5 -13 2 -17 0 -8 -18' :
      cut === 'short' ? '-14 -13 -6 -8 -3 -16 4 -11 4 -15 13 -20 7 -11 6 -6 -2 -10 -4 -4' :
      '-18 -32 -10 -27 -3 -39 1 -29 11 -35 22 -29 12 -31 -2 -23 -3 -31 -9 -21'
    const split = (id, shape) => mask('damage-'+id,polygon(outline),shape)
    const fracture = split('facet',panel(steel,1,wound))
    const fractureLine = mask('cut',polygon(jag),split('line',panel(steel,4,wound)))
    const torn = assembled(mask('break',polygon(jag),face+fracture)+inset+bladeGuard)
    const brokenGlow = assembled(mask('glow',polygon(jag),split('glint',panel(steel,5,glint))))+boss
    const layers = {
      main_generic_hc: complete, main_generic_lc: muted(complete),
      rod_generic_hc: rod, rod_generic_lc: muted(rod),
      binding_generic: binding, grip_wool: grip,
      tip_sharp: assembled(sharp), tip_smooth: assembled(smooth),
      _highlight: assembled(panel(steel,5,glint))+boss,
      'broken/main_generic_hc': torn, 'broken/main_generic_lc': muted(torn),
      'broken/_highlight': brokenGlow, 'broken/tip_sharp': assembled(fractureLine),
      'broken/tip_smooth': assembled(mask('edge',polygon(jag),smooth)+fractureLine)
    }
    if (name !== 'hoe') {
      layers['broken/main_splotches'] = assembled(mask('broken-dapple',polygon(jag),spots))
      if (name !== 'mace') layers.main_splotches = assembled(spots)
    }
    if (name === 'sword') {
      layers.guard_generic_hc = assembled(guard)
      layers.guard_generic_lc = muted(assembled(guard))
    }
    if (name === 'pickaxe') Object.assign(layers,{main:complete,rod})
    if (name === 'trident') layers.model = rod+complete+binding
    if (name === 'spear') layers.tip_iron = assembled(panel(steel,2,edge))
    if (['hammer','pickaxe','prospector_hammer'].includes(name)) {
      layers.spoon = assembled(group('translate(1 32)',paint(steel,[
        [3,'M-6 0 L-7 -6 -3 -11 4 -11 8 -6 6 1 2 4 2 15 -2 16 -2 4Z',2],
        [1,'M-4 -3 L-4 -7 1 -9 5 -7 1 -6 0 -1Z'],[5,'M2 -2 L6 -6 4 0Z']
      ])))
    }
    const plate = paint(steel,[
      [2,'M-22 -5 L-18 -13 18 -13 22 -5 19 9 -18 9Z',2.8],
      [4,'M-20 -5 L-17 -11 15 -11 7 -7 -16 -6 -16 4Z'],[1,'M-15 7 L16 3 20 -4 18 7Z']
    ])+pin(-13,0,.64)+pin(13,0,.64)
    if (['excavator','hammer'].includes(name)) layers.wide_plate = assembled(plate)
    if (name==='excavator') layers.road_maker=assembled(group('translate(0 -24) scale(.84)',plate))
    result[name] = {preview:rod+grip+complete+binding+boss,part:centered(outline,head),layers}
  }
  // Forged heads, poles and sockets.
  make('axe',78,
    '-48 -9 -43 -30 -20 -18 4 -14 20 -18 26 -3 21 9 0 8 -17 4 -26 22 -40 32 -49 14',
    '-41 -26 -18 -13 8 -9 19 -15 24 -4 20 7 -1 6 -19 1 -28 20 -39 28 -37 5 -29 -6',
    '-38 27 -32 2 -13 -3 -25 8 -29 20 M8 5 20 2 23 -2 20 7',
    '-46 -9 -42 -27 -35 -20 -39 -3 -37 10 -39 27 -47 13',
    '-46 -10 -42 -26 -40 -20 -44 -7 -44 10 -47 2 M-36 -24 -18 -17 2 -12 -22 -14',
    '-46 -10 -42 -27 -39 -21 -44 -3 -43 13 -39 28 -47 13','left')
  make('pickaxe',95,
    '-46 26 -37 -3 -16 -19 5 -21 24 -14 40 -2 49 27 31 8 11 0 -9 0 -27 8',
    '-41 19 -32 -4 -17 -9 1 -12 23 -6 36 2 45 20 30 6 10 -2 -12 -1 -28 6',
    '-37 13 -28 -2 -14 -4 -27 6 M11 -4 30 2 44 19 30 6',
    '-42 16 -36 -2 -16 -17 5 -19 22 -12 -10 -12 -27 -4',
    '-37 5 -35 -2 -15 -17 4 -19 -12 -14 -30 -3 M26 -10 38 -1 43 13 36 1',
    '-43 20 -35 -2 -25 -5 -26 4 M33 1 38 0 45 19','left')
  make('hammer',95,
    '-33 -12 -24 -21 -14 -20 -10 -14 13 -14 18 -18 30 -16 35 -11 35 11 27 18 14 16 10 11 -11 11 -17 19 -33 16',
    '-30 6 -17 8 -15 3 11 2 18 8 33 5 33 11 27 16 15 14 10 9 -12 9 -18 17 -31 14',
    '-21 -15 -14 -18 -10 -12 -12 9 -17 16 -21 12 M14 -12 19 -16 19 13 14 12',
    '-31 -11 -23 -19 -17 -18 -23 -11 -23 8 -30 12 M-12 -12 11 -12 5 -6 -12 -5 M21 -15 30 -14 33 -8 22 -10',
    '-31 -11 -24 -18 -20 -18 -28 -9 -30 8 M22 -14 29 -14 32 -10',
    '-30 -8 -24 -11 -24 13 -31 14 M28 -9 33 -8 33 10 27 14','left')
  make('prospector_hammer',97,
    '-39 17 -33 -4 -19 -14 3 -15 17 -11 22 -18 31 -16 35 8 22 11 17 4 -4 1 -24 3',
    '-35 10 -29 -2 -9 -8 19 -4 27 -10 33 6 23 9 18 2 1 -1 -25 1',
    '-32 9 -26 -2 -8 -4 -25 2 M17 -10 21 -13 25 7 21 6',
    '-35 6 -32 -3 -18 -12 2 -13 13 -10 -16 -8 M23 -16 29 -14 32 5 28 0',
    '-31 -3 -18 -12 -7 -12 -17 -10 M23 -16 30 -14 30 -11',
    '-35 10 -31 -3 -23 -4 -26 1 M29 -13 33 6 29 6','left')
  make('mattock',92,
    '-47 -12 -32 -21 -18 -10 4 -9 32 -17 40 -9 46 20 24 8 10 5 -15 5 -30 15 -44 14',
    '-43 -9 -33 -4 -23 -4 -16 0 9 -2 29 -7 42 15 24 6 10 3 -16 3 -31 13 -42 12',
    '-39 12 -30 6 -26 -4 -19 -1 -24 7 -31 13 M31 -4 41 13 26 7',
    '-45 -11 -33 -19 -28 -15 -37 -7 -38 9 -42 11 M-24 -12 -15 -8 2 -7 -14 -5 M14 -9 31 -15 38 -8 27 -10',
    '-44 -11 -33 -19 -38 -12 -42 -8 -42 2 M34 -11 39 -7 43 12',
    '-44 -10 -39 -9 -38 11 -42 11 M37 -6 43 15 35 7','left')
  make('paxel',88,
    '-51 19 -40 -4 -22 -12 -15 -26 2 -34 17 -23 19 -11 36 -18 47 -5 45 14 34 24 28 8 10 4 -20 2 -35 6',
    '-45 13 -32 -3 -17 -7 -2 -29 11 -15 17 -5 35 -12 41 -3 34 20 30 6 11 2 -20 0 -36 4',
    '-43 12 -34 -1 -17 -3 -35 5 M7 -25 16 -21 17 -10 11 -13 M31 4 39 -3 35 18',
    '-42 5 -39 -3 -20 -11 -16 -8 -34 -3 M-19 -13 -14 -25 2 -32 8 -26 -3 -25 M36 -15 45 -4 43 13 35 21 40 3',
    '-40 1 -38 -3 -22 -10 -26 -6 M-14 -24 1 -31 -3 -26 M41 -7 45 -4 43 11',
    '-46 12 -39 -3 -34 1 M-12 -24 1 -31 10 -24 0 -26 M43 -5 43 13 35 20','left')
  make('hoe',98,
    '-41 34 -42 -7 -30 -19 -6 -15 11 -12 18 -5 13 6 -20 -1 -24 16',
    '-38 28 -35 -4 -29 -10 -7 -9 15 0 12 4 -22 -3 -26 16',
    '-34 22 -31 1 -27 -4 -21 -4 -26 5 -27 16',
    '-40 28 -40 -6 -29 -17 -8 -13 -25 -12 -36 -3',
    '-40 9 -40 -6 -29 -17 -14 -14 -29 -14 -37 -5',
    '-39 29 -40 -4 -35 -3 -33 22','left')
  make('shovel',81,
    '-11 7 -23 -10 -24 -31 -15 -45 1 -53 18 -42 25 -19 20 -7 9 8',
    '1 -49 16 -41 23 -20 18 -8 8 6 0 4 6 -15 -1 -30',
    '2 -43 12 -36 18 -20 16 -9 9 -5 10 -22',
    '-21 -12 -22 -30 -14 -43 0 -51 16 -40 -2 -42 -14 -32',
    '-22 -24 -22 -31 -14 -43 0 -51 -6 -43 -16 -34 M-14 -12 -4 -32 -8 -14',
    '-21 -31 -14 -43 0 -51 16 -40 -1 -46 -13 -38','short')
  make('excavator',77,
    '-12 7 -29 5 -35 -10 -33 -38 -28 -44 -7 -44 -2 -39 1 -44 31 -44 35 -15 29 3 9 7',
    '-30 -35 -18 -30 -12 -6 15 -8 21 -36 30 -42 33 -15 27 1 8 5 -27 2',
    '-31 -31 -22 -23 -18 -5 -25 -8 M17 -6 24 -27 28 -32 26 -12',
    '-33 -9 -31 -38 -27 -42 -8 -42 -5 -37 3 -39 3 -42 29 -42 17 -35 -25 -35',
    '-31 -25 -31 -38 -27 -42 -9 -42 -26 -39 M3 -42 28 -42 21 -39 M-14 -29 -10 -21 -10 -13',
    '-31 -38 -27 -42 -8 -42 -5 -37 4 -39 4 -42 29 -42 30 -36 -29 -35','short')
  make('mace',88,
    '-11 8 -30 -6 -23 -15 -35 -24 -21 -32 -24 -39 -7 -39 0 -51 10 -38 27 -37 23 -29 34 -20 23 -14 28 -6 10 8',
    '0 -47 9 -36 24 -35 20 -28 31 -20 20 -15 25 -7 9 6 -9 6 0 -8 7 -20',
    '3 -43 13 -27 23 -27 16 -20 9 -6 1 -4 6 -21 M-19 -19 -14 -9 -25 -7 M22 -13 25 -7 15 -3',
    '-31 -24 -18 -31 -20 -37 -6 -37 0 -48 0 -29 -6 -12 -8 -31 -18 -25 -19 -15',
    '-31 -24 -17 -31 -20 -37 -8 -37 -16 -35 -13 -30 M0 -47 0 -36 -5 -34 M12 -35 23 -35 16 -31',
    '-30 -24 -17 -30 -20 -20 M-5 -39 0 -48 7 -39 M23 -27 31 -20 23 -19','short')
  make('sickle',65,
    '-6 7 -26 -3 -39 -24 -37 -47 -24 -62 -3 -68 16 -63 30 -44 33 -27 20 -43 4 -50 -11 -44 -18 -28 -13 -16 9 -9',
    '-33 -47 -30 -27 -20 -11 -4 -6 6 -8 0 2 -24 -4 -37 -25 M-19 -18 -23 -33 -15 -49 0 -57 17 -52 27 -39 '+
    '20 -45 4 -52 -12 -45 -20 -28',
    '-25 -11 -10 -8 6 -6 1 2 M-16 -48 -2 -57 13 -53 1 -54',
    '-36 -27 -35 -46 -23 -60 -3 -66 14 -62 26 -47 3 -61 -16 -55 -30 -39',
    '-35 -35 -35 -46 -23 -60 -3 -66 11 -62 -4 -63 -23 -56 M18 -58 29 -44 31 -35',
    '-36 -39 -35 -46 -23 -60 -3 -66 14 -62 27 -45 9 -60 -7 -60 -24 -52','long')
  // Single- and double-edged blades.
  make('knife',50,
    '-11 6 -15 -11 -12 -70 -18 -83 1 -74 14 -55 18 -31 11 -14 8 4',
    '-11 -67 4 -58 12 -48 16 -30 8 -13 6 1 -11 3 -3 -29',
    '-11 -18 -6 -57 1 -44 -3 -26 6 -15 -2 -5 -11 -5',
    '-14 -78 0 -72 12 -54 16 -30 8 -15 9 -38 5 -54',
    '-11 -66 -9 -63 -10 -22 M-13 -78 0 -72 11 -54 14 -39 6 -57',
    '-10 -74 0 -72 12 -54 16 -31 9 -16 12 -30 9 -49','long','plain')
  make('dagger',57,
    '-14 3 -22 -12 -14 -10 -15 -37 0 -83 15 -39 13 -10 23 -15 14 3',
    '0 -77 13 -38 11 -10 19 -12 13 1 -13 1 -18 -8 -3 -4 4 -25',
    '2 -61 9 -36 8 -10 1 -6 M-10 -11 -6 -36 -4 -6',
    '-13 -37 0 -77 -3 -37 -12 -15',
    '-13 -36 0 -77 -5 -50 -12 -29 M-18 -9 -9 -6 -13 -5',
    '-13 -37 0 -77 13 -38 10 -37 0 -66 -10 -36','long','plain')
  make('sword',53,
    '-12 5 -17 -19 -12 -17 -14 -65 0 -95 14 -65 12 -18 17 -22 12 6',
    '0 -90 12 -64 10 -15 14 -18 10 3 -7 2 1 -16',
    '1 -74 7 -61 6 -19 2 -12 M-10 -14 -2 -64 -3 -21',
    '-12 -64 0 -90 -3 -60 -10 -19',
    '-12 -64 0 -90 -9 -62 -11 -35 M-15 -16 -8 -13 -11 -9',
    '-12 -63 0 -90 12 -63 7 -64 0 -79 -8 -61','long','guard')
  make('katana',44,
    '-7 -1 -9 -40 -20 -88 -4 -77 6 -44 9 2 16 2 14 9 -14 9 -18 3',
    '-16 -82 -6 -76 4 -43 7 4 -4 4 0 -36',
    '-10 -75 0 -47 3 -6 1 -16 M-11 5 13 4 12 7 -12 7',
    '-18 -84 -7 -41 -5 -2 -4 -38 -11 -75',
    '-17 -83 -9 -60 -7 -44 M-6 -39 -3 -30 -5 -12',
    '-17 -83 -10 -72 -4 -42 -5 -12 -8 -42','long','plain')
  make('machete',50,
    '-11 4 -17 -19 -26 -73 9 -78 25 -57 22 -30 10 -7 8 6',
    '-9 -25 2 -58 8 -73 23 -56 20 -31 8 -8 6 4 -7 2',
    '-13 -16 -6 -32 7 -38 3 -17 8 -11 2 2 -8 1 M12 -65 18 -55 10 -47',
    '-24 -71 8 -76 13 -69 -15 -65 -15 -41 M22 -53 20 -32 9 -14 14 -45',
    '-23 -71 7 -76 9 -73 -16 -68 M22 -55 21 -38 17 -32',
    '8 -75 23 -56 20 -31 9 -12 17 -34 18 -56','long','plain')
  make('spear',85,
    '-9 9 -12 -14 -22 -9 -12 -38 0 -63 16 -36 21 -10 11 -16 9 8',
    '0 -58 14 -35 18 -14 9 -20 7 6 -1 6 4 -14',
    '1 -47 10 -32 12 -23 8 -28 3 -12',
    '-19 -14 -10 -38 0 -58 -4 -30',
    '-19 -14 -10 -38 -2 -53 -10 -31 M-8 -19 -5 -25 -6 -12',
    '-10 -38 0 -58 12 -37 4 -41 0 -51 -6 -36','long','socket')
  make('trident',71,
    '-11 4 -31 -10 -35 -46 -25 -35 -20 -17 -7 -12 -6 -43 -12 -40 0 -69 12 -40 6 -43 7 -12 '+
    '20 -17 25 -35 35 -46 31 -10 11 4',
    '-29 -12 -30 -28 -24 -13 0 -6 0 -64 9 -43 4 -46 4 -8 23 -15 32 -39 29 -11 10 2 -9 2',
    '-26 -11 -8 -5 9 -6 27 -13 21 -7 8 -1 -9 -1 M2 -54 4 -44 2 -24',
    '-33 -41 -27 -34 -26 -17 -30 -14 M-9 -44 0 -64 -4 -45 -4 -19 -6 -12 -5 -47 M23 -18 27 -34 32 -40',
    '-32 -40 -27 -34 -27 -26 M-9 -44 0 -64 -5 -45 M27 -34 32 -40 26 -26',
    '-9 -44 0 -64 8 -45 0 -52 M-33 -41 -27 -34 -28 -27 M26 -33 32 -40 29 -29','long')
  return result
}
