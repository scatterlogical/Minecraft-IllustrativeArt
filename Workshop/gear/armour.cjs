// Faceted field armour. Author in tenths of a UV unit, with a single shared mirrored limb map.
// The generic main fabrics include their own trim. They do not depend on an overlay being applied.
module.exports = ({paint, group, steel, brass, grey, violet, leaf, wood, linen, pin, alpha, clip}, custom) => {
  const maps = {}
  const root = 'silentgear/textures/models/armor/'
  const ramps = {
    main_generic_hc: grey, main_generic_lc: '444444 656565 878787 acacac cfcfcf e9e9e9',
    iron: steel, gold: brass, turtle: leaf, terracotta: linen, wood,
    crimson_iron:'2a1427 5b2036 93334a bc4b50 eb7963 ffc499',
    crimson_steel:'22142b 421335 712043 a73554 f7666d ffd0a0',
    diamond:'112640 185273 1d8f9a 35c7c7 91f9e1 e4fff3',
    emerald:'0c2930 124c42 217556 36ba6f 85ed99 dbffc1',
    flint:'151828 282635 423948 616172 8c9194 f4e8cc',
    netherrack:'261725 45192a 76303b 8b4448 d35e48 f9a052',
    obsidian:'171423 281e42 432f5d 624586 ac74ce f3becf',
    stone:'241f29 453e44 615c5a 8d8883 b4afa0 e6e1cf'
  }
  const at = (x,y,art) => group('translate('+x+' '+y+')',art)
  const flip = (w,art) => group('translate('+w+' 0) scale(-1 1)',art)
  const ten = art => group('scale(.1)',art)
  const rect = (x,y,w,h) => 'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z'
  const patch = (d,body,w=64,h=32) => { maps[d]={body:ten(body),w,h} }
  function plates(name, palette) {
    const m = typeof palette === 'string' ? palette.split(' ') : palette
    const neutral = name.startsWith('main_generic')
    const gem = ['diamond','emerald','obsidian'].includes(name)
    const accent = neutral ? m : gem ? steel : brass
    const p = list => paint(m,list)
    const trim = list => paint(accent,list)
    const rivet = (x,y,s=1) => at(x,y,group('scale('+s+')',trim([
      [0,'M-7 -3L-2 -7 5 -5 7 3 2 7 -6 5Z'],[3,'M-5 -2L-1 -5 4 -3 4 2 0 5 -4 3Z'],
      [5,'M-4 -1L-1 -5 3 -3 -2 0Z']
    ])))
    const detail = name==='turtle' ? p([[1,'M-12 0L-6 -10 6 -10 12 0 6 10 -6 10Z'],
      [3,'M-9 0L-5 -8 4 -8 8 0 4 7 -4 7Z'],[4,'M-9 0L-5 -8 4 -8 -3 -4Z']]) :
      name==='wood' ? p([[1,'M-9 -10L-4 1 -6 11 -12 0Z M5 -13L9 -4 5 3 7 10 1 4Z']]) :
      gem ? p([[4,'M-14 6L-3 -10 11 -9 5 -5Z'],[2,'M-8 8L6 -3 12 9Z']]) :
      p([[2,'M-13 6L-7 -4 8 -7 1 -1Z M5 3L13 -4 10 3Z']])
    const cap = w => p([[1,rect(0,0,w,40)],[3,rect(3,3,w-6,34)],
      [4,'M3 34V3H'+(w-4)+'L12 12Z'],[2,'M13 36L'+(w-3)+' 22V37Z']])
    const brow = p([
      [0,'M0 0H80V80H68L64 55 69 27 42 32 11 27 16 55 12 80H0Z'],
      [3,'M0 0H80V76H71L68 55 74 23 41 28 7 23 12 55 9 76H0Z'],
      [2,'M40 0H80V76H71L68 55 74 23 41 28Z M0 48L9 42 5 72 0 75Z'],
      [4,'M4 2H35L6 16Z M71 56L77 33 76 58 73 67Z'],
      [5,'M0 0H23L3 6Z']
    ]) + trim([[0,'M0 13L40 19 80 13V23L40 31 0 23Z'],[3,'M0 16L40 22 80 16V20L40 28 0 20Z'],
      [5,'M0 16L32 21 8 20Z']])+rivet(40,19,1.42)
    const side = p([
      [3,rect(0,0,80,80)],[2,'M0 0L33 11 62 8 59 45 80 60V80H0Z'],
      [1,'M0 48L61 57 80 48V80H0Z'],[0,rect(0,76,80,4)],
      [4,'M6 28L44 34 20 38Z M2 62L46 66 12 70Z'],[5,'M0 2H57L14 8Z']
    ]) + at(39,46,detail)+trim([[0,rect(0,13,80,10)],[3,rect(0,16,80,4)]])+rivet(64,18)
    const helm = at(80,0,p([
      [3,rect(0,0,80,80)],[4,'M0 80V0H70L12 10 6 62Z'],[2,'M80 0V80H54L68 67Z'],
      [1,'M35 80L30 45 36 0H45L51 49 46 80Z'],[4,'M37 80L36 0H41L43 80Z']
    ])) + at(0,80,side+at(80,0,brow)+at(160,0,flip(80,side))+at(240,0,side))
    const mantle = p([
      [0,'M0 0H24L40 12 56 0H80V111L40 120 0 111Z'],
      [3,'M0 0H19L40 17 61 0H80V108L40 116 0 108Z'],
      [2,'M40 17L61 0H80V108L40 116Z'],
      [4,'M1 8L27 24 39 44 20 33 1 29Z M1 68L34 80 6 75Z'],
      [1,'M0 43L40 69 80 43V65L40 81 0 65Z M0 80L40 93 80 80V93L40 102 0 92Z'],
      [0,'M0 61L40 76 80 61V66L40 82 0 66Z'],
      [5,'M35 34L40 30 40 67Z M4 67L33 77 12 73Z'],
      [3,'M42 68L78 41 71 54Z']
    ])+at(19,46,detail)+at(62,36,detail)+trim([
      [0,'M14 0L40 18 65 0H77L40 36 3 0Z'],[3,'M10 0H16L40 20 64 0H71L40 32Z'],
      [4,'M10 0L40 21 40 27Z']
    ])+rivet(40,27,1.38)
    const back = p([[3,rect(0,0,80,110)],[1,'M0 0L40 19 80 0V52L40 91 0 51Z'],
      [2,'M9 15L40 30 72 14 66 51 40 77 14 48Z'],[4,'M10 16L40 30 63 19 35 36Z'],
      [0,rect(0,106,80,4)]])+at(40,52,detail)
    const rib = p([[2,rect(0,0,40,110)],[1,'M0 0H40V63L19 74 0 62Z'],[0,rect(0,106,40,4)],
      [3,'M0 45L20 59 40 45V51L20 65 0 51Z M0 70L23 86 40 76 12 94Z']])
    const torso = at(200,160,cap(80))+at(160,200,rib+at(40,0,mantle)+at(120,0,flip(40,rib))+at(160,0,back))
    const cuff = p([
      [0,rect(0,0,40,97)],[2,rect(0,2,40,91)],[3,'M0 2H40V30L18 47 0 37Z'],
      [4,'M0 3H34L9 14 4 32Z M0 56L40 52 11 63Z'],
      [1,'M0 32L23 41 40 27V45L22 52 0 42Z M38 61V82H3L25 75Z'],
      [5,'M0 4H25L2 9Z']
    ])+at(22,24,detail)+trim([[0,rect(0,78,40,12)],[3,rect(0,81,40,6)]])+rivet(17,84,.75)
    const wrap = panel => [0,40,80,120].map(x=>at(x,0,panel)).join('')
    const sleeves = at(440,160,cap(40))+at(400,200,wrap(cuff))
    const shoe = p([
      [0,rect(0,65,40,55)],[3,rect(0,69,40,43)],[1,'M0 81L28 76 40 78V102L18 95 0 99Z'],
      [4,'M0 102L26 96 36 100 7 105Z'],[2,'M18 111L38 102V111Z'],[5,'M1 69H39L3 73Z']
    ])+trim([[3,rect(0,82,40,5)]])+rivet(20,84,.84)
    const boots = at(80,160,p([[1,rect(0,0,40,40)],[0,'M0 8H40V15H0Z M0 25H40V33H0Z']]))+at(0,200,wrap(shoe))
    const thigh = p([
      [0,rect(0,0,40,111)],[2,rect(0,0,40,108)],[3,'M0 0H40V29L24 34 0 26Z M0 67L25 74 40 68 9 101Z'],
      [1,'M0 23L25 31 40 26V48H0Z'],[4,'M2 0H29L8 21Z'],
      [3,'M0 40L23 31 40 43V61L19 71 0 60Z'],[4,'M0 48L22 35 37 44 23 41Z'],
      [1,'M0 54L22 62 40 52V61L20 72 0 60Z']
    ])+at(20,51,detail)
    const belt = p([[1,rect(160,272,240,48)],[0,rect(160,272,240,5)],[3,rect(160,280,240,19)],
      [2,rect(160,303,240,12)]])+at(240,290,rivet(0,0,2))
    return [helm+torso+sleeves+boots,belt+at(40,160,cap(40))+at(0,200,wrap(thigh))]
  }
  if(custom)return plates(custom.style,custom.palette).map(ten)
  for(const [name,colors] of Object.entries(ramps)){
    const [outer,inner]=plates(name,colors)
    patch(root+name+'_layer_1',outer)
    if(name!=='turtle')patch(root+name+'_layer_2',inner)
  }
  const overlay = (name,amount) => {
    const marks = paint(grey,[[5,'M80 81H112L85 88Z M202 209L229 230 209 223Z M235 235L240 232 240 261Z '+
      'M443 204H465L444 210Z M41 301L58 297 54 301Z']])
    const inner = paint(grey,[[5,'M41 244L62 235 48 247Z M211 281H233L215 285Z']])
    patch(root+name+'_layer_1_overlay',alpha(amount,marks))
    if(name!=='turtle')patch(root+name+'_layer_2_overlay',alpha(amount,inner))
  }
  overlay('all',.5)
  overlay('main_generic_hc',.86)
  overlay('main_generic_lc',.38)
  overlay('turtle',.64)

  // Mirrored wing box. Each side shares a 10 x 20 face and the two-unit return.
  const wing = paint(violet,[
    [0,rect(0,0,100,200)],[2,rect(4,4,92,192)],[3,'M5 6L92 33 48 177 31 151Z'],
    [1,'M4 23L38 109 68 70 35 157Z M96 58V195H45Z'],
    [4,'M5 5H91L72 16 17 13 31 49Z M14 61L36 89 50 69 38 105Z M66 146L94 91 86 127Z'],
    [5,'M6 6H48L15 12Z M92 26L84 62 74 71Z']
  ])+paint(brass,[[3,'M6 17L72 38 95 29V41L70 52Z'],[5,'M9 19L87 41 70 44Z']])+at(68,45,pin(0,0,1.6))
  const seam = paint(violet,[[0,rect(0,0,20,200)],[3,rect(4,3,13,194)],[1,'M5 14L15 36 5 148Z']])
  patch('silentgear/textures/entity/elytra',paint(violet,[[1,rect(240,0,200,20)]])+
    at(220,20,seam+at(20,0,wing)+at(120,0,seam)+at(140,0,flip(100,wing))))
  // Equipment-only fitting study, laid out from the actual front UV islands.
  const [coat,pants] = plates('iron',steel)
  function sample(id,art,x,y,w,h) {
    return clip('fitting-'+id,rect(0,0,w,h),at(-x,-y,art))
  }
  const leg = sample('legs',pants,40,200,40,120)+sample('boot',coat,40,200,40,120)
  const arm = sample('arm',coat,440,200,40,120)
  const hips = sample('hips',pants,200,200,80,120)
  const chest = sample('chest',coat,200,200,80,120)
  const hat = sample('head',coat,80,80,80,80)
  const reflect = art => art.replaceAll('fitting-','second-')
  const pose = at(0,80,arm)+at(120,80,flip(40,reflect(arm)))+at(40,80,hips+chest)+
    at(40,200,leg)+at(80,200,flip(40,reflect(leg)))+at(40,0,hat)
  maps['studies/world/armour']={body:group('translate(34 4) scale(.375)',pose),w:128,h:128}
  return maps
}
