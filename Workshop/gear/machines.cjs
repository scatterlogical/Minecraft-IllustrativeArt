// Machine faces and UV islands use a 128 unit square, with eight drawing units per model UV.
module.exports = kit => {
  const {paint,group,place,steel,brass,grey,wood,teal,violet,amber,leather,pin,alpha,clip,production}=kit
  const result = {}
  const key = name => 'silentgear/textures/block/'+name
  const tile = (name,body) => { result[key(name)]={body,w:128,h:128} }
  const shift = (x,y,s) => group('translate('+x+' '+y+')',s)
  const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('')
  function animate(name,count,frametime,draw,interpolate=false,frames) {
    const body = repeat(count,i=>shift(0,128*i,clip(name+i,'M0 0H128V128H0Z',draw(i))))
    result[key(name)]={body,w:128,h:128*count,mcmeta:{animation:{frametime,interpolate,frames}}}
  }
  const plate = (p,i,x,y,w,h) => paint(p,[[i,'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z']])
  const forge = '191721 272331 3d3643 575367 827884 bdb4b3'.split(' ')
  const fire = '481627 8c2330 d44222 f57926 ffd850 fff8b2'.split(' ')
  const bevel = (p,reverse=false) => production&&!reverse?production.sheet(p):paint(p,[
    [2,'M0 0H128V128H0Z'],[0,'M0 0H128V128H0ZM3 3H125V125H3Z'],
    [reverse?1:4,'M3 3H125L114 13H13V114L3 125Z'],[reverse?4:1,'M3 125L14 113H113V13L125 3V125Z'],
    [reverse?2:5,'M3 3H69L40 6H8L4 48Z'],[3,'M14 14H112V56L80 42 38 75 40 63 14 85Z'],
    [2,'M25 48L60 24 47 39Z M80 41L92 28 89 35Z'],[1,'M74 105L112 87V112H50Z']
  ])
  const bolts = repeat(4,i=>pin(i%2?110:18,i>1?110:18,1.12))
  const frame = (p,q,s='')=>bevel(p)+place(18,18,92,bevel(q,true))+bolts+s
  const ribs = (p,q,n=4) => repeat(n,i=>shift(0,i*17,paint(p,[
    [0,'M28 35L33 31H100L96 45H28Z'],[1,'M31 37H96L94 40H31Z'],[3,'M28 31H101L97 35H30Z']
  ])+plate(q,3,39,39,50,2)))
  const rim = (p,shine=4) => paint(p,[
    [2,'M10 43L41 10H87L118 43V85L87 118H40L10 85Z',5],
    [shine,'M13 44L42 13H85L99 27 80 21H46L20 49 13 78Z'],
    [1,'M23 93L49 106H79L106 80 115 49V83L85 115H42Z'],
    [0,'M27 50L48 27H80L102 50V78L80 102H48L27 78Z']
  ])
  const jewel = p => paint(p,[
    [3,'M30 51L50 30H78L99 51V76L78 99H50L30 76Z'],
    [1,'M30 51L50 30H78L94 46 66 39 48 47 30 74Z'],
    [4,'M43 74L70 82 96 66 88 83 77 98H51Z'],[5,'M37 57L51 40 70 42 53 48 44 61Z M72 90L95 72 89 81Z']
  ])
  const gear = p=>production?production.gear(p,8):repeat(8,i=>group('rotate('+45*i+' 64 64)',paint(p,[
    [3,'M50 33L53 10 73 7 81 33Z',4],[5,'M53 28L55 12 71 10 59 16Z']
  ])))+place(15,15,98,rim(p))+place(36,36,56,rim(steel))
  const rotor = (x,y,a,p) => place(x,y,68,group('rotate('+a+' 64 64)',gear(p)))
  const shred = i=>bevel(forge,true)+(production?production.meshed(steel,64,61,56,i/32):
    rotor(-1,24,i*11.25,steel)+rotor(62,30,-i*11.25,steel))
  const strips = p=>production?production.boards(p):repeat(4,i=>shift(0,i*32,paint(p,[
    [2,'M0 0H128V32H0Z'],[4,'M0 1H104L15 5 0 12Z'],[3,'M11 15L77 3 52 13 84 11 21 22Z'],
    [1,'M54 28L125 14 79 26 128 27V31H0Z'],[0,'M0 30H128V32H0Z']
  ])))
  const furnace = light=>frame(forge,steel,paint(forge,[
    [1,'M18 106V50L41 30H86L110 50V106Z',4],[3,'M20 53L43 33H85L103 48 81 42H47L26 61 20 93Z'],
    [0,'M31 97V61L50 46H78L97 61V97Z']
  ])+plate(light,2,34,72,60,22)+paint(light,[
    [3,'M33 92L42 59 55 78 62 50 82 76 93 64V94Z'],[5,'M43 90L50 76 56 85 67 65 82 93Z']
  ])+repeat(3,i=>plate(forge,0,46+i*16,51,5,45)))
  tile('alloy_forge_front',frame(forge,steel,paint(forge,[
    [1,'M18 106V50L41 30H86L110 50V106Z',4],[3,'M20 53L43 33H85L103 48 81 42H47L26 61 20 93Z'],
    [0,'M31 97V61L50 46H78L97 61V97Z'],[2,'M34 94V88L48 82 59 87 77 78 93 86V94Z'],
    [3,'M39 87L48 83 54 87Z M66 85L77 79 87 85Z']
  ])+repeat(3,i=>plate(forge,0,46+i*16,51,5,45))))
  animate('alloy_forge_front_on',2,10,i=>furnace(i?fire:amber),true)
  tile('alloy_forge_side',frame(forge,steel,ribs(forge,forge)))
  tile('alloy_forge_top',frame(forge,steel,place(18,18,92,rim(steel))))
  tile('alloy_forge_bottom',bevel(forge)+bolts)
  tile('alloyer_plate',bevel(steel)+place(14,14,100,bevel(forge,true))+
    place(20,20,88,gear(brass))+bolts)
  const heater = p=>plate(forge,0,88,24,40,64)+repeat(4,i=>shift(0,i*15,paint(p,[
    [3,'M91 28H125V39H91Z'],[5,'M92 29H123L112 34H95Z'],[1,'M93 38L125 34V38Z']
  ])))
  const smelter = plate(forge,2,0,0,128,128)+place(0,0,80,bevel(steel))+
    place(12,7,68,rim(forge))+place(88,88,40,bevel(brass))+pin(108,108,1.36)
  tile('alloy_smelter_pieces',smelter+heater(forge))
  animate('alloy_smelter_heater',4,10,i=>smelter+heater(i===0?fire:amber)+
    plate(fire,5,92,28+i*15,31,10),true)
  const pool = i=>plate(fire,3,0,0,128,128)+repeat(4,j=>shift(0,j*23-32+i*2,paint(fire,[
    [2,'M0 4L12 3 23 10 45 5 51 11 67 7V19L43 13 25 22 11 10 0 14Z'],
    [4,'M0 1L12 0 31 4 55 1 33 6Z M16 13L27 16 20 18Z'],
    [5,'M0 1H12L4 5Z M32 10L41 6 39 11Z']
  ])))
  animate('metal',20,2,pool,false,Array.from({length:38},(_,i)=>i<20?i:38-i))
  tile('gear_smithing_table_side',strips(wood)+place(13,12,102,bevel(leather))+place(22,20,84,gear(brass))+bolts)
  tile('gear_smithing_table_front',strips(wood)+place(4,4,120,bevel(leather))+ribs(wood,brass)+bolts)
  tile('gear_smithing_table_top',bevel(wood)+place(18,18,92,bevel(forge,true))+bolts+
    repeat(4,i=>pin(i%2?94:34,i>=2?94:34,1))+place(32,32,64,gear(steel)))
  tile('gear_smithing_table_bottom',strips(wood)+bolts)
  const glass = alpha(.24,plate(teal,3,0,0,128,128))+alpha(.75,paint(teal,[
    [4,'M49 1H127V79H49ZM52 4H124V76H52Z M33 81H127V127H33ZM36 84H124V124H36Z'],
    [5,'M60 8H93L55 41Z M55 51L89 17 58 61Z M97 73L120 51 119 68Z M44 88H78L40 113Z'],
    [4,'M78 121L112 88 101 111Z M107 23L114 16 110 30Z']
  ]))
  tile('glass_pieces',glass)
  tile('glass_small',alpha(.32,bevel(teal))+paint(teal,[[5,'M12 16H65L12 72Z M83 110L114 81V99Z']]))
  const lens = p=>place(0,0,48,rim(brass)+jewel(p))
  tile('grader_lense',lens(steel))
  animate('grader_lense_on',6,20,i=>lens([teal,steel,violet,leather,amber,brass][i]),true)
  const hammer = p=>plate(forge,2,0,0,128,128)+place(0,0,80,bevel(steel)+place(14,14,100,rim(forge)+jewel(p)))+
    repeat(4,i=>shift(0,24*i,paint(steel,[
      [1,'M80 0H128V24H80Z'],[3,'M82 2H126V20H82Z'],[5,'M83 3H121L100 6H94L85 14Z'],[2,'M112 2H125V20H106Z']
    ])))
  tile('press_hammer_off',hammer(forge))
  animate('press_hammer_on',5,4,i=>hammer([leather,amber,brass,amber,leather][i])+pin(40,40,1+i*.29))
  tile('metal_press_side',frame(steel,violet,ribs(forge,steel)))
  tile('metal_press_top',bevel(violet)+place(22,22,84,hammer(steel))+bolts)
  function pistons(i) {
    const travel = Math.round(Math.sin(i*Math.PI/4)*12)
    return bevel(forge)+place(24,24,80,bevel(forge,true))+repeat(2,n=>shift(35+31*n,0,
      plate(steel,1,2,25,22,77)+plate(steel,3,5,26,12,75)+plate(steel,5,6,26,4,74)+
      place(-1,51+(n?-travel:travel),28,bevel(leather)+place(12,12,104,rim(brass))+pin(64,64,4))))
  }
  tile('salvager_piston',bevel(steel)+place(20,20,88,rim(steel))+pin(64,64,4.3))
  tile('salvager_pistons',pistons(0))
  animate('salvager_pistons_on',8,3,pistons)
  animate('salvager_shredders',4,2,shred)
  tile('salvager_top',shred(0))
  tile('salvager_side',frame(steel,leather,place(21,21,86,gear(forge))))
  tile('salvager',frame(leather,steel,place(19,19,90,shred(1))))
  const core = p=>plate(forge,2,0,0,128,128)+repeat(2,n=>place(1+n*40,4,38,rim(brass)+jewel(p)))
  tile('crystalizer_core',core(steel))
  animate('crystalizer_core_on',4,20,i=>core([teal,violet,steel,teal][i]),true)
  animate('crystal',15,10,i=>plate(teal,3,0,0,128,128)+repeat(8,j=>shift(j*16,0,paint(teal,[
    [1,'M0 0H4L3 91 0 110Z'],[4,'M5 0H12L8 80Z'],[2,'M13 0H16V128H11Z'],
    [5,'M5 0H9L6 24Z']
  ])))+repeat(4,j=>shift(0,j*48-50+i*3.2,paint(teal,[
    [5,'M0 19L84 0V9L0 27Z M0 33L75 15 19 32Z']
  ]))),true)
  tile('recrystallizer_side',frame(brass,teal,ribs(steel,teal)))
  tile('recrystallizer_top',frame(teal,steel,place(18,18,92,rim(steel)+jewel(steel))))
  tile('recrystallizer_top_on',frame(teal,brass,place(18,18,92,rim(brass)+jewel(teal))))
  const wheels=production?group('rotate(40 64 64)',production.meshed(steel,64,64,46,0,brass)):
    rotor(19,22,0,steel)+rotor(60,56,15,brass)
  tile('refabricator',frame(wood,teal,wheels))
  const tread = i=>plate(wood,1,0,0,128,128)+repeat(10,j=>shift(0,j*16-16+i,paint(wood,[
    [2,'M0 1H128V14H0Z'],[4,'M0 2H128V5H0Z'],[3,'M0 5H128L0 12Z']
  ])))
  tile('belt',tread(0))
  animate('belt_on',16,2,tread)
  tile('cloth',plate(violet,2,0,0,128,128)+repeat(2,n=>shift(64*n,0,paint(violet,[
    [3,'M3 0H59L54 128H4Z'],[4,'M5 0H14L7 114Z M49 0H54L51 96Z'],
    [5,'M9 37L31 10 54 35 31 60Z'],[2,'M16 36L31 18 47 35 31 51Z'],
    [1,'M14 95L29 78 39 89 43 85 46 93 29 109Z']
  ]))))
  const star = p=>paint(p,[
    [3,'M64 15L75 48 115 64 79 75 64 111 51 75 13 64 51 51Z',4],
    [5,'M64 22L64 64H22L53 54Z'],[1,'M64 64H106L77 73 64 103Z']
  ])
  tile('small',bevel(forge)+place(8,8,112,rim(brass))+star(teal))
  tile('starlight_charger',frame(brass,forge,star(violet)))
  tile('paint_mixer',frame(steel,forge,repeat(4,i=>group('rotate('+90*i+' 64 64)',
    paint([teal,amber,leather,violet][i],[
      [3,'M63 25L82 28 96 43 98 57 81 51 67 56 60 46Z',3],[5,'M65 28L79 31 88 40 71 35Z'],
      [1,'M65 47L76 41 93 49 79 48 67 54Z']
    ])))+pin(64,64,1.7)))
  tile('stone_anvil',plate(forge,2,0,0,128,128)+place(0,0,112,bevel(forge))+paint(forge,[
    [3,'M6 13L32 4 87 5 72 12 17 19Z'],[1,'M102 79L77 89 104 87Z M42 56L71 35 59 51Z'],
    [4,'M34 53L65 27 53 41Z M83 30L63 51 76 31Z']
  ]))
  tile('stone_torch',paint(steel,[
    [1,'M56 48H72V128H56Z'],[2,'M57 50H69V128H57Z'],[4,'M57 67H61V124H57Z'],
    [1,'M57 95L64 88 60 96 69 93 57 102Z']
  ])+paint(amber,[
    [2,'M56 48H72V69H56Z'],[4,'M57 48H71V61H57Z'],[5,'M59 48H66L61 60Z'],[1,'M56 67H72V70H56Z']
  ]))
  return result
}
