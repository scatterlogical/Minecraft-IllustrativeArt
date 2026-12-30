// Original field kit. Coordinates are tenths of a unit on the native 32 or 64 wide UV sheets.
module.exports = ({paint, group, brass, grey, leather, pin, teal, steel}) => {
  const at = (x,y,d) => group('translate('+x+' '+y+')',d)
  const face = (x,y,w,h) => 'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z'
  const output = {}
  function add(name,w,d) {
    output['silentgear/textures/'+name]={body:group('scale(.1)',d),w,h:w}
  }
  const light = rows => paint(grey,rows)
  const bolt = (x,y) => at(x,y,light([
    [0,'M-7 0L-4 -6 4 -6 7 0 4 6 -4 6Z'],[3,'M-5 0L-3 -4 3 -4 5 0 3 4 -3 4Z'],
    [5,'M-5 0L-3 -4 3 -4 -1 -1Z']
  ]))
  const repeat = (n,dx,dy,body) => Array.from({length:n},(_,i)=>at(i*dx,i*dy,body)).join('')
  // GearArrowRenderer tints the crossed shaft, point and feather planes separately.
  add('entity/arrow',32,light([
    [0,'M0 18H130V32H0Z M130 12L145 10 160 25 144 40 130 38Z'],
    [3,'M0 21H130V29H0Z M132 15L143 13 156 25 144 37 132 35Z'],
    [5,'M0 21H128L84 24H0Z M132 15L143 13 156 25 144 20 133 24Z'],
    [1,'M132 26L156 25 144 37 132 35Z M103 20L114 19 118 30 107 31Z'],
    [4,'M108 21L111 20 114 29 111 29Z'],
    [0,'M160 0H179L200 20V30L179 50H160L169 25Z'],
    [3,'M164 3H178L198 22 175 20Z M164 47H178L198 28 175 30Z'],
    [5,'M164 3H178L188 14 174 8Z M172 41L177 34 190 32Z'],
    [1,'M20 50H30V70H50V80H30V100H20V80H0V70H20Z M50 50H60V60H50Z'],
    [4,'M23 52H27V74H48V77H27V98H23V77H2V74H23Z M52 52H58V58H52Z']
  ]))
  // One-unit deep box returns, four faces and both end caps.
  const shaft = (m,h) => paint(m,[[3,face(10,0,20,10)],[4,face(10,0,7,10)],[1,face(24,0,6,10)]])+
    at(0,10,repeat(4,10,0,paint(m,[
      [2,face(0,0,10,h)],[4,face(1,0,3,h)],[3,face(4,0,4,h)],[1,face(8,0,2,h)]
    ])))
  const spike = (m,h) => shaft(m,h) + at(0,10,repeat(4,10,0,paint(m,[
    [5,'M0 0H9L4 '+(h*.53)+'Z'],[1,'M0 '+(h*.5)+'L7 '+(h-3)+' 10 '+(h-10)+'V'+h+'H0Z']
  ])))
  const winding = m => repeat(4,10,0,paint(m,[
    [1,face(0,0,10,16)],[3,'M0 3L10 0V13L0 16Z'],[5,'M0 4L10 1V4L0 7Z']
  ]))
  // GearTridentModel.bakeModel uses four disjoint material draws on the same sheet.
  add('item/trident/model',32,shaft(grey,60)+at(0,70,shaft(grey,40))+at(0,120,shaft(grey,160))+
    at(0,145,repeat(8,0,16,winding(grey)))+at(0,290,shaft(grey,20))+at(40,0,spike(grey,30))+
    at(40,40,spike(grey,40))+at(40,90,spike(grey,10))+at(0,27,winding(grey))+at(0,85,winding(grey)))
  // Alternate projectile sheet uses one long pole and a three-unit crosspiece.
  add('entity/trident',32,shaft(steel,40)+at(0,60,shaft(teal,250))+at(0,140,repeat(7,0,16,winding(teal)))+
    at(40,30,spike(steel,40))+at(0,82,winding(brass))+at(0,300,winding(brass))+
    paint(brass,[[2,face(40,10,80,20)],[4,face(50,0,60,10)],[3,face(50,10,30,20)],[3,face(90,10,30,20)],
      [5,'M50 10H80L51 16Z M90 10H120L91 16Z']])+pin(65,20,1.2)+pin(105,20,1.2))

  // Silent Gear shield_base item model: inset 10x20 plate, 2x6 handle and four metal rails.
  const planks = repeat(4,25,0,light([
    [1,face(0,0,25,200)],[3,face(2,0,21,200)],
    [4,'M2 0H8L3 94 6 198H2Z'],[2,'M14 0L23 0V200H18L19 76 11 40 20 52Z']
  ]))
  const medallion = light([
    [0,'M0 88L32 76 50 24 68 76 100 88 66 110 50 174 34 110Z'],
    [3,'M8 89L35 79 50 34 65 79 92 89 62 108 50 162 38 108Z'],
    [5,'M8 89L35 79 50 34 50 89Z'],[1,'M50 89H92L62 108 50 162Z'],
    [0,'M26 90L50 65 74 90 50 123Z'],[4,'M32 90L50 71 68 90 50 114Z'],
    [2,'M50 71L68 90 50 114Z']
  ])+at(50,90,group('scale(1.55)',bolt(0,0)))
  const edge = light([
    [1,face(0,20,60,200)],[3,face(20,0,20,20)],[4,face(4,20,12,200)],
    [3,face(21,20,8,200)],[2,face(32,20,16,200)],[5,face(2,20,3,200)]
  ]) + bolt(10,40)+bolt(10,195)
  const rail = light([
    [1,face(0,20,280,10)],[3,face(20,0,240,20)],[4,face(20,20,120,5)],
    [5,face(20,0,236,4)],[3,face(160,20,120,7)]
  ])
  add('item/shield_base',64,light([[2,face(10,0,200,10)],[1,face(0,10,220,200)]])+
    at(10,10,planks+medallion)+at(120,10,planks+bolt(13,13)+bolt(87,13)+bolt(13,187)+bolt(87,187))+
    at(0,210,edge)+at(60,210,edge)+at(220,0,rail)+at(200,200,rail)+light([
      [1,face(280,30,40,60)],[3,face(220,90,160,60)],[4,face(286,31,10,59)],[2,face(290,90,10,60)]
    ])+at(220,90,repeat(4,40,0,repeat(3,0,16,winding(grey)))))

  // Profession layer on the outer jacket cuboid shared by both models. Face, nose, arms and
  // biome-specific clothing remain visible. The apron has separate pierced tool loops.
  function smith(zombie) {
    const m = zombie ? '241b28 372433 59303b 834735 a26544 d08d5e'.split(' ') : leather
    const trim = zombie ? '2a202c 483335 67513d a58245 d8bb67 e6d98f'.split(' ') : brass
    const apron = paint(m,[
      [0,zombie?'M2 0H18L29 26H51L62 0H78L80 80V164L60 177 52 145 37 186 16 168 0 183V80Z':
        'M2 0H18L29 26H51L62 0H78L80 80V168L62 183 34 180 0 171V80Z'],
      [3,zombie?'M5 0H15L27 29H53L65 0H75L77 84V162L62 172 53 132 35 181 17 162 3 176V83Z':
        'M5 0H15L27 29H53L65 0H75L77 84V166L61 180 35 177 3 168V83Z'],
      [1,'M28 41L48 62 76 50 73 86 43 98 6 82Z M72 116V161L59 153Z M4 108L26 129 13 158 4 164Z'],
      [4,'M6 0H12L17 25 8 46Z M4 95L33 100 23 121 12 130Z M61 96L74 96 74 119Z']
    ])+paint(trim,[[3,'M20 39L51 32 61 38 58 45 50 44 53 70 44 70 40 46 21 48Z',2.6],
      [5,'M21 40L48 34 31 40Z']])+pin(12,28,.85)+pin(68,28,.85)
    const leatherwork = paint(m,[
      [0,'M200 0H218L239 52 260 0H278L245 76 264 93H248L235 85 226 94H210L230 73Z'],
      [3,'M203 0H215L247 67 242 72Z M263 0H274L234 85 225 87Z']
    ])+pin(238,65,1.35)
    const belt = paint(m,[[0,face(0,80,280,22)],[2,face(0,83,280,16)],[4,face(0,83,280,3)]])+
      paint(trim,[[3,'M86 80H114V102H86Z M93 86H107V96H93Z',2],[5,'M88 82H108L89 87Z']])
    const pocket = paint(m,[
      [1,'M24 92H60L58 130 36 139 22 129Z',3],[3,'M24 97H58L54 111 36 119 24 111Z'],
      [4,'M27 99H52L29 105Z']
    ])+pin(40,111,.9)
    const wear = zombie ? paint(steel,[
      [1,'M76 153L97 110 94 137 112 117 101 149 85 144Z'],
      [4,'M75 138L96 148 95 152 74 142Z M85 126L105 136 103 139 82 130Z']
    ]) : ''
    return at(0,440,at(60,0,apron)+leatherwork+belt+pocket+wear)+paint(m,[
      [3,'M62 380H78V440H62Z M122 380H138V440H122Z'],[4,'M64 380H68V440H64Z M124 380H128V440H124Z']
    ])
  }
  add('entity/villager/profession/gear_smith',64,smith(false))
  add('entity/zombie_villager/profession/gear_smith',64,smith(true))
  return output
}
