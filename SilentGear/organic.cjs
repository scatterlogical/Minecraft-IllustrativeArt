// Dried fibres, harvest materials and netherwood.
module.exports = (kit, parts) => {
  const {paint:p,group:g,wood,leather,brass,amber,teal,cloth,linen,violet,leaf,stroke,pin,place}=kit
  const {clothFold,rod,rope}=parts
  const flax='3e2c29 835337 b78345 d8b860 f7e8a8 fff5dc'.split(' ')
  const silk='372944 835d78 b897a2 e9cdcd f9eddf fffef5'.split(' ')
  const red='351634 5b203e 912744 c63e48 f58b66 ffc893'.split(' ')
  const purple='261532 451d3a 722549 b13d59 e95568 fca274'.split(' ')
  const char='140f26 292036 443046 553850 985170 f6977a'.split(' ')
  const sky='22163e 35307a 5155b5 757aeb 96cfff eaeeff'.split(' ')
  const strand=(m,d,w)=>stroke(d,m[0],w+4)+stroke(d,m[3],w)
  const bundle=m=>p(m,[
    [3,'M8 94 L25 72 56 52 82 15 89 32 106 6 102 33 122 25 84 64 61 78 33 119 34 95 12 116 23 90Z',3.5],
    [1,'M20 105 L55 66 86 44 108 34 76 68 60 76 37 109 45 82Z'],
    [4,'M15 88 L53 56 73 41 58 62 35 76Z M68 58 L99 19 85 43Z M41 96 L91 45 58 74Z'],
    [5,'M24 78 L58 54 43 70Z M63 50 L82 19 78 36Z']
  ]) + p(leather,[
    [3,'M40 60 L58 45 82 67 65 83 54 80Z',3],
    [1,'M55 60 L72 60 80 67 66 81 63 72 50 57Z'],
    [4,'M43 59 L58 47 68 57 57 53 46 65Z']
  ])+pin(63,63,.8)
  const cord=m=>g('rotate(41 64 64)',p(m,[
    [3,'M43 10 L76 9 84 22 82 40 75 46 78 86 89 103 84 116 60 120 48 107 53 86 51 44 40 29Z '+
      'M53 21 L69 20 74 29 67 37 58 36Z M63 96 L71 94 78 105 73 110 62 109Z',3.9],
    [1,'M70 10 L81 22 80 38 72 43 76 86 87 103 82 114 72 116 82 103 64 86 61 44 77 31Z'],
    [4,'M45 12 L65 11 51 16 47 29 42 28Z M56 48 L61 58 59 83 54 94Z M53 104 L63 114 76 114 61 118Z']
  ])+p(wood,[
    [3,'M46 41 L79 37 79 49 50 53Z M49 83 L79 75 81 88 52 95Z',3],
    [4,'M48 43 L67 40 54 47Z M52 84 L73 78 55 90Z']
  ]))
  const seeds=m=>[[24,85,-30],[43,49,-9],[71,91,21],[89,31,26],[105,71,32]].map(([x,y,a])=>
    g('translate('+x+' '+y+') rotate('+a+')',p(m,[
      [3,'M-14 4 L-9 -12 1 -24 14 -1 12 12 4 19 -9 15Z',3.6],
      [1,'M-10 10 L1 11 11 -2 11 11 3 17Z'],[5,'M-11 5 L-8 -11 1 -19 -5 1Z']
    ]))).join('')
  const petal=p(sky,[
    [3,'M0 0 L-17 -23 -10 -40 8 -44 18 -32 15 -14Z',3.4],
    [1,'M0 0 L-6 -22 6 -12 15 -32 12 -14Z'],[4,'M-15 -24 L-8 -38 5 -41 -7 -30 -4 -16Z'],
    [5,'M-12 -28 L-8 -38 2 -40Z']
  ])
  const bloom=[0,72,144,216,288].map(a=>g('rotate('+a+')',petal)).join('')+pin(0,0,1.95)
  const flowers=p(leaf,[
    [2,'M19 112 L34 92 9 74 8 55 29 63 42 85 74 41 81 47 55 84 89 66 114 67 94 89 54 94 30 121Z',3.6],
    [4,'M11 60 L28 68 35 83Z M64 88 L91 69 106 70Z M24 114 L57 80 29 117Z']
  ])+g('translate(31 43) scale(.61)',bloom)+g('translate(79 43) scale(.86)',bloom)
  const feather=p(cloth,[
    [4,'M21 103 L18 70 33 43 38 66 46 30 69 14 69 31 82 13 116 6 117 33 92 49 113 44 '+
      '105 64 81 73 91 77 65 94 37 94Z',3.6],
    [3,'M20 76 L33 50 36 81 45 56 65 37 39 88 22 98Z'],
    [2,'M37 91 L100 33 113 26 87 53 109 48 76 68 91 67 61 80 83 76 64 92Z'],
    [5,'M44 61 L48 31 66 19Z M63 47 L83 15 112 10 92 21Z']
  ])+strand(linen,'M12 117 L45 81 95 36',5)
  const puff=p(cloth,[
    [4,'M5 71 L17 46 29 42 32 22 63 7 83 14 94 30 107 29 122 52 115 74 99 79 93 99 65 118 '+
      '37 111 27 92 13 90Z',4],
    [2,'M15 85 L38 75 51 81 65 74 83 85 100 64 117 52 112 72 95 77 90 98 65 115 39 109 28 90Z'],
    [3,'M31 55 L52 28 75 30 85 17 81 40 58 37Z M65 75 L76 53 99 46 85 55 83 74Z'],
    [5,'M31 40 L35 24 62 10 72 16 50 18Z M10 70 L20 49 31 45 21 68Z M41 76 L56 44 69 42 52 63Z']
  ])
  const banana=m=>p(m,[
    [3,'M7 88 L15 80 46 79 66 68 78 50 83 24 77 14 87 6 97 19 96 31 111 42 118 61 104 89 '+
      '78 110 44 116 17 106Z',4],
    [2,'M15 91 L51 96 75 86 97 59 98 34 116 61 102 87 77 108 43 114 20 105Z'],
    [1,'M45 109 L75 101 105 77 113 60 100 87 76 106Z M82 15 L87 9 95 20 92 31 85 25Z'],
    [4,'M13 86 L47 81 68 70 80 51 84 32 90 44 81 67 59 84 35 90Z'],
    [5,'M16 85 L47 81 68 70 54 82Z M71 70 L81 52 86 45 81 60Z']
  ])+paintEnd()
  function paintEnd(){
    return p(char,[[2,'M7 88 L14 82 23 90 17 103Z M78 14 L87 6 91 12 82 18Z',2.3]])
  }
  const scrap=p(leather,[
    [3,'M9 43 L29 19 54 31 88 8 110 13 101 42 121 66 97 73 102 100 80 119 60 105 29 115 '+
      '11 99 25 66Z M32 51 L40 47 41 55Z',4],
    [1,'M17 99 L58 90 74 75 78 85 94 77 99 99 80 116 60 102 30 113Z'],
    [4,'M12 43 L30 22 46 31 29 30 21 51Z M45 40 L88 11 104 15 82 21 62 42 66 32Z'],
    [2,'M21 97 L50 61 42 80 63 69 45 88Z M97 26 L90 56 109 61 80 68Z']
  ])
  const coal=p(char,[
    [2,'M8 68 L25 29 60 11 92 16 117 42 109 91 80 115 45 112 15 92Z',4],
    [3,'M10 69 L27 30 63 14 84 21 57 40 42 74Z M73 84 L114 44 106 89 80 112Z'],
    [1,'M21 88 L48 74 70 41 87 26 62 78 83 67 60 100 49 109Z'],
    [4,'M14 63 L29 31 57 18 35 35Z M82 86 L103 61 99 79Z M69 27 L88 17 95 25Z'],
    [5,'M36 79 L53 53 49 70Z M79 61 L97 28 95 45Z']
  ])
  const door=p(purple,[
    [3,'M27 9 L100 7 103 119 25 121Z',4],[1,'M30 16 L95 14 94 111 32 114Z'],
    [3,'M36 24 L58 19 56 100 35 108Z M67 19 L90 22 89 103 69 99Z'],
    [4,'M39 28 L52 24 42 53 38 94Z M71 23 L85 27 72 41Z'],
    [2,'M69 91 L85 49 84 91 73 95Z M45 102 L51 49 54 99Z']
  ])+p(char,[[2,'M23 23 L53 25 61 32 24 36Z M24 93 L49 90 62 98 23 105Z',3]])+
     pin(32,30,.77)+pin(32,98,.77)+pin(84,65,1.23)
  const shards=[[32,68,9,1],[65,97,-44,.63],[88,40,52,1.04],[90,87,31,.51]].map(([x,y,r,s])=>
    g('translate('+x+' '+y+') rotate('+r+') scale('+s+')',p(violet,[
      [3,'M-22 -20 L16 -28 24 -4 11 32 -18 23 -10 4Z',3.8],[1,'M-16 -15 L15 -25 5 -11 -4 8Z'],
      [2,'M-14 22 L8 -11 21 -5 10 29Z'],[4,'M-10 17 L4 2 10 20Z'],[5,'M-19 -18 L10 -24 -8 -16Z']
    ]))).join('')
  return {
    dried_sinew:bundle(leather),fine_silk:rope(silk),fine_silk_cloth:clothFold(silk),flax_bowstring:cord(flax),
    flax_fiber:bundle(flax),flax_flowers:flowers,flax_seeds:seeds(wood),flax_string:rope(flax),
    fluffy_fabric:clothFold(cloth),fluffy_feather:feather,fluffy_puff:puff,fluffy_seeds:seeds(cloth),
    fluffy_string:rope(cloth),golden_nether_banana:banana(amber)+p(brass,[
      [5,'M45 12 L50 29 64 34 49 38 44 54 40 37 26 33 40 29Z',2.6]
    ]),leather_scrap:scrap,mixed_fabric:clothFold(teal)+place(4,20,102,clothFold(flax)),
    nether_banana:banana(purple),netherwood_charcoal:coal,netherwood_door:door,netherwood_stick:rod(purple),
    plain_bowstring:cord(linen),sinew:rope(red),sinew_bowstring:cord(red),sinew_fiber:bundle(red),
    crushed_shulker_shell:shards
  }
}
