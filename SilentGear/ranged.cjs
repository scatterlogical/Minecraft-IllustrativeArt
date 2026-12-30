// Angular, hand-cut shapes, in a local frame with the firing direction at twelve o'clock.
module.exports = ({paint, group, steel, wood, brass, pin, place}) => {
  const tilt = s => place(5,5,118,group('rotate(45 64 64)', s))
  const shift = (x, y, s) => group('translate(' + x + ' ' + y + ')', s)
  const mirror = s => group('translate(128 0) scale(-1 1)', s)
  const pair = s => s + mirror(s)
  const low = s => s.replace(/#([0-9a-f]{6})/gi, (_, hex) => '#' +
    hex.match(/../g).map(v => Math.round(parseInt(v, 16) * .61 + 65).toString(16)).join(''))
  const dark = '211d2a 31374a 425367 638898 9bc5c0 d8f6df'.split(' ')
  function string(points, width = 4) {
    return [[width+2.2,'29212a'],[width,'fcdea3']].map(([w, c]) =>
      '<path d="'+ points +'" stroke="#'+ c +'" stroke-width="'+ w +'" '+
      'fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join('')
  }
  const arrowHead = paint(steel,[
    [3,'M64 -8 L83 35 69 31 69 40 59 40 59 31 45 35Z',3.8],
    [5,'M64 -4 L60 22 49 31Z'],
    [2,'M65 -1 L80 32 67 27 64 31Z'],
    [1,'M64 23 L67 28 78 31 68 29 68 37 60 38 60 28Z'],
    [4,'M65 4 L76 25 68 20Z']
  ])
  const arrowBind = paint(brass,[
    [3,'M57 32 L71 29 72 45 56 48Z',2.8],
    [5,'M58 33 L69 31 58 36Z M58 39 L70 36 58 42Z'],[1,'M66 43 L71 40 70 44 58 46Z']
  ])
  const feathers = paint(wood,[
    [3,'M63 85 L78 101 78 114 73 111 78 119 78 133 64 121 49 133 49 111 53 108 49 108 49 100Z',3.4],
    [1,'M64 95 L64 120 76 129 74 121Z M50 117 L62 100 60 116 51 126Z'],
    [5,'M51 101 L62 90 61 97 51 106Z M72 98 L77 103 76 109Z'],
    [4,'M51 113 L59 106 52 116Z M68 100 L74 109 68 106Z']
  ])
  const arrowRod = paint(wood,[
    [3,'M60 27 L68 25 68 133 64 137 60 136Z',3],
    [5,'M61 33 L64 34 62 121Z'],[1,'M67 52 L67 132 63 135Z']
  ])
  const dart = arrowRod+feathers+arrowHead+arrowBind
  const arrow = {
    preview:tilt(dart),
    part:place(-58,26,244,arrowHead+arrowBind),
    layers:{
      rod_generic_hc:tilt(arrowRod),rod_generic_lc:tilt(low(arrowRod)),
      main_generic_hc:tilt(arrowHead),main_generic_lc:tilt(low(arrowHead)),
      _highlight:tilt(paint(steel,[[5,'M64 1 L60 20 54 23Z']])),
      main_splotches:tilt(paint(steel,[[2,'M59 13 L60 19 56 22Z M72 22 L70 16 76 26 71 25Z']])),
      tip_sharp:tilt(paint(brass,[[3,'M64 -10 L74 12 64 7 54 12Z',2],[5,'M64 -5 L63 5 57 9Z']])),
      binding_generic:tilt(arrowBind),fletching_generic:tilt(feathers)
    }
  }
  function shaft(top, end, broken = false) {
    return group('translate(64 '+top+') scale(.56 '+((end-top)/145)+') translate(-64 8)',
      broken ? arrowRod+feathers+paint(wood,[[2,'M59 31 L60 19 63 27 68 22 69 33Z',2]]) : dart)
  }
  const wrap = paint(wood,[
    [2,'M54 0 L73 -2 74 27 55 29Z',3],
    [4,'M56 2 L71 0 56 7Z M56 10 L72 5 57 15Z M57 18 L72 13 57 23Z'],
    [1,'M56 8 L72 3 72 6Z M57 16 L72 10 72 14Z M57 26 L72 17 72 25Z']
  ])
  const bowHand = paint(wood,[
    [3,'M36 35 L52 29 76 29 92 35 87 50 72 45 56 45 41 50Z',3.6],
    [4,'M41 37 L53 31 76 31 84 36 55 34Z'],[1,'M47 39 L80 39 87 48 73 43 55 44 42 47Z']
  ])
  const bowGrip = group('rotate(90 64 37) translate(0 23) scale(1 1.04)',wrap)
  const bowBinding = pair(paint(brass,[
    [3,'M44 31 L51 29 56 45 47 48Z',2.6],[5,'M46 32 L49 31 49 43Z'],[1,'M49 46 L53 41 55 44Z']
  ]))
  const limb = paint(wood,[
    [3,'M49 30 L34 28 13 38 10 44 8 42 -4 56 -11 56 -5 66 3 66 21 51 38 45 48 45Z',3.5],
    [1,'M-4 61 L20 45 37 39 44 42 23 48 2 64 -4 64Z'],
    [4,'M-4 58 L11 46 15 39 34 30 42 32 26 35Z'],
    [5,'M16 39 L34 30 38 31 22 39Z']
  ])+paint(steel,[
    [3,'M19 38 L31 26 43 23 36 31 45 35 32 41 25 42 16 48Z',2.4],
    [5,'M21 37 L32 27 40 25 32 32Z'],[1,'M20 44 L34 34 42 35 30 40Z']
  ])
  const bowEnd = paint(brass,[
    [3,'M-8 58 L2 55 7 62 4 70 -2 69Z',2.6],[5,'M-5 59 L1 56 4 59 0 58Z'],
    [1,'M0 65 L6 62 3 68 0 68Z']
  ])
  const stock = paint(wood,[
    [3,'M54 23 L64 18 74 23 74 65 79 71 72 101 83 130 77 139 48 139 44 131 54 104 51 81 55 70Z',4],
    [1,'M69 24 L72 24 71 67 77 72 69 101 81 130 76 137 63 136 68 125 61 103Z'],
    [4,'M57 24 L63 21 56 79 53 82Z M56 104 L60 118 47 132Z'],
    [5,'M56 105 L56 119 48 129Z']
  ])+paint(steel,[
    [2,'M59 23 L69 23 69 78 64 84 59 78Z',2.1],[5,'M60 25 L63 24 61 69Z'],
    [3,'M46 127 L78 127 83 132 78 139 47 139 44 133Z',3],
    [5,'M46 133 L49 129 69 129Z'],[1,'M49 136 L79 131 77 137Z']
  ])
  const crank = paint(brass,[
    [3,'M54 73 L44 75 37 88 43 95 51 91 51 84 60 81Z',3],
    [5,'M40 87 L46 76 53 75Z']
  ])+pin(42,91,1.02)+pin(55,78,1.24)
  const crossLimb = paint(steel,[
    [3,'M61 29 L40 26 27 30 8 43 7 49 2 52 8 61 32 47 52 47 58 53Z',3.6],
    [2,'M8 58 L30 40 53 39 57 46 35 44Z'],
    [1,'M30 41 L57 34 57 48 53 44 36 44Z'],
    [5,'M10 45 L28 32 41 28 53 31 32 34Z'],
    [4,'M19 43 L36 35 29 39Z']
  ])
  const pulley = paint(brass,[
    [3,'M2 49 L13 47 17 55 11 64 2 60Z',2.8],
    [5,'M4 50 L12 49 4 54Z'],[1,'M4 58 L15 54 11 62Z']
  ])+pin(9,55,.65)
  const boltHead = pair(paint(brass,[
    [3,'M50 27 L57 26 57 49 48 45Z',3],[5,'M51 29 L55 28 51 42Z']
  ]))
  const sight = paint(dark,[
    [3,'M51 70 L51 58 57 53 71 53 77 58 77 70 71 70 71 61 57 61 57 70Z',2.5],
    [5,'M53 59 L58 54 68 54 57 57Z']
  ])
  const firework = paint(wood,[
    [3,'M64 -14 L81 12 74 12 74 48 67 55 67 82 61 82 61 55 54 48 54 12 47 12Z',3.4],
    [1,'M64 -10 L78 11 69 10 73 47 65 53Z'],
    [5,'M64 -10 L61 4 52 10Z M56 23 L72 13 72 24 56 34Z M56 42 L72 32 72 41 61 49Z']
  ])
  const slingHandle = paint(wood,[
    [3,'M48 78 L75 73 70 105 76 127 70 138 54 138 50 132 55 100Z',3.7],
    [4,'M51 79 L60 84 58 119 53 129 57 101Z'],[1,'M61 132 L68 90 68 106 74 127 68 136 57 136Z']
  ])+pin(62,128,.89)
  const slingFork = paint(wood,[
    [3,'M-3 1 L13 0 21 10 20 33 31 48 47 57 44 76 31 72 12 52 4 38 5 21 -4 10Z',4],
    [1,'M13 4 L19 11 18 34 28 48 38 54 34 63 16 43 13 21Z'],
    [5,'M-1 3 L11 2 4 6 10 33 6 38 7 19Z'],[4,'M9 41 L28 62 20 60Z']
  ])
  const forkLeft = shift(21,26,slingFork)
  const forkBand = paint(brass,[
    [3,'M17 36 L37 29 42 46 23 51Z',3],
    [1,'M24 48 L40 40 40 44Z'],[5,'M19 37 L34 32 23 40 24 46Z']
  ])
  const slingJoint = paint(steel,[
    [3,'M47 78 L64 84 81 78 74 98 54 98Z',3.4],
    [5,'M50 81 L63 86 53 88Z'],[1,'M60 96 L78 82 72 96Z']
  ])+pin(64,90,1.04)
  const marble = paint(dark,[
    [3,'M54 -2 L59 -10 69 -10 75 -2 72 7 63 10 55 6Z',3],
    [5,'M56 -2 L60 -8 67 -8 62 -3Z'],[1,'M57 4 L68 2 73 -2 71 6 64 8Z']
  ])
  const snapped = paint(wood,[
    [2,'M32 36 L46 29 49 45 29 51 33 45 17 46 30 37 22 34 37 32Z',3.1],
    [5,'M22 44 L33 37 46 33 33 40Z']
  ])
  const brokenFork = paint(wood,[
    [3,'M64 82 L47 66 43 70 31 52 32 67 23 58 31 77 52 96 64 98Z',3.3],
    [4,'M31 73 L38 69 46 80Z']
  ])
  const fracture = paint(steel,[
    [3,'M55 32 L42 29 22 32 34 36 17 47 35 42 32 47 52 46Z',3.4],
    [5,'M30 32 L43 30 49 32Z']
  ])
  const ranged = (kind) => {
    const cross = kind === 'crossbow'
    const sling = kind === 'slingshot'
    const rod = sling ? slingHandle : cross ? stock+crank : bowHand
    const binding = sling ? slingJoint : cross ? boltHead : bowBinding
    const grip = sling ? shift(-1,98,wrap) : cross ? shift(0,83,wrap) : bowGrip
    const layers = {}
    const variants = {}
    let preview, part
    for (const n of [0,1,2,3,4]) {
      const broken = n===4
      const angle = broken ? 0 : -n * (cross ? 4 : 3)
      const mount = art => group('rotate('+angle+(cross ? ' 58 36)' : ' 47 36)'),art)
      const arm = sling ? forkLeft : mount(cross ? crossLimb : limb)
      const cap = sling ? forkBand : mount(cross ? pulley : bowEnd)
      const end = sling ? [28,38] : cross ? [9,55] : [0,63]
      const joint = cross ? 58 : 47
      const t = angle*Math.PI/180
      const dx = end[0]-joint, dy = end[1]-36
      const x = sling ? 28 : Math.round(joint+dx*Math.cos(t)-dy*Math.sin(t))
      const y = sling ? 38 : Math.round(36+dy*Math.cos(t)+dx*Math.sin(t))
      const pull = y+(broken ? 0 : n*(sling ? 18 : cross ? 7 : 13))
      const half = s => broken ? mirror(s) : pair(s)
      const main = half(arm+cap)+(broken ? (sling ? brokenFork : cross ? fracture : snapped) : '')
      const glint = sling ? 'M29 49 L33 65 28 59 26 50Z' : cross ? 'M22 41 L34 32 44 31Z' : 'M17 42 L34 28 39 29 30 36Z'
      const fleck = sling ? 'M29 58 L40 70 34 69Z' : cross ? 'M32 38 L46 31 44 37 39 36Z' : 'M10 51 L23 42 19 49Z'
      const points = broken ? 'M'+(128-x)+' '+y+' l-9 24 -8 7' : 'M'+x+' '+y+' L64 '+pull+' '+(128-x)+' '+y
      const cord = string(points,sling ? 6 : 3)
      const ammo = sling ? shift(0,pull,marble) : shaft(-10+(broken ? 0 : n*6),pull,broken)
      const overlay = s => half(sling ? s : mount(s))
      const capMark = form => overlay(shift(end[0],end[1],paint(brass,[[4,form,2.4]])))
      const stage = {
        main_generic_hc:main,main_generic_lc:low(main),
        _highlight:overlay(paint(steel,[[5,glint]])),main_splotches:overlay(paint(steel,[[1,fleck]])),
        tip_sharp:capMark('M-4 3 L-4 -4 1 -10 5 3Z'),
        tip_smooth:capMark('M-4 2 L-5 -3 -1 -5 4 -4 5 2Z'),
        bowstring_string:cord,arrow:ammo
      }
      if (!broken) Object.assign(stage,{
        rod_generic_hc:rod,rod_generic_lc:low(rod),binding_generic:binding,grip_wool:grip
      })
      for (const [name, image] of Object.entries(stage)) {
        layers[broken ? 'broken/'+name : n ? name+'_'+n : name] = tilt(image)
      }
      const show = tail => tilt(rod+main+grip+binding+cord+tail)
      if (!n) {
        preview=show('')
        part=sling ? place(-6,-5,140,main+slingJoint) : place(5,5,118,tilt(shift(0,18,(cross?
          paint(steel,[[2,'M54 31L74 31 74 48 54 48Z',3]]) : bowHand)+main+(cross?boltHead:bowBinding))))
      } else if (broken) variants.broken=show('')
      else variants['draw'+n]=show(ammo)
      if (cross && n===3) {
        layers.sight=tilt(sight)
        layers.rod_iron=tilt(stock.replaceAll('#'+wood[3],'#'+steel[3])+crank)
        layers.charged_arrow=tilt(ammo)
        layers.charged_firework=tilt(firework)
        variants.rocket=show(firework)
      }
    }
    return {preview,part,layers,variants}
  }
  const fishingRod = () => {
    const grip = group('rotate(37 26 97) translate(26 81) scale(1.08 1.2) translate(-64 0)',wrap)
    const handle = paint(wood,[
      [3,'M6 115 L46 63 57 71 19 123 9 123Z',3.6],[1,'M12 120 L48 76 53 74 18 121Z'],
      [5,'M10 114 L46 66 47 69Z']
    ])
    const reel = paint(steel,[
      [3,'M33 81 L43 70 57 72 66 83 61 101 44 104 33 95Z',3.5],
      [1,'M36 89 L52 97 64 84 60 99 45 102 36 94Z'],[5,'M35 82 L44 72 55 73 43 77Z']
    ])+paint(brass,[
      [2,'M39 83 L46 76 56 80 59 88 52 96 42 93Z',2.2],
      [4,'M41 83 L46 78 55 81 57 86 45 90Z'],
      [3,'M46 88 L50 82 72 95 69 102Z',2.1]
    ])+pin(69,99,1.06)+pin(48,85,.81)
    const binding = paint(brass,[
      [3,'M38 67 L45 57 58 67 52 75Z',2.6],[5,'M40 67 L45 59 49 63Z'],[1,'M47 69 L55 66 51 73Z']
    ])
    const hook = paint(steel,[
      [3,'M102 42 L109 42 109 67 103 77 92 78 84 69 87 55 96 65 90 64 94 71 100 69 102 65Z',2.6],
      [5,'M104 46 L106 46 103 67 99 73Z M86 68 L89 66 94 75Z']
    ])
    const bobber = paint(wood,[
      [3,'M98 39 L99 31 106 27 114 31 116 42 110 50 102 49Z',2.7],
      [1,'M101 44 L114 37 114 42 110 48 103 48Z'],[5,'M100 40 L113 36 114 41 102 45Z'],
      [4,'M101 32 L106 29 104 35 100 36Z']
    ])
    const pole = paint(wood,[
      [3,'M41 63 L69 25 91 9 108 6 107 12 92 17 76 33 53 71Z',3],
      [5,'M44 63 L70 26 92 10 99 10 72 29Z'],[1,'M51 67 L74 30 88 20 74 35Z']
    ])+reel
    const cast = paint(wood,[
      [3,'M41 63 L73 26 96 18 117 25 114 30 96 26 80 33 53 71Z',3],
      [5,'M44 63 L74 27 91 21 78 29Z'],[1,'M51 67 L77 30 88 26 80 34Z']
    ])+reel
    const broken = paint(wood,[
      [3,'M41 63 L62 36 60 46 72 34 53 71Z',3],[5,'M45 62 L58 44 56 51Z']
    ])+reel
    const layers = {
      rod_generic_hc:handle,rod_generic_lc:low(handle),binding_generic:binding,grip_wool:grip,
      bobber_hc:bobber,bobber_lc:low(bobber),arrow:hook,line:string('M13 65 L115 65',2),
      _highlight:paint(steel,[[5,'M35 82 L43 70 50 71 43 75Z']]),
      'broken/arrow':shift(-17,26,hook),'broken/_highlight':paint(steel,[[5,'M44 61 L58 45 56 52Z']])
    }
    for (const [prefix, main, line, x, y] of [
      ['',pole,'M106 11 L106 30',105,10],
      ['cast/',cast,'M115 28 L122 60',114,27],
      ['broken/',broken,'M64 46 L77 59 88 70',63,45]
    ]) {
      const set = {
        main_generic_hc:main,main_generic_lc:low(main),bowstring_string:string(line,2.5),
        main_splotches:paint(steel,[[2,'M53 57 L55 49 57 51Z M41 95 L48 98 45 100Z']]),
        tip_sharp:shift(x,y,paint(brass,[[4,'M-7 2 L4 -5 2 5Z',2.6]])),
        tip_smooth:shift(x,y,paint(brass,[[4,'M-5 3 L-5 -2 1 -4 4 -1 2 4Z',2.6]]))
      }
      for (const [key, texture] of Object.entries(set)) layers[prefix+key]=texture
    }
    return {
      layers,preview:handle+pole+binding+grip+layers.bowstring_string+hook+bobber,
      part:group('translate(-32 -4) scale(1.29)',string('M47 74 L51 42 63 24 89 18 105 28 105 42',3)+
        group('translate(-1 -2) scale(1)',hook)+shift(-1,-27,reel)),
      variants:{cast:handle+cast+binding+grip+layers['cast/bowstring_string'],
        broken:handle+broken+binding+grip+layers['broken/bowstring_string']+layers['broken/arrow']}
    }
  }
  return {arrow,bow:ranged('bow'),crossbow:ranged('crossbow'),slingshot:ranged('slingshot'),fishing_rod:fishingRod()}
}
