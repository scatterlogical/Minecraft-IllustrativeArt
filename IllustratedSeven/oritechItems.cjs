module.exports=({p,g,iron,aqua,lime,hot,grape,azure,coal,pale,hue,box,rot,shift,fit,many,plate,lens,gear,
  bolt,steel,brass,grey,wood,leather,teal,violet,amber,leaf,cloth,linen,pin,place,stroke,inked,sawBlade})=>{
  const bar=m=>p(m,[
    [3,'M5 72L15 54 80 23 110 32 123 59 119 69 49 105 7 90Z',4],
    [1,'M51 76L108 35 120 59 117 67 50 102Z'],[2,'M9 76L52 90 49 103 8 88Z'],
    [4,'M18 54L78 25 105 33 48 68Z M65 71L94 50 83 68 57 84Z'],
    [5,'M17 55L80 25 97 31 76 30 29 54 47 69Z M49 71L63 65 53 81Z'],
    [2,'M53 47L71 37 85 40 67 51Z'],[4,'M59 46L72 39 79 41 66 49Z']
  ])
  const chunk=m=>p(m,[
    [3,'M11 63L35 25 71 15 111 34 117 73 89 110 42 105 19 89Z',5],
    [1,'M16 70L48 84 82 61 108 40 114 72 88 107 43 103Z'],
    [4,'M16 61L36 27 72 18 99 31 56 36 45 62Z'],[2,'M70 44L104 36 58 76Z M54 99L82 78 105 70 86 99Z'],
    [5,'M26 52L38 29 65 22 50 30Z M81 87L99 73 87 88Z']
  ])
  const dust=m=>p(m,[
    [3,'M6 85L24 67 36 70 47 48 70 33 86 47 90 62 105 66 121 92 77 102 56 98 36 106 10 98Z',4],
    [2,'M15 94L48 78 57 81 63 70 85 49 90 67 102 70 118 90 78 100 54 96 36 104Z'],
    [1,'M41 98L67 83 71 86 103 78 117 90 75 100 56 96Z'],
    [4,'M12 85L24 70 37 73 50 50 69 36 77 44 61 47 44 73Z M67 70L76 54 79 66Z'],
    [5,'M45 62L50 50 68 38 59 49Z'],[3,'M22 48L30 43 37 51 32 56Z M88 114L98 104 109 111 105 118Z',3]
  ])
  const shard=m=>p(m,[
    [3,'M20 87L37 37 96 6 109 52 75 107 39 121Z',4],
    [1,'M47 114L94 14 107 51 73 105Z'],[2,'M61 97L96 49 89 76 71 103Z'],
    [4,'M24 86L39 39 90 12 64 44Z'],[5,'M26 83L39 40 74 22 47 43Z M39 104L59 67 51 91Z']
  ])
  const gleam=(x,y,w)=>place(x-w/2,y-w/2,w,p(pale,[
    [5,'M64 1L78 49 127 64 80 77 64 127 49 79 1 64 47 49Z',6]
  ]))
  const pipe=m=>p(m,[
    [3,'M10 96L95 9 112 11 121 27 34 119 16 115Z',4],
    [1,'M20 112L112 15 119 26 33 117Z'],[5,'M13 96L95 11 105 12 17 103Z']
  ])
  const wire=m=>many(5,i=>shift(14*i,-14*i,rot(-4,p(m,[
    [3,'M12 82L26 69 44 78 57 101 43 114 31 108Z',3],
    [1,'M37 91L53 99 42 112 38 105Z'],[5,'M15 82L26 72 37 78 27 78Z']
  ]))))
  const cell=(m,charge)=>p(iron,[
    [2,'M29 24L47 13H84L99 23V103L84 117H45L29 104Z',4],
    [1,'M81 20L96 26V102L81 113Z'],[4,'M31 26L47 16H78L53 22 37 32 34 94Z'],
    [0,'M43 37L78 37 82 44V97H44Z']
  ])+box(brass,3,48,7,32,9)+many(charge,i=>box(m,3,48,82-i*14,29,10)+box(m,5,49,83-i*14,14,3))+
    place(36,15,55,bolt)
  const bucket=m=>p(steel,[
    [3,'M10 35L32 18H95L119 35 105 102 84 115H40L22 103Z',4],
    [1,'M14 43L34 57H91L115 42 103 100 83 113H41L24 101Z'],
    [3,'M23 58L39 65H89L83 106H44L30 97Z'],
    [4,'M23 58L33 64 43 105 31 97Z M53 67H63L58 92Z'],
    [5,'M14 35L33 21H89L36 26Z M16 40L40 51H88L76 55H35Z']
  ])+p(m,[[3,'M20 36L38 25H92L108 36 90 48H39Z',3],[5,'M26 36L40 27H66L45 31Z']])+place(44,63,40,lens(m))
  const pcb=(m,i)=>many(4,j=>rot(j*90,many(3,k=>box(brass,3,37+23*k,4,11,20))))+
    place(15,15,98,plate(m))+many(4,j=>rot(j*90,box(brass,4,27,24,32,5)+pin(28,30,.8)))+
    place(29,29,70,plate(iron))+place(33,33,62,lens(i%2?teal:aqua))
  const wings=p(steel,[
    [3,'M9 22L48 33 65 54 89 32 119 23 105 92 79 78 66 102 40 91 22 101Z',4],
    [1,'M13 28L40 53 62 87 25 93Z M70 71L114 33 102 87Z'],
    [4,'M23 35L52 43 59 63Z M79 54L111 30 90 48Z']
  ])
  const jet=fit(3,18,59,107,cell(amber,4))+fit(66,18,59,107,cell(amber,4))+place(30,15,68,gear(steel))
  const helmet=p(iron,[
    [3,'M9 71L16 36 44 15H88L113 38 119 87 96 114 78 99 70 82H44L31 101 15 94Z',5],
    [1,'M84 18L110 40 116 86 97 110 91 65Z'],
    [4,'M19 37L44 18H80L58 23 19 51Z M33 43L53 26H67L48 43Z']
  ])+p(teal,[[3,'M13 58L82 50 85 70 19 81Z',4],[5,'M18 59L54 55 40 61 17 65Z']])+pin(100,67,1.55)
  const chest=p(iron,[
    [3,'M7 27L35 11 56 33H73L97 12 121 26 114 57 98 60 98 110 63 120 30 107 32 62 10 56Z',4],
    [1,'M33 61L60 80 95 63 95 105 64 117 34 104Z'],
    [4,'M10 30L36 15 44 25 25 27 12 39Z M85 32L98 15 116 27 99 23Z']
  ])+place(35,32,58,gear(brass))+place(46,43,36,lens(teal))
  const leg=p(iron,[
    [3,'M23 13H104L113 109 79 116 62 54 45 116 15 108Z',4],
    [1,'M25 28L102 31 109 108 95 111 84 45 51 42 33 110 17 106Z'],
    [4,'M24 15H86L30 23 25 64Z']
  ])+pin(67,28,1.8)+place(14,65,36,lens(steel))+place(77,65,36,lens(steel))
  const boot=p(iron,[
    [3,'M40 28L110 19 116 106 34 117 8 106 14 77 42 67Z',5],
    [1,'M16 93L79 98 109 77 113 105 34 114 11 104Z'],[4,'M43 31L97 23 49 40 43 70 18 79 29 81 16 85Z']
  ])+place(49,41,43,lens(brass))
  const banana=p(amber,[
    [4,'M8 77L37 84 72 69 94 31 92 9 103 7 121 51 109 86 82 106 41 112 12 92Z',4],
    [2,'M20 95L56 104 101 78 116 43 119 56 107 84 80 104 46 110Z'],[5,'M18 82L43 84 78 64 93 39 78 75 46 91Z']
  ])
  function item(name,i){
    const m=hue(name)
    if(name.startsWith('small_'))return place(16,16,96,item(name.slice(6),i))
    if(name.endsWith('_bucket')){
      const liquids={biofuel:leaf,diesel:amber,fuel:brass,heavy_oil:coal,mineral_slurry:steel,naphtha:linen,oil:iron,
        sheol_fire:hot,silicon_wash:cloth,steam:pale,strange_matter:grape,sulfuric_acid:lime}
      return bucket(liquids[name.slice(6,-7)]||m)+(name.includes('molten_')?place(38,53,51,bolt):'')
    }
    if(name.endsWith('_ingot'))return bar(m)
    if(name.endsWith('_dust'))return dust(name==='iron_dust'?grey:m)
    if(name.endsWith('_nugget'))return place(23,22,82,chunk(m))
    if(name.endsWith('_gem'))return shard(m)+(i?gleam(86,36,10+i*7):'')
    if(name==='raw_biopolymer')return place(1,21,101,chunk(linen))+place(51,2,74,chunk(leaf))
    if(name.startsWith('raw_'))return chunk(coal)+place(8,23,75,chunk(m))+place(46,5,76,chunk(m))
    if(name.endsWith('_clump'))return place(4,7,86,chunk(m))+place(42,38,81,chunk(m))+place(19,77,49,chunk(m))
    if(name.endsWith('_pellet'))return rot(-15,place(9,6,110,lens(m)))+gleam(47,40,15+i*4)
    if(name.endsWith('_paint')||name==='weed_killer'){
      const ink=name==='weed_killer'?lime:m
      const brush=p(wood,[[3,'M44 80L66 33 88 41 62 91Z',5],[5,'M52 76L68 37 75 39Z']])+
        p(steel,[[2,'M61 42L70 20 103 35 92 56Z',5],[4,'M65 40L73 24 87 31 80 47Z']])+
        p(ink,[[3,'M69 23L77 4 112 18 103 39 88 34 81 38 78 29Z',5],
          [5,'M74 20L79 8 101 17 82 15 78 23Z'],[1,'M92 27L108 20 102 35Z']])
      const poison=p(lime,[[4,'M18 34L29 15H99L111 44 91 66 83 110H38L32 70 21 68Z',9]])+
        p(iron,[[1,'M31 41L58 48 46 67 31 56Z M71 47L96 42 91 59 78 66Z M56 95L66 75 75 95Z']])
      return fit(9,39,104,88,bucket(ink))+brush+
        (name==='weed_killer'?place(39,76,38,poison):'')+(i?gleam(105,52,23):'')
    }
    if(name==='jetpack'||name==='exo_jetpack')return name==='jetpack'?jet:inked(jet,iron)+place(42,47,44,lens(aqua))
    if(name.includes('elytra'))return wings+place(22,24,85,item(name.includes('exo')?'exo_jetpack':'jetpack',0))
    if(name==='exo_helmet')return helmet
    if(name==='exo_chestplate')return chest
    if(name==='exo_leggings')return leg
    if(name==='exo_boots')return fit(1,5,68,102,boot)+fit(51,26,75,101,boot)
    if(name==='banana')return banana
    if(name.endsWith('battery'))return name==='basic_battery'?cell(leaf,2):cell(aqua,4)
    if(name==='magnetic_coil'||name==='insulated_wire'||name==='superconductor'||name==='hyper_tensile_filament'){
      const coil={magnetic_coil:wood,insulated_wire:iron,superconductor:aqua,hyper_tensile_filament:violet}
      return pipe(brass)+wire(coil[name])+(i?gleam(32+i*7,93-i*7,30):'')
    }
    if(name==='motor')return rot(39,p(steel,[
      [3,'M52 5H75V28H94L109 45V92L95 106H30L19 91V45L32 28H52Z',5],
      [1,'M75 31H90L105 48V90L93 103H81Z'],[4,'M23 46L35 32H64L38 45V91H23Z'],
      [5,'M26 45L37 34 49 35 32 50Z M55 8H65V27H55Z']
    ])+many(3,j=>box(coal,1,76,50+j*13,24,8))+place(19,36,65,lens(wood))+pin(51,69,1.5))
    if(name==='ion_thruster')return rot(39,p(iron,[
      [2,'M40 12H90L100 39 87 76 108 97H22L42 76 29 40Z',6],
      [4,'M34 41L42 16H55L51 41 58 71 45 71Z'],[1,'M74 16H87L96 38 84 70H74Z']
    ])+p(aqua,[[4,'M36 93L51 116 56 107 65 126 91 94Z',3],[5,'M50 96L62 113 76 96Z']])+
      many(3,j=>fit(27+4*j,32+14*j,76-8*j,14,plate(aqua)))+fit(23,81,82,16,plate(brass)))
    if(name==='chainsaw')return sawBlade(steel)+place(1,55,68,plate(amber))+place(7,60,57,gear(iron))
    if(name==='hand_drill')return rot(45,p(iron,[
      [3,'M39 67L64 66 61 111 31 111Z',6],[1,'M36 104L52 91 40 81 36 88Z']
    ])+fit(19,44,87,41,plate(amber))+box(iron,2,52,34,26,13))+p(steel,[
      [3,'M49 57L119 9 80 83Z',4],[1,'M116 14L77 79 65 66Z'],[5,'M63 53L111 17 87 42Z'],
      [1,'M62 52L92 46 90 52 69 58Z M83 38L105 32 102 37 91 41Z']
    ])+place(35,57,39,lens(steel))
    if(name==='electric_mace')return pipe(iron)+place(39,0,89,gear(steel))+place(60,21,46,lens(aqua))
    if(name==='wrench')return pipe(steel)+p(steel,[
      [3,'M52 56L63 20 87 6 103 8 80 32 96 48 120 25 119 53 100 69 75 77Z',4],
      [1,'M72 61L99 57 118 34 116 51 96 68 78 74Z'],[5,'M57 54L66 22 91 10 71 26Z']
    ])+pin(28,100,1)
    if(name==='target_designator')return place(17,12,93,plate(iron))+place(23,19,81,lens(hot))+
      box(pale,4,59,22,6,69)+box(pale,4,30,54,69,6)
    if(name==='silicon_wafer'||name==='enderic_lens')return lens(name==='silicon_wafer'?azure:grape)
    if(name==='enderic_compound')return chunk(violet)+place(37,35,70,lens(teal))
    if(name==='silicon')return chunk(iron)
    if(name==='plastic_sheet'||name==='reinforced_carbon_sheet')return fit(7,31,100,83,plate(iron))+
      fit(19,12,102,91,plate(name.startsWith('plastic')?pale:coal))
    if(name==='carbon_fibre_strands')return many(4,k=>shift(7*k,6*k,place(2,4,99,pipe(coal))))
    if(name==='polymer_resin')return chunk(linen)+place(7,62,58,chunk(amber))+place(51,77,50,chunk(brass))
    if(name==='biomass'||name==='solid_biofuel'||name==='packed_wheat')return name==='biomass'?chunk(leaf):
      place(8,10,110,plate(name==='packed_wheat'?linen:leaf))+box(wood,2,12,51,105,23)+pin(63,62,1.67)
    if(name==='wither_crop_block')return p(leaf,[
      [3,'M36 117L64 49 75 55 62 92 46 120Z',5],[4,'M43 112L61 71 56 97Z']
    ])+p(violet,[[2,'M49 87L23 78 7 43 38 54Z M51 97L83 80 119 79 93 101Z',4],
      [4,'M42 80L15 51 34 56Z M65 96L85 83 111 83Z']])+
      place(34,-3,85,lens(coal))+place(52,12,50,lens(violet))
    if(name==='clay_catalyst_beads')return many(5,k=>rot(72*k,place(38,3,49,lens(wood))))
    if(name==='oritech_guide')return place(14,16,100,plate(steel))+place(10,8,100,plate(leather))+
      box(brass,3,25,10,8,97)+place(37,31,57,gear(brass))
    if(name==='fluxite'||name==='overcharged_crystal')return shard(name==='fluxite'?violet:aqua)+
      (name==='fluxite'?'':gleam(85,36,22+4*i)+gleam(39,84,28-i))
    if(name==='dubios_container')return cell(grape,2)+place(35,20,64,lens(grape))+gleam(60,49,15+i*3)
    if(name==='flux_gate')return gear(iron)+place(28,28,72,lens(grape))
    if(name==='heisenberg_compensator')return rot(i*22.5,gear(violet))+place(32,32,64,lens(brass))
    if(name==='processing_unit')return pcb(leaf,i)
    if(name==='super_ai_chip')return pcb(violet,i)+gleam(36+i*6,44,24)
    if(name==='advanced_computing_engine')return pcb(iron,i)+place(27,27,74,gear(brass))
    if(name==='unholy_intelligence')return pcb(coal,i)+place(32,31,65,lens(i?hot:leather))
    throw Error('No item design for '+name)
  }
  return item
}
