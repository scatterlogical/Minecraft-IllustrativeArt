// Flight hardware and courier's kit. The common panels, fasteners and instrument faces
// stay in the same coordinate system even on machines assembled from several sprites.
module.exports=(kit,paths)=>{
  const {g,p,at,fit,turn,box,rect,times,plate,panel,disc,glass,bolts,cog,star,slats,fixed,anim,steel,soot,
    copper,brass,volt,leaf,violet,teal,wood,leather,linen,amber,pin,stroke,alpha,clip,grey,inked,cloth,fire}=
    require('./create-kit.cjs')(kit)
  const {ramp}=require('./fittings.cjs')(kit)
  const items={}
  const ash=ramp('777468'),coral=ramp('c93636'),sky=ramp('5395bc')
  const colors={black:'292437',white:'e6e4d7',red:'cf4340',yellow:'f7c84c',orange:'de6b28',brown:'834525',
    blue:'3955a8',light_blue:'56b9d6',purple:'7b43b0',cyan:'228b92',gray:'605f67',light_gray:'afaba7',
    green:'487439',lime:'87be38',pink:'e88aa0',magenta:'b44194'}
  const scope=(m=teal)=>disc(steel,64,64,59)+disc(soot,64,64,51)+glass(m,40)+
    times(4,i=>turn(90*i,box(brass,4,61,8,6,23)))
  const power = (m,x,y,r)=>disc(soot,x,y,r+3)+disc(m,x,y,r)
  const surface=(m=steel,trim=brass)=>panel(m)+bolts(trim,12,6)
  const rail=m=>plate(m,0,0,128,27,5)+times(4,j=>pin(13+j*34,13,.85))
  const drum=(m=steel)=>panel(m)+times(2,j=>turn(j*180,rail(soot)))+
    times(6,i=>plate(m,i*21,30,20,68,4))
  const dial=plate(soot)+plate(linen,8,8,112,112)+times(11,j=>turn((j-5)*9,
    box(j>7?leather:soot,1,61,18,6,j%2?11:20),64,86))+disc(soot,64,91,15)+pin(64,91,1.2)
  const needle=p(leather,[[3,'M61 13L68 13 72 96 57 96Z',3],[5,'M63 16L66 18 64 74Z']])+pin(64,99,1.6)
  const pipe=(m=steel)=>plate(m,0,0,128,128)+box(m,1,0,88,128,34)+box(m,5,0,17,128,12)+
    plate(brass,18,0,21,128,4)+plate(brass,99,0,22,128,4)
  const wires = times(4,i=>at(0,i*32,fit(0,0,128,32,pipe([leather,teal,amber,soot][i]))))
  const rotors=(m,n)=>times(n,i=>turn(i*360/n,p(m,[
    [3,'M49 62L28 28 33 12 52 4 71 12 68 60Z',3.2],[1,'M31 29L62 20 68 13 64 54 58 64Z'],
    [4,'M32 26L35 14 50 7 63 11 46 14Z']
  ])))+disc(soot,64,64,21)+pin(64,64,2)
  const stand = panel(ash)+disc(soot,64,64,58)+disc(steel,64,64,48)+disc(soot,64,64,27)+bolts()
  const fuel=m=>p(m,[
    [3,'M7 73L32 27 61 15 95 19 119 54 112 82 78 111 34 106Z',5],
    [1,'M11 74L43 80 71 68 113 43 110 81 76 108 36 104Z'],
    [2,'M43 78L59 24 73 36 91 25 106 41 70 62Z M58 87L90 75 77 93Z'],
    [4,'M15 65L34 29 62 18 77 20 41 40 35 55Z M72 57L85 28 95 32Z'],
    [5,'M37 31L60 21 34 43Z']
  ])
  const goggles=plate(leather,4,52,120,30,6)+
    times(2,i=>at(i*61,0,disc(brass,33,64,31)+glass(teal,18,33,64)))
  const page=(m,clipBoard=false)=>plate(m,20,12,88,107)+plate(linen,27,18,74,92)+
    times(5,i=>box(soot,2,39,37+i*12,[45,52,35,41,49][i],4))+
    (clipBoard?plate(steel,43,6,43,22,5)+pin(64,12,1):disc(leather,90,91,22)+star(brass,90,91,13))
  const glyph=(d,m=brass,w=9)=>stroke(d,m[0],w+5)+stroke(d,m[4],w)
  const globe=disc(teal,64,64,49)+stroke('M21 55H108 M22 80H105 M64 19L43 46V77L64 109 85 80V48Z',brass[4],5)
  const compass=scope()+p(leather,[[3,'M46 68L89 29 78 64 38 100Z',3],[5,'M52 68L83 38 64 65Z']])+pin(64,64,1)
  const cross=glyph('M34 64H94 M64 34V94')
  const controller=(m,i=0)=>surface(m)+plate(soot,9,12,110,53)+fit(16,18,92,38,slats(steel,4))+
    glass(volt,7+i,22,81)+glass(coral,9,48,82)+disc(brass,90,89,25)+box(soot,0,86,68,8,23)
  const tablet=(m=teal)=>plate(soot,16,5,96,118)+plate(steel,21,9,86,110)+plate(m,26,16,76,78)
  const arrow=glyph('M17 64H107 M79 34L109 64 79 94',brass,11)
  const signal=times(3,i=>stroke('M'+(20+i*15)+' '+(46+i*16)+'L64 '+(22+i*18)+' '+
    (108-i*15)+' '+(46+i*16),volt[4],7))+disc(volt,64,92,10)
  const camera=(m,i)=>fit(0,0,104,72,panel(steel)+scope(m)+power(i%6<3?coral:soot,17,18,8))
  const cable=box(soot,1,46,0,36,128)+box(steel,4,52,0,7,128)+box(steel,2,62,0,12,128)
  const itemsByName={
    blackstone_alloy_ingot:p(soot,[
      [3,'M6 70L69 20 109 23 121 60 53 108 10 96Z',4],
      [4,'M10 69L71 23 104 27 46 75Z'],[1,'M47 76L109 28 119 58 52 105Z'],
      [5,'M15 68L72 24 84 25 23 69Z M50 81L90 48 69 70Z']
    ])+stroke('M36 83L42 90 43 84',copper[4],3),
    blackstone_sheet:p(soot,[
      [3,'M6 68L77 17 120 53 54 108Z',5],[4,'M12 67L78 20 98 36 69 30 27 78Z'],
      [1,'M33 87L83 69 117 52 54 105Z'],[5,'M17 68L65 34 36 63Z']
    ]),
    complete_computation_mechanism:turn(-15,plate(soot,9,24,110,81)+plate(copper,15,35,94,62)+
      fit(19,35,64,64,cog(brass,7))+fit(66,15,50,50,cog(steel,6))+glass(volt,9,89,78)),
    incomplete_computation_mechanism:turn(-15,plate(soot,9,24,110,81)+plate(copper,15,35,94,62)+
      fit(19,35,64,64,cog(brass,7))+power(soot,92,49,8)),
    configuration_clipboard:turn(9,page(wood,true)),shipping_manifest:turn(-9,page(steel)),
    shipping_schedule:turn(8,page(teal,true)+pin(85,92,2.9)),solid_fuel:fuel(soot),
    scorching_solid_fuel:fuel(soot)+fit(39,0,86,103,fire(amber,1))+stroke('M30 52L54 73 42 96',amber[4],5),
    thruster_lense:scope(),physics_goggles:goggles,
    physics_staff:p(wood,[[3,'M7 108L83 25 102 43 23 120 9 119Z',4],
      [1,'M12 114L94 34 100 42 23 118Z'],[5,'M11 107L76 38 38 85Z']])+
      fit(46,0,82,82,cog(brass,7))+glass(teal,19,87,41)+pin(21,106,1.1),
    oxidized_creative_blaze_cake:p(teal,[
      [3,'M9 49L47 30 114 36 118 88 72 111 12 98Z',5],[1,'M75 67L114 42 115 87 71 107Z'],
      [5,'M14 70L70 83 111 64 112 72 71 93 14 80Z']
    ])+p(violet,[[3,'M6 34L53 17 117 29 121 49 76 74 56 60 30 69 7 57Z',4],
      [4,'M14 35L47 22 101 31 56 32 50 46Z']])+
      fit(30,4,68,60,fire(teal))+pin(25,49,1)+pin(95,43,1),
    contraption_network_linker:tablet()+fit(28,15,72,72,signal)+pin(64,105,1.2),
    contraption_network_linker_back:panel(steel)+slats(soot,5)+bolts(),
    contraption_network_linker_screen:panel(teal)+signal,
    contraption_network_linker_linked:glass(volt,40),contraption_network_linker_unlinked:glass(coral,40),
    entity_launcher:turn(-35,plate(wood,34,60,24,46)+
      plate(soot,15,38,100,49)+plate(copper,21,44,89,36)+plate(brass,92,33,23,60)+
      plate(steel,8,41,18,46)+disc(soot,52,62,17)+glass(teal,9,52,62))
  }
  function upgrade(id,tier) {
    const m={haunting:teal,smoking:soot,smelting:amber,propulsion:sky}[id]
    const mount=[null,steel,copper,brass,violet][tier]
    const ghost=p(teal,[
      [3,'M12 111L21 50Q32 6 71 11Q105 13 106 59L119 107 89 93 68 114 46 97Z',6],
      [4,'M24 73Q31 14 70 16L93 31Q52 19 43 60Z'],
      [0,'M36 54L55 61 53 79 36 69Z M72 61L94 50 90 73 72 79Z']
    ])
    const jets=p(sky,[[3,'M13 65L63 9 116 65 93 64 110 105 65 75 18 105 38 64Z',5],
      [5,'M23 59L63 15 64 47Z M54 65L39 83 64 66Z'],[1,'M66 20L105 61 65 45Z']])+
      p(amber,[[4,'M50 100L65 83 80 100 65 121Z',4]])
    const motif=id==='propulsion'?jets:id==='haunting'?ghost:id==='smoking'?
      times(3,i=>at(i*28,0,glyph('M33 94Q19 83 33 61T34 18',steel,12))):fire(m,1)
    return plate(mount,12,20,104,91)+plate(soot,20,28,88,74)+fit(25,5,78,82,motif)+
      pin(20,29,.73)+pin(108,29,.73)+times(tier,j=>at(64+(j-(tier-1)/2)*22,98,
        turn(45,plate(brass,-8,-8,16,16,3),0,0)))
  }
  function record(key){
    const m=key.includes('kinetic')?amber:key.includes('twisted')?leather:teal
    const cut=m===amber?'M64 39L86 62 64 87 40 62Z':m===teal?'M39 54H89M41 72H84':'M44 44L79 80M81 45L45 78'
    return disc(soot,64,64,59)+disc(soot,64,64,49)+disc(soot,64,64,39)+disc(m,64,64,29)+
      stroke(cut,m[4],5)+disc(soot,64,64,8)+p(soot,[[5,'M22 36L45 18 58 16 35 43Z M92 91L115 67 107 92Z']])
  }
  const apps={
    app_store:plate(brass,23,41,82,67)+glyph('M43 53V34L64 22 85 34V53',linen)+fit(39,52,50,50,cross),
    block360:globe,gg_auto:cog(brass,8,49)+fit(36,35,56,56,arrow),journey:compass,nfc:signal,
    rdp:plate(steel,16,24,96,71)+plate(teal,22,30,84,59)+plate(steel,48,93,32,14)+fit(31,25,67,67,arrow),
    redstone_link:glyph('M27 90L63 35 94 91Z',coral,9)+disc(coral,64,35,19)+disc(coral,94,91,15)+
      disc(coral,27,90,15),scm:rotors(steel,4),settings:cog(steel,8,52)
  }
  const consoleSheet=require('./create-console.cjs')(kit,{cross,scope,arrow,compass,coral,sky,page,signal})
  const flight=require('./flight.cjs')(kit,coral,sky)
  function gui(id){
    if(id.startsWith('apps/styles/')){
      if(id.endsWith('_map'))return {skip:'Tablet window hit-test colour map must retain exact pixel IDs.'}
      const bg=id.includes('settings')?teal:violet
      return fixed(plate(bg,0,0,256,150)+plate(soot,4,6,248,23,4)+disc(brass,19,17,7)+
        times(3,i=>fit(28+71*i,52,58,58,apps[['settings','app_store','nfc'][i]])),256,150)
    }
    if(id.startsWith('apps/')){
      const symbol=apps[id.slice(5).replace('_disabled','')]
      const body=plate(soot,5,5,118,118,12)+symbol
      return fixed(id.endsWith('_disabled')?alpha(.67,inked(body,grey)):body)
    }
    if(id.startsWith('sprites/banner')){
      const [m,art]=id.endsWith('items')?[copper,star(brass)]:id.endsWith('blocks')?[teal,cog(steel)]:[violet,compass]
      return fixed(plate(m,0,0,648,72)+times(2,i=>fit(10+i*570,8,56,56,art)),648,72)
    }
    if(id==='widgets/text_input_widget')return fixed(plate(steel,0,0,236,76)+plate(soot,8,8,220,60),236,76)
    if(id==='text_input'||id==='worker_area_naming'||id==='aac_display'){
      const w=id==='aac_display'?340:190,h=id==='text_input'?87:w===340?220:123
      return fixed(plate(steel,0,0,w,h,4)+plate(soot,6,6,w-12,h-12,3)+
        times(4,i=>pin(i%2?w-6:6,i>>1?h-6:6,.58)),w,h)
    }
    const sheet=flight(id)||consoleSheet(id)
    if(sheet)return sheet
    return {skip:'Composite GUI '+id+' uses separate control regions and offsets not verified for pre-release 4.'}
  }
  function puff(n,m,wide=false){
    const r=wide?1:.49+.045*n
    const fog=p(m,[
      [2,'M15 88Q-5 59 21 50Q9 29 31 24L48 25Q57 3 80 14L94 34Q119 36 114 61Q132 83 106 97'+
        'Q95 118 67 109Q34 127 15 88Z'],
      [3,'M13 75Q4 61 25 52L36 61Q24 34 49 33Q62 10 80 23L92 41Q108 35 110 57Q117 82 93 84'+
        'L85 78Q67 111 43 85Q22 92 13 75Z'],
      [4,'M29 48Q30 28 48 31Q57 11 75 21L85 34Q63 27 56 47Q39 39 29 48Z M16 63L28 55 34 68Z'],
      [5,'M50 35Q59 14 76 25L63 26Z']
    ])
    return alpha(.92-.046*n,fit(64-64*r,64-64*r,128*r,128*r,turn(12*n,fog)+
      disc(m,18,101,5)+disc(m,114,26,4)))
  }
  function produce(key){
    const [domain,...parts]=key.split('/'),id=parts.join('/'),name=parts.at(-1)
    const on=/_powered$|_on$/.test(name),lamp=on?coral:soot
    const pad=(art,w=128,h=128,x=0,y=0)=>fixed(fit(x,y,w,h,art))
    if(name.startsWith('music_disc_'))return fixed(record(name))
    if(domain==='gui')return gui(id)
    if(domain==='particle'){
      const n=+(name.match(/\d+$/)||[0])[0]
      return fixed(puff(n,name.includes('smoke')?ash:grey,name==='colored_cloud'||name==='rcs_steam'))
    }
    if(domain==='models'){
      if(parts[0]==='entity')return {skip:'Preserve the individual contributor skin for '+name+'.'}
      if(name==='physics_goggles_layer_2')return {skip:'Empty second armour layer.'}
      if(name==='physics_goggles_layer_1')return fixed(fit(144,41,64,20,goggles),256,128)
      if(name==='pilot_cap')return flight(name)
      throw new Error('Unknown model '+key)
    }
    if(domain==='item'){
      if(itemsByName[name])return fixed(itemsByName[name])
      if(name==='creative_tab_marker')return {skip:'Transparent creative tab sentinel.'}
      const match=name.match(/upgrade_(\w+)_t?([1-4])$/)
      if(match)return fixed(upgrade(match[1],+match[2]))
    }
    if(name.startsWith('alternator_arc_')){
      return {skip:'Shader data for '+name+' must keep its calibrated channels.'}
    }
    throw Error('Unknown menu or item '+key)
  }
  for(const key of paths)items[key]=produce(key)
  return items
}
