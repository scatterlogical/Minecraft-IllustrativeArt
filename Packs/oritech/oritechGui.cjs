module.exports=kit=>{
  const {p,g,iron,aqua,lime,hot,grape,azure,coal,pale,box,full,rot,shift,fit,many,field,border,plate,
    screws,lens,gear,bolt,steel,brass,teal,violet,amber,leaf,cloth,pin,place,stroke,inked,alpha}=kit
  const arrow=m=>p(m,[
    [3,'M6 43H71V12L123 64 71 116V85H6Z',7],[2,'M10 78L84 66 112 62 75 104 74 82H10Z'],
    [5,'M10 48H76V22L100 49 83 40V56L10 52Z']
  ])
  const pair=half=>half+g('translate(128 0) scale(-1 1)',half)
  const badge=(m,a,b,c)=>p(m,[[3,a,7],[1,b],[5,c]])
  const glyphs={
    armor:badge(steel,'M11 25L64 8 117 25 110 78 64 120 18 78Z','M64 22L105 34 98 71 64 105Z',
      'M18 29L64 13 93 25 63 22 29 36 25 70Z'),
    attackdamage:badge(hot,'M9 105L79 34 100 14 122 8 116 39 82 72 65 75 20 120Z',
      'M18 111L116 16 110 36 80 66 64 70 21 114Z','M39 81L103 16 113 14 70 56Z')+
      p(brass,[[4,'M12 67L24 57 70 103 57 116Z',6]]),
    autofeeder:badge(amber,'M11 42L36 14 91 12 118 41 109 69 91 77 86 114 36 114 28 78 12 69Z',
      'M43 92L85 61 107 36 111 62 86 70 81 108H43Z','M18 45L40 19H91L42 30 23 63Z')+
      place(30,31,68,bolt),
    blockreach:place(4,24,78,plate(brass))+fit(51,31,76,65,arrow(aqua)),
    cloak:badge(grape,'M6 111L26 34 62 8 98 32 120 108 64 84Z','M62 27L94 61 88 82 64 75 37 88 31 62Z',
      'M16 93L32 35 63 14 39 43Z')+p(aqua,[[5,'M42 54L57 58 56 67 45 63Z M70 58L86 54 79 64 70 67Z']]),
    exoskeleton:pair(p(steel,[[3,'M59 44L37 21H15L5 50 26 59 28 95 60 114Z',6],
      [5,'M12 46L19 26H34L45 38 24 33Z'],[1,'M32 62L52 72V102L34 91Z']]))+place(32,32,64,lens(aqua)),
    flight:pair(p(aqua,[[4,'M54 51L7 13 10 59 25 55 19 76 38 74 31 95 55 109Z',6],
      [2,'M17 31L50 59V71Z M31 64L50 79V90Z M42 85L51 94V104Z']])),
    gravity:rot(90,place(15,-8,98,arrow(grape)))+p(steel,[[2,'M10 100H118V119H10Z',6],[5,'M15 105H111V110H15Z']]),
    hpboost:badge(hot,'M8 33L27 12H48L64 28 81 12H101L120 33V60L64 116 8 60Z',
      'M15 60L59 78 113 37V58L64 109Z','M14 35L29 17H44L28 26 20 52Z M78 24L88 16H98Z'),
    luck:many(4,i=>rot(i*90,p(lime,[[3,'M64 61L36 25 46 7 63 14 81 7 93 28Z',5],
      [5,'M61 48L42 25 48 12Z']]))),
    magnet:rot(35,p(hot,[[3,'M15 18H45V73L63 88 83 73V18H113V80L83 113H44L15 80Z',7],
      [1,'M23 67L49 96 83 97 106 68V78L80 107H46L23 78Z']])+pair(p(steel,[[5,'M15 9H45V45H15Z',6]]))),
    miningspeed:p(brass,[[3,'M10 101L90 24 106 44 26 118Z',7],[5,'M17 101L88 33 44 83Z']])+
      badge(steel,'M19 12L66 15 98 37 118 63 121 106 89 66 69 44Z',
        'M54 26L95 49 115 91 88 60 68 39Z','M35 17L66 20 97 43 69 29Z'),
    nightvision:badge(lime,'M5 64L32 34 64 21 96 34 123 64 96 93 64 106 32 93Z',
      'M19 70L66 83 111 63 93 87 64 100 35 87Z','M17 58L36 38 64 26 87 37 58 34Z')+
      place(24,24,80,lens(iron))+place(39,39,50,lens(lime)),
    orefinder:p(steel,[[2,'M66 82L83 65 120 103 103 120Z',8]])+place(-3,-3,108,lens(iron))+
      p(aqua,[[4,'M25 52L43 26 71 31 74 56 51 78Z',5],[2,'M31 54L56 48 69 35 70 55 51 72Z']]),
    portal:many(5,i=>rot(72*i,p(grape,[[3,'M35 53L2 65 21 24 71 8 39 31Z',4],
      [5,'M11 54L23 26 55 15 30 28Z']]))),
    speedboost:many(2,i=>shift(i*47,0,p(amber,[[4,'M9 15H40L73 64 40 113H9L42 64Z',6],
      [2,'M47 64H68L38 107H20Z']]))),
    stepassist:p(steel,[[2,'M10 88H54V52H94V18H118V118H10Z',6],[5,'M15 92H60V57H99V23H107V65H68V101H15Z']])+
      place(1,2,69,rot(-45,arrow(lime))),
    waterbreath:badge(azure,'M13 70L64 7 115 70V95L93 117H33L13 95Z','M19 83L52 100 108 67V91L90 111H37Z',
      'M20 73L57 24 39 66 25 85Z')+place(66,7,55,lens(aqua))
  }
  glyphs.weaponreach=place(2,10,96,glyphs.attackdamage)+place(52,46,76,arrow(amber))
  glyphs.farblockreach=place(0,4,99,glyphs.blockreach)+fit(79,30,49,50,arrow(lime))
  const stature=place(41,0,46,lens(brass))+p(steel,[[3,'M12 42H116V62H89V119H68V83H60V119H39V62H12Z',6]])
  glyphs.giant=place(19,1,127,stature)+fit(0,6,37,92,rot(-90,arrow(lime)))
  glyphs.dwarf=place(31,46,79,stature)+fit(0,8,39,89,rot(90,arrow(amber)))
  function augment(n){
    if(n.startsWith('background_')){
      const m={installed:teal,pending:amber,open:iron,completed:lime}[n.slice(11)]
      return plate(m)+place(12,12,104,plate(iron,true))+screws
    }
    const base=n.startsWith('hpboost')?'hpboost':n.replace(/^(super|ultimate|better)/,'')
    if(base===n)return glyphs[n]
    const tier=n.includes('ultimate')?3:n.includes('ultra')?2:1
    const emblem=p([iron,brass,aqua,grape][tier],[
      [4,'M4 64L64 9 124 64V116L64 68 4 116Z',10],[5,'M14 67L65 19 103 58 64 37Z']
    ])
    return place(0,5,108,glyphs[base])+many(tier,i=>place(79,77-i*32,46,emblem))
  }
  const portal=full(grape,0)+many(12,i=>rot(30*i,p(grape,[
    [2+i%2,'M20 18L59 -23 77 -17 31 20 18 67Z'],[4,'M30 15L58 -9 35 17 20 53Z']
  ])))+place(22,22,84,glyphs.portal)
  function panel(name){
    const m=name.includes('dark')?coal:name.includes('orange')?amber:steel
    return (name.includes('hover')?full(m,4):field(m))+border(m,name.endsWith('pressed'))
  }
  const base=(w,h)=>box(iron,0,0,0,w,h)+box(steel,4,4,4,w-8,h-8)+box(steel,2,10,10,w-14,h-14)+
    box(steel,3,12,12,w-24,h-24)+box(steel,4,13,13,w-26,h-28)+
    many(4,i=>pin(i%2?w-11:11,i>1?h-11:11,1.15))
  const dial=n=>many(12,i=>rot(i*30,place(5*n,5*n,128-n*10,p(i%3===0?amber:aqua,[
    [3,'M53 5H75L72 13H55Z',2],[5,'M55 7H71L56 9Z']
  ]))))
  const machine=m=>{
    // Each fuel has 24-pixel full and depleted bars. A transparent tank sits beside both.
    const bar=(material,level)=>box(material,0,0,0,96,384)+box(material,1,5,0,86,384)+
      box(material,level,11,0,74,384)+box(material,level+1,17,0,16,384)+
      many(16,j=>box(material,level+1,36,24*j+4,44,16))
    const tank=box(iron,1,192,0,4,200)+box(steel,5,244,0,4,200)+box(iron,1,196,0,48,4)+
      box(steel,5,196,196,48,4)+many(7,j=>box(iron,1,196,24+24*j,j===3?23:11,4)+
        box(iron,1,j===3?222:233,24+24*j,j===3?22:11,4))
    return bar(m,3)+shift(96,0,bar(m,1))+tank+box(steel,4,248,0,144,200)
  }
  return path=>{
    const n=path.split('/').pop()
    const draw=(body,w=16,h=w)=>({body:fit(0,0,w*4,h*4,body),w:w*4,h:h*4})
    if(path.startsWith('gui/augment'))return draw(augment(n),n.startsWith('background')?16:24)
    if(path.startsWith('gui/bedrock'))return draw(panel(n))
    if(n==='portal'||n==='portal_background')return draw(n==='portal'?glyphs.portal:portal,n==='portal'?32:128)
    if(n==='center')return draw(lens(iron)+place(28,28,72,lens(aqua)),64)
    if(n.startsWith('ring_'))return draw(dial(6-Number(n.at(-1))),64)
    if(n.startsWith('arrow_'))return draw(arrow(n.endsWith('full')?lime:iron),29,16)
    if(n.startsWith('machine_gui_components'))return {body:machine(n.endsWith('souls')?grape:hot),w:392,h:384}
    if(n.startsWith('gui_base')){
      const h=n.endsWith('tall')?744:664
      const slots=many(36,i=>{
        const x=4*(7+i%9*18),y=h-4*(i<27?83-18*Math.floor(i/9):25)
        return box(steel,5,x,y,72,72)+box(iron,1,x,y,68,68)+box(iron,3,x+4,y+4,64,64)
      })
      return {body:base(704,h)+slots,w:704,h}
    }
    if(n==='book_slot_background')return draw(alpha(.55,pair(p(iron,[[2,'M61 33L11 14V92L61 110Z',5],
      [4,'M17 24L55 37V49L17 36Z']]))))
    if(n==='itemslot')return draw(full(iron,3)+border(steel,true),18)
    if(n==='designator_arrow')return draw(rot(90,arrow(amber)),18,40)
    if(n==='bucket_indicator')return draw(place(6,2,89,p(steel,[[3,'M10 35H118L99 110H27Z',6],
      [5,'M20 44H38L47 97H33Z']]))+place(69,32,57,arrow(azure)),27,18)
    if(n.startsWith('laser_recipe_background')){
      const side=n.endsWith('jei')?80:256
      return draw(alpha(.39,dial(0)+dial(4)+many(4,i=>rot(i*90,box(iron,2,62,7,4,28)))),side)
    }
    if(n==='particle_background_arrow')return draw(rot(90,arrow(iron)),24,30)
    if(n==='particle_recipe_overlay')return draw(alpha(.67,dial(0)+place(30,30,68,glyphs.portal)),36,24)
    if(n==='tank_arrows')return draw(fit(0,0,128,59,rot(-90,arrow(aqua)))+
      fit(0,67,128,59,rot(90,arrow(steel))),7,17)
    if(n.startsWith('toggle')){
      const on=n.startsWith('toggle_on')
      return draw(full(on?teal:iron,n.endsWith('hover')?4:2)+border(iron,true)+
        fit(on?61:6,8,61,112,plate(n.endsWith('hover')?brass:steel)),30,16)
    }
    throw Error('Unknown GUI '+n)
  }
}
