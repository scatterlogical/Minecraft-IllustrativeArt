// Weathered field plate with bright rivets. Each piece uses a 128-unit square.
module.exports = ({paint, group, steel, wood, brass, pin, place}) => {
  const out = {}
  const muted = '38333c 525866 727b88 9aabb0 b6c5c4 d3ded9'.split(' ')
  const jade = '132333 153e53 136775 14a693 62e1be dcfff2'.split(' ')
  const shell = '173439 254738 476836 759842 bad05c f1f59d'.split(' ')
  const mir = body => group('translate(128 0) scale(-1 1)', body)
  const pair = body => body + mir(body)
  const brasswork = paths => paint(brass, paths)
  const glow = path => paint(steel, [[5, path]])
  const shade = path => '<g opacity=".53">' + paint(steel, [[2, path]]) + '</g>'
  const fracture = (path, lip) => paint(steel, [[4, lip], [0, path]])
  const plate = (body, shine, patina, bindings, bevel, point, damage, brokenShine) => {
    const layers = {
      main_generic_hc: body(steel), main_generic_lc: body(muted),
      _highlight: glow(shine), binding_generic: bindings, main_splotches: shade(patina),
      'broken/main_generic_hc': body(steel) + damage,
      'broken/main_generic_lc': body(muted) + damage,
      'broken/_highlight': glow(brokenShine),
      'broken/main_splotches': shade(patina) + damage
    }
    if (bevel) {
      layers.tip_smooth = bevel
      layers.tip_sharp = point
    } else {
      layers['broken/binding_generic'] = bindings + damage
    }
    return {layers, preview: body(steel) + bindings + glow(shine), part: body(steel)}
  }

  // Three-quarter sallet with a sweeping back plate and narrow cheek guard.
  const visor = m => paint(m, [
    [1,'M13 53 L36 36 96 32 104 75 85 108 65 112 44 85 18 96Z',4],
    [0,'M18 53 L103 48 68 85 17 72Z'],
    [3,'M10 53 L17 28 41 10 74 8 101 21 112 44 112 69 120 84 96 99 65 118 53 110 58 76 '+
      '77 61 43 60 15 67Z',4],
    [2,'M69 11 L97 23 110 44 109 71 117 83 96 96 66 115 67 82 92 50 84 28Z'],
    [1,'M92 58 L102 51 99 73 108 83 115 82 96 96 68 112 88 89Z'],
    [4,'M14 49 L20 29 42 13 67 11 38 26 32 36 34 27 25 44Z'],
    [5,'M18 36 L20 29 42 13 57 12 35 20Z'],
    [4,'M58 108 L61 77 79 63 66 81Z'],
    [3,'M11 48 L44 40 92 44 87 56 70 64 43 60 12 68 7 60Z',3],
    [4,'M11 55 L13 49 44 42 84 46 46 49Z'],
    [2,'M44 49 L88 46 85 54 70 62 44 58 17 65Z'],
    [3,'M24 56 L36 54 32 78 23 90 19 75Z',3],
    [5,'M24 60 L30 57 22 75Z'],
    [1,'M71 88 L87 75 84 82 71 94Z M72 98 L83 90 81 95 71 103Z']
  ])
  const rim = brasswork([
    [3,'M44 42 L57 20 72 9 82 13 68 25 61 44Z',2.8],
    [5,'M48 40 L59 21 72 11 64 21 53 39Z'],
    [1,'M57 41 L67 23 79 14 67 26 60 43Z']
  ]) + pin(89,52,1.31) + pin(96,83,.72)
  const dent = fracture('M63 9 L59 25 66 24 53 44 58 30 51 33 53 10Z M66 118 L70 99 65 101 60 114Z',
    'M51 33 L48 39 59 33 53 44 65 29Z M65 101 L70 96 62 101 59 112Z')
  out.helmet = plate(visor,'M15 52 L44 43 61 44 37 47Z M60 92 L62 78 72 70Z',
    'M34 35 L45 23 57 20 50 33Z M78 14 L85 24 79 28 71 18Z',rim,
    brasswork([[3,'M14 62 L43 55 80 58 70 64 43 60 13 68Z',2]]),
    brasswork([[3,'M10 54 L42 47 63 55 44 55 23 64 5 76Z',2.5],[5,'M12 55 L42 49 18 57 9 68Z']]),
    dent,'M21 36 L36 22 43 19Z M60 92 L62 78 72 70Z')
  const scutes = visor(shell) + paint(shell,[
    [2,'M39 11 L49 22 46 39 40 24 25 27Z M49 22 L66 18 79 10 73 20 81 39 66 23Z'],
    [4,'M54 26 L66 23 57 31 51 38Z M76 21 L95 25 89 31Z']
  ])
  out.helmet.layers.turtle = scutes
  out.helmet.layers['broken/turtle'] = scutes + dent
  out.helmet.variants = {turtle:scutes+rim}

  const cuirass = m => paint(m,[
    [2,'M15 37 L32 15 46 11 51 24 64 30 77 24 82 11 98 16 113 39 98 67 104 105 70 118 '+
      '64 115 58 118 24 105 30 67Z',4],
    [1,'M31 63 L96 62 101 103 64 113 27 104Z'],
    [3,'M32 72 L64 78 95 71 99 84 64 99 29 85Z',3],
    [4,'M32 76 L55 82 61 93 31 84Z'],
    [2,'M66 82 L95 74 97 83 65 96Z'],
    [3,'M25 50 L32 20 42 15 49 28 64 35 79 28 85 15 99 25 103 52 93 72 64 87 35 72Z',3.4],
    [2,'M64 40 L79 31 85 20 100 35 96 63 65 84Z'],
    [1,'M64 84 L87 59 100 48 93 70Z M35 70 L28 52 49 71 64 84Z'],
    [4,'M33 39 L41 25 51 36 64 41 64 75 56 47 41 44Z'],
    [5,'M48 41 L59 42 62 59 58 47Z'],
    [3,'M5 43 L14 20 33 11 44 17 36 44 24 58 9 55Z M89 17 L99 12 117 24 123 47 118 57 100 59 91 43Z',3.6],
    [4,'M8 44 L16 22 35 14 25 25 22 23Z M91 20 L99 15 115 26 102 23 94 34Z'],
    [2,'M11 50 L28 40 41 20 34 43 23 56 11 53Z M106 35 L115 29 121 45 117 55 101 57Z']
  ])
  out.chestplate=plate(cuirass,'M13 31 L16 22 32 15Z M35 46 L43 40 53 43Z M93 21 L99 15 108 22 99 19Z',
    'M44 54 L54 52 60 67 53 64Z M74 51 L89 45 79 62Z M35 88 L46 95 33 96Z',
    pair(pin(23,37,.9))+brasswork([
      [3,'M38 23 L64 38 90 23 85 36 64 50 43 36Z',2.4],
      [5,'M42 28 L64 40 83 30 65 44Z'],
      [2,'M29 91 L64 101 99 91 99 99 64 111 29 100Z',2.4],
      [4,'M30 93 L64 103 96 93 64 106Z']
    ])+pin(64,44,1.2)+pin(64,105,1.25),
    pair(brasswork([[3,'M6 43 L25 47 36 38 24 55 10 53Z',2]])),
    pair(brasswork([[3,'M10 33 L8 10 22 23 32 18 26 31Z',2.5],[5,'M11 16 L18 24 12 28Z']])),
    fracture('M97 59 L78 62 83 53 58 64 89 41 86 54 103 52Z M31 107 L40 92 39 101 53 108 40 105 41 112Z',
      'M78 62 L94 60 84 67Z M64 62 L75 58 82 54Z M37 100 L34 95 43 89Z'),
    'M13 31 L16 22 32 15Z M35 46 L43 40 53 43Z')

  const legs = m => pair(paint(m,[
    [2,'M21 12 L64 16 65 54 56 72 51 115 20 118 12 104 17 65Z',3.6],
    [1,'M52 48 L64 50 54 72 50 113 43 112 45 81 28 65Z'],
    [3,'M20 29 L60 34 55 55 45 70 15 58Z',3],
    [4,'M22 35 L39 35 26 43 19 55Z M17 89 L26 98 22 113 15 103Z'],
    [2,'M40 53 L56 40 53 55 44 67 23 59Z'],
    [3,'M16 66 L32 60 52 72 48 89 29 97 12 84Z',3],
    [1,'M32 87 L50 72 46 88 29 95 14 84Z'],
    [4,'M15 79 L18 68 31 63 41 69 29 70Z']
  ])) + paint(m,[
    [3,'M21 11 L100 11 107 30 64 48 20 32Z',3.5],
    [1,'M22 29 L67 31 104 23 105 29 64 46Z']
  ])
  out.leggings=plate(legs,'M24 14 L66 14 29 19Z M18 75 L19 68 31 63 35 66Z M82 73 L96 64 106 67 94 68Z',
    'M29 42 L48 45 37 54 26 50Z M85 44 L96 42 104 56 88 50Z',
    paint(wood,[[3,'M21 16 L64 21 103 15 105 28 64 36 20 28Z',2.6],[5,'M24 18 L58 22 44 25Z']])+
    brasswork([[3,'M49 16 L79 16 82 30 64 41 47 30Z',3],[1,'M54 22 L74 21 75 28 64 34 53 28Z']])+pin(64,26,.85),
    pair(brasswork([[3,'M15 81 L30 86 50 78 47 87 29 94 14 84Z',2]])),
    pair(brasswork([[3,'M13 83 L31 69 43 75 30 86 8 92Z',2],[5,'M13 86 L30 71 34 74Z']])),
    fracture('M13 76 L33 73 25 81 43 82 16 90 23 82 13 85Z M92 118 L79 94 91 103 91 93 101 117Z',
      'M23 82 L38 83 27 87Z M80 98 L87 106 85 112Z'),
    'M24 14 L66 14 29 19Z M82 73 L96 64 106 67 94 68Z')

  const shoe = m => paint(m,[
    [1,'M34 14 L71 12 76 25 69 88 58 96 15 99 5 92 7 75 31 61Z',4],
    [3,'M34 26 L71 22 67 65 52 78 30 65Z',3],
    [2,'M57 32 L70 27 66 64 53 76 38 66 56 57Z'],
    [3,'M29 59 L49 63 58 76 49 88 14 90 7 83 10 73Z',3],
    [4,'M10 79 L13 74 30 62 38 64 23 70Z M37 31 L50 31 36 58Z'],
    [2,'M25 87 L44 73 44 67 55 76 48 86Z'],
    [3,'M29 15 L39 9 72 9 78 17 73 33 33 36Z',3.5],
    [1,'M34 17 L42 12 71 12 74 18 46 22Z'],
    [5,'M34 22 L47 25 36 31Z'],
    [2,'M51 25 L74 20 71 31 43 33Z']
  ])
  const front = art => group('translate(44 18)',art)
  const buckles = paint(wood,[[3,'M32 42 L69 37 69 48 31 53Z',2.5],[5,'M34 44 L56 41 37 47Z']])+pin(50,45,1.22)
  const toe = shape => shape+front(shape)
  out.boots=plate(m=>shoe(m)+front(shoe(m)),'M11 77 L30 62 35 64 23 69Z M56 94 L74 80 79 82 67 87Z',
    'M38 36 L46 39 42 56 36 51Z M82 54 L90 57 86 74 80 69Z',toe(buckles),
    toe(brasswork([[3,'M8 79 L17 84 40 81 33 88 14 90 7 84Z',2]])),
    toe(brasswork([[3,'M5 73 L25 72 29 82 8 84Z',2.5],[5,'M6 75 L22 74 12 78Z']])),
    fracture('M51 105 L72 91 68 99 84 97 68 106 70 115 62 115 61 104Z M31 54 L48 49 41 55 50 64 31 60Z',
      'M68 99 L75 103 68 107 80 102Z M39 56 L49 62 43 60Z'),
    'M11 77 L30 62 35 64 23 69Z M78 41 L90 44 81 48Z')

  const wing = m => pair(paint(m,[
    [2,'M63 33 L38 20 5 8 10 57 21 94 39 120 50 110 60 65Z',4],
    [3,'M61 36 L37 34 9 15 25 67 39 112 51 77Z'],
    [1,'M12 48 L31 78 16 33 40 68 38 48 55 44 43 80 39 116 23 92Z'],
    [4,'M9 13 L38 23 60 34 42 33 22 24 26 39Z'],
    [2,'M31 44 L51 46 41 60Z M29 83 L39 85 41 99Z M17 49 L27 67 21 64Z'],
    [3,'M39 112 L50 80 59 51 48 107Z'],
    [5,'M10 17 L13 53 17 61 14 27Z']
  ]))
  const harness=brasswork([[2,'M46 30 L64 36 82 30 75 61 64 73 53 61Z',3],
    [4,'M49 33 L64 38 79 33 65 47Z'],[1,'M56 50 L64 57 72 50 64 68Z']])+pin(64,45,1.5)
  out.elytra=plate(wing,'M13 15 L39 24 50 30 32 24Z M80 28 L116 14 103 22Z',
    'M30 38 L46 43 37 51Z M91 72 L104 65 95 84Z',harness,null,null,
    fracture('M19 91 L34 87 30 71 42 92 37 89 33 109Z M105 93 L101 67 97 77 91 52 92 85 98 80 94 114Z',
      'M37 90 L41 93 39 101Z M92 86 L87 71 92 81Z'),'M13 15 L39 24 50 30 32 24Z')

  const gem = paint(jade,[
    [2,'M0 -25 L20 -13 22 8 0 28 -22 8 -20 -13Z',3.6],
    [3,'M-17 -12 L0 -22 18 -12 9 5 -9 5Z'],
    [4,'M-17 -12 L0 -22 -6 -8 -9 5 -19 7Z'],
    [1,'M19 -10 L20 7 0 25 8 5Z'],
    [4,'M-8 6 L8 6 0 23Z']
  ])
  const jewel = (form, shine, patina, x,y,s) => {
    const mount = art => group('translate('+x+' '+y+') scale('+s+')',art)
    const frame = mount(brasswork([
      [3,'M-27 -16 L0 -32 27 -16 29 10 0 35 -29 10Z',3],
      [5,'M-26 0 L-25 -15 0 -30 15 -20 0 -25 -20 -13Z'],
      [1,'M-27 8 L0 23 26 5 26 9 0 32Z']
    ]))
    const adornment = mount(gem)
    const glint = mount(glow('M-16 -12 L-2 -19 -8 -10 -16 -4Z M3 -12 L9 -10 5 -8Z'))
    out[form.name] = {
      preview: form(brass)+frame+glow(shine)+adornment+glint,
      part: form(steel),
      layers: {
        main_generic_hc: form(steel)+frame, main_generic_lc: form(muted)+frame,
        _highlight: glow(shine), main_splotches: shade(patina),
        adornment_generic: adornment, adornment_highlight: glint
      }
    }
  }
  function ring(m) {
    return paint(m,[
      [3,'M9 66 L30 36 58 25 96 30 109 59 98 91 68 114 37 119 12 100Z '+
        'M30 75 L49 51 72 47 87 60 77 80 58 96 39 96 29 88Z',4.5],
      [2,'M31 73 L45 47 70 41 74 48 48 53Z'],
      [1,'M13 84 L22 101 40 110 66 104 96 79 106 57 96 90 66 112 37 117 14 99Z'],
      [4,'M12 67 L31 38 56 29 51 39 32 48 14 83Z'],
      [5,'M35 100 L56 99 75 88 64 100 42 105Z']
    ])
  }
  jewel(ring,'M14 67 L31 39 44 35 29 47Z','M19 73 L26 68 21 88 17 84Z',85,37,1)
  function bracelet(m) {
    return paint(m,[
      [3,'M7 50 L26 22 85 12 111 25 121 57 103 99 47 115 18 100Z '+
        'M27 47 L37 36 83 27 103 35 96 52 54 66Z',4],
      [1,'M16 80 L46 99 103 83 117 50 119 58 102 97 48 113 20 99Z'],
      [4,'M10 51 L28 24 84 14 64 23 33 29 22 48 46 65Z'],
      [2,'M13 58 L31 71 38 93 21 83Z M48 71 L94 56 68 75 53 96Z'],
      [5,'M89 59 L100 52 108 34 104 54Z']
    ]) + pin(28,79,.89) + pin(102,67,.79)
  }
  jewel(bracelet,'M13 46 L29 24 61 19 32 28Z','M33 71 L44 76 44 93Z',68,82,.98)
  function necklace(m) {
    const link = paint(m,[
      [3,'M-8 -8 L0 -13 8 -7 7 9 0 13 -7 9Z M-3 -5 L2 -6 3 5 -2 6Z',2.5],
      [5,'M-6 -6 L0 -11 5 -6 0 -8Z'],[1,'M-6 7 L6 4 5 9 0 11Z']
    ])
    return pair([[54,16,83],[36,20,69],[21,31,33],[17,49,-9],[26,65,-38],[41,76,-63],[57,81,-73]]
      .map(([x,y,r])=>group('translate('+x+' '+y+') rotate('+r+')',link)).join(''))+
      group('translate(64 17) rotate(90)',link)
  }
  jewel(necklace,'M10 46 L16 39 14 49Z M29 16 L42 14 35 18Z','M20 66 L29 73 25 61Z M44 82 L54 80 49 85Z',64,82,1.15)

  const face = m => paint(m,[
    [3,'M64 6 L100 19 116 20 109 73 95 98 64 121 33 98 19 73 12 20 28 19Z',4.4],
    [4,'M15 23 L29 21 64 9 94 20 64 15 24 31 20 63Z'],
    [1,'M20 65 L42 91 64 108 90 87 112 33 107 73 93 97 64 118 35 96Z'],
    [2,'M65 20 L102 32 95 70 82 89 64 103 39 82 29 63 26 31Z',3],
    [3,'M64 23 L64 99 41 81 31 62 28 33Z'],
    [1,'M38 62 L64 88 94 60 81 86 64 100 41 80Z']
  ])
  const boss = brasswork([
    [3,'M64 20 L73 46 102 48 75 65 64 99 53 65 26 48 55 46Z',3.2],
    [4,'M64 25 L64 57 34 50 57 49Z'],[1,'M64 57 L94 50 73 63 64 92Z']
  ]) + pin(64,56,2.34)+pair(pin(22,30,.68)+pin(37,90,.6))
  const edge = glow('M17 25 L30 22 52 15 24 29 20 43Z M44 77 L59 92 53 90Z')
  out.shield = {
    part:face(steel),preview:face(steel)+boss+edge,
    layers:{main_generic_hc:face(steel),main_generic_lc:face(muted),rod_generic_lc:boss,_highlight:edge}
  }
  return out
}
