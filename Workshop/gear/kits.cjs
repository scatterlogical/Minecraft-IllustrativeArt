// Toolboxes and enamel plaques share metal blanks, but each upgrade retains its own pictogram.
module.exports = (kit,parts,tools) => {
  const {paint:p,group:g,brass,wood,leather,teal,steel,cloth,linen,place,pin,inked,stroke} = kit
  const ruby = '36172a 6c1f37 9f2137 cc3333 f5644b ffdba0'.split(' ')
  const azure = '172139 203761 276496 349ed5 6fe5f8 e5ffff'.split(' ')
  const jewel = (x,y,m) => g('translate('+x+' '+y+')',p(m,[
    [3,'M-10 -3 L-6 -9 5 -10 11 -3 1 11 -3 8Z',3],
    [1,'M-7 -1 L4 -3 9 -3 1 9Z'],[4,'M-8 -3 L-5 -7 5 -8 1 -4Z'],[5,'M-6 -3 L-4 -7 1 -7Z']
  ]))
  const toolbox = (m,trim,level) => {
    const handle = p(trim,[
      [2,'M35 38 L35 21 42 11 78 9 87 15 87 32 76 35 75 22 47 24 47 38Z',4],
      [4,'M37 23 L43 13 77 11 82 15 47 17 40 25Z'],[5,'M42 15 L46 13 67 12 59 15Z']
    ])
    const caseBody = p(m,[
      [3,'M9 49 L29 31 109 28 120 43 119 98 98 116 14 111Z',4],
      [1,'M96 60 L117 44 117 97 98 113 94 102Z'],
      [2,'M13 65 L96 67 96 113 15 109 14 98 77 100 90 92 91 80 16 78Z'],
      [4,'M14 77 L69 80 24 82 18 92Z'],[1,'M31 91 L50 89 39 93 75 95 33 95Z'],
      [3,'M6 47 L25 29 107 26 121 38 121 57 96 74 8 69Z',4],
      [1,'M94 49 L118 37 119 56 97 71 94 61Z'],
      [4,'M9 48 L26 31 105 28 112 34 94 48 24 49 15 58 11 65Z'],
      [5,'M12 47 L26 31 87 29 30 36 20 47Z M33 49 L82 47 53 51Z']
    ])
    const hinge = p(trim,[
      [3,'M15 50 L34 32 44 30 28 51 29 69 16 68Z',3],
      [4,'M17 50 L35 33 41 32 27 49Z'],[1,'M24 51 L26 52 27 67 19 66 23 63Z'],
      [3,'M17 74 L29 75 31 98 38 104 38 111 16 109Z',3],
      [1,'M24 76 L28 77 29 99 36 105 35 108 26 105Z']
    ]) + pin(21,58,.56)
    const lock = p(trim,[
      [3,'M44 61 L52 56 67 59 70 67 66 84 54 89 44 81Z',3],
      [2,'M48 72 L67 66 64 82 54 86 47 80Z'],[5,'M46 63 L52 58 63 60 53 62 46 70Z']
    ])
    const fastener = p(steel,[[0,'M51 68 L56 65 61 69 59 73 60 79 52 79 54 73Z']])
    const strap = level ? hinge + g('translate(55 3)', hinge) : ''
    const feet = level>1 ? p(trim,[
      [3,'M89 101 L99 99 119 82 119 99 99 116 88 115Z',3],
      [1,'M99 102 L117 87 117 98 99 113Z'],[4,'M89 103 L98 101 96 111Z']
    ]) : ''
    return handle+caseBody+strap+feet+lock+(level>2 ? jewel(56,72,m) : fastener)
  }
  const base = (m,trim) => p(trim,[
    [2,'M8 32 L33 9 97 7 119 29 120 96 96 119 27 117 8 97Z',4],
    [1,'M10 94 L26 104 94 105 108 90 117 44 118 95 95 117 29 115Z'],
    [4,'M10 33 L34 11 96 9 108 22 37 22 18 38 11 88Z'],[5,'M12 34 L35 12 80 11 34 16Z']
  ]) + p(m,[
    [2,'M22 39 L40 23 90 21 106 34 106 87 89 103 36 102 20 86Z',3],
    [1,'M23 40 L41 25 90 23 104 35 88 30 42 33 26 50 22 80Z'],
    [3,'M24 81 L93 30 103 37 104 69 62 101 37 100Z'],
    [4,'M47 99 L87 97 103 83 89 101Z']
  ])+pin(19,31,.58)+pin(108,94,.58)
  const plate = base(steel,brass)
  const mark = m => p(m,[
    [3,'M38 58 L63 35 89 58 79 66 70 58 71 90 54 90 55 58 47 67Z',3],
    [1,'M56 85 L64 81 65 47 85 58 79 64 68 54 69 88 56 88Z'],
    [5,'M41 58 L63 37 70 45 63 43 44 61Z']
  ])
  const magnet = g('rotate(35 64 64)',p(ruby,[
    [3,'M34 38 L53 38 53 68 60 76 70 76 76 69 76 38 95 38 95 74 85 90 71 96 54 94 39 83 34 73Z',4],
    [1,'M36 70 L54 86 71 88 86 78 92 56 93 73 83 89 70 94 53 91 41 82Z'],
    [4,'M37 68 L37 50 45 51 43 70 50 80Z M79 68 L79 53 84 52Z']
  ])+p(steel,[[4,'M34 33 L53 33 53 51 34 51Z M76 33 L95 33 95 51 76 51Z',3],
    [5,'M36 35 L48 35 37 45Z M78 35 L90 35 78 45Z']]))
  const spoon = g('rotate(37 64 64)',p(steel,[
    [4,'M48 45 L54 29 66 24 77 31 82 48 76 60 68 63 71 96 65 104 57 98 60 63 51 57Z',3],
    [2,'M53 45 L57 33 67 29 77 39 64 38 56 53Z M63 69 L68 95 62 98Z'],
    [5,'M50 44 L55 30 65 26 55 37Z M63 57 L78 46 73 56Z']
  ]))
  const card = g('rotate(-16 64 64)',p(ruby,[
    [3,'M40 33 L81 31 88 38 87 94 41 96Z',4],
    [1,'M43 91 L73 80 84 44 85 92Z'],[4,'M42 36 L81 33 48 42 43 78Z']
  ])+p(linen,[[5,'M59 45 L70 44 68 69 61 70Z M60 75 L68 74 69 82 60 83Z']]))
  const road = p(steel,[
    [1,'M29 91 L55 35 77 35 98 91Z',3],
    [4,'M31 89 L56 36 59 36 42 89Z M73 37 L76 37 96 89 87 89Z']
  ])+p(brass,[[5,'M64 39 L68 39 68 47 63 47Z M63 54 L68 54 68 64 62 64Z M61 73 L69 73 70 88 59 88Z']])
  const wide = p(steel,[
    [3,'M28 49 L43 36 100 39 99 79 85 91 29 89Z',4],
    [1,'M30 77 L85 78 97 67 97 78 85 89 31 87Z'],
    [4,'M30 50 L44 38 94 41 83 51Z M32 70 L54 52 74 53 44 75Z'],
    [5,'M32 50 L45 39 71 40 48 43Z']
  ])+pin(40,60,.7)+pin(87,68,.63)
  const bezel = stroke('M90 30L34 103',steel[0],18)+stroke('M90 30L34 103',brass[3],11)
  return {
    very_crude_repair_kit:toolbox(linen,wood,0),crude_repair_kit:toolbox(wood,steel,1),
    sturdy_repair_kit:toolbox(steel,brass,2),azure_repair_kit:toolbox(azure,steel,3),
    crimson_repair_kit:toolbox(ruby,brass,3),mod_kit:toolbox(teal,brass,2)+jewel(56,72,brass),
    jeweler_tools:place(9,9,109,tools.prospector_hammer.preview)+g('rotate(81 64 64)',bezel)+
      place(46,8,68,parts.extras.setting)+jewel(77,34,azure),
    upgrade_base:base(steel,steel)+mark(steel),advanced_upgrade_base:base(teal,brass)+mark(brass),
    magnetic_upgrade:plate+magnet,red_card_upgrade:plate+card,road_maker_upgrade:plate+road,
    spoon_upgrade:plate+spoon,wide_plate_upgrade:plate+wide,
    coating_smithing_template:base(cloth,teal)+place(30,22,76,parts.jar+parts.liquid(brass))
  }
}
