'use strict';
// Oritech 1.2.13. Dimensions in model-parts are named Java and GeckoLib UV rectangles normalised to 128.
// The head, rails and model skins are independent of the sprite colours and the inventory renderer.
const {timing}=require('./oritechUV.cjs')
const regions=require('./model-parts.json')
const contracts=require('./block-contracts.json')
const create=require('../../BlockGenerators/legacy/contracts.cjs')
module.exports=create(contracts,require('./base.cjs'),kit=>{
  const {paint:p,group:g,steel,brass,grey,wood,leather,teal,violet,amber,leaf,cloth,linen,pin,place,alpha,clip}=kit
  const pal=s=>s.split(' ')
  const iron=pal('181a25 272938 414556 575d6d 8690a0 d2d7df')
  const aqua=pal('132333 114864 208097 3bc9d3 94f2ef f7ffea')
  const lime=pal('19242e 255137 689223 abd83b e2fd77 fffff0')
  const hot=pal('371326 741635 bc1843 eb4245 ff946a fff6a1')
  const grape=pal('251732 45216e 8036a1 b367d8 e5aaf5 fffff9')
  const azure=pal('171e33 1d3270 295699 397ccc 68baff d7f7ff')
  const coal=pal('16151d 22202c 33303e 444150 635d73 aa9fb7')
  const pale=pal('30283b 725977 b3a2b5 dfd4d9 fff9de ffffff')
  const emerald=pal('10281e 11542e 1c8839 38ce52 94f681 e6ffca')
  const materials={adamant:azure,biosteel:leaf,duratium:iron,electrum:brass,energite:grape,fluxite:violet,nickel:brass,
    platinum:aqua,steel,uranium:lime,iron:steel,carbon:coal,copper:wood,gold:amber,emerald,diamond:aqua,
    lapis:azure,coal,silicon:iron,redstone:hot,plutonium:violet,prometheum:hot,netherite:coal,camo:leaf,sculk:teal,
    white:pale,industrial:iron,orange:amber,quartz:pale,biomass:leaf,machine:iron,reactor:steel,capacitor:aqua}
  function hue(name){
    for(const part of name.split('_'))if(materials[part])return materials[part]
    if(/lava|generator|forge|powered|furnace|motor|laser|foundry|heat/.test(name))return amber
    if(/tank|fluid|water|steam|pump|cool|plasma/.test(name))return azure
    if(/bio|fertili|crop|tree|camo/.test(name))return leaf
    if(/unstable|arcane|enchant|tainted|creative|ender|portal|black_hole/.test(name))return violet
    return teal
  }
  const box=(m,n,x,y,w,h)=>p(m,[[n,'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z']])
  const full=(m,n)=>box(m,n,0,0,128,128)
  const rot=(d,s)=>g('rotate('+d+' 64 64)',s)
  const shift=(x,y,s)=>g('translate('+x+' '+y+')',s)
  const fit=(x,y,w,h,s)=>g('translate('+x+' '+y+') scale('+(w/128)+' '+(h/128)+')',s)
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const field=(m,bright=3)=>p(m,[
    [bright,'M0 0H128V128H0Z'],[2,'M0 94L39 86 49 74 78 77 76 69 128 44V128H0Z'],
    [4,'M0 0H128L59 10 39 23 50 12 0 41Z'],[1,'M72 128L114 105 128 82V128Z'],
    [bright,'M81 101L106 82 94 97Z M17 117L65 94 42 109Z']
  ])
  const border=(m,inset=false)=>p(m,[
    [0,'M0 0H128V128H0ZM4 4V124H124V4Z'],[inset?1:4,'M3 3H125L115 13H13V115L3 125Z'],
    [inset?4:1,'M3 125L13 115H115V13L125 3V125Z'],[inset?2:5,'M3 3H85L59 6H7L4 68Z']
  ])
  const plate=(m,inset=false)=>!inset?kit.production.sheet(m):field(m)+border(m,inset)
  const screws=many(4,i=>pin(i%2?110:18,i>1?110:18,1.12))
  const lens=m=>p(m,[
    [2,'M16 44L42 15H86L112 39V86L86 113H42L16 88Z',5],
    [4,'M19 44L44 17H84L104 37 82 29H49L29 50 19 81Z'],
    [1,'M25 92L45 100 81 96 104 80 109 55V85L84 110H44Z'],
    [3,'M33 52L50 33H80L96 48V76L75 94H52L33 78Z'],
    [2,'M36 72L70 75 92 56 92 74 74 91H54Z'],[5,'M34 54L50 34H72L53 43 37 64Z M60 21H79L92 28Z']
  ])
  const gear=m=>kit.production.gear(m,8)
  const bolt=p(amber,[[4,'M62 10H106L68 54H96L34 119 54 74H27Z',6],[5,'M35 68L65 14H88L67 21Z']])
  const groups={
    energy:amber,fluid:azure,item:leaf,superconductor:violet,reactor:brass,tech:leather,accelerator:teal
  }
  const attachments={acceptor:aqua,burst:amber,capacitor:brass,combi:violet,efficiency:lime,fluid:azure,
    hunter:leather,processing:teal,redstone:hot,silk:cloth,speed:amber,ultimate:grape,yield:leaf,
    crop:lime,quarry:brass,steam:pale,inventory:steel}
  function addonGlyph(name,m){
    if(/speed|burst/.test(name))return many(2,i=>shift(i*44,0,
      p(m,[[4,'M7 15H41L75 63 43 113H8L39 63Z',6],[2,'M42 65H69L40 109H15Z']])))
    if(/processing|efficiency/.test(name))return gear(m)
    if(/capacitor|redstone/.test(name))return kit.inked(bolt,m)
    if(/steam|fluid/.test(name))return p(m,[[3,'M18 73L64 6 109 73 91 110 52 120Z',7],
      [5,'M26 73L64 19 45 74Z'],[1,'M35 86L101 74 86 105 55 114Z']])
    if(/yield|crop/.test(name))return p(m,[[3,'M23 105L16 57 44 29 114 13 96 82 66 105Z',6],
      [5,'M25 88L23 60 48 36 92 23Z'],[1,'M19 114L90 36 40 111Z']])
    if(/hunter|quarry/.test(name))return lens(m)+many(4,i=>rot(90*i,box(coal,0,58,10,12,39)))
    if(/silk/.test(name))return many(4,i=>rot(90*i,p(m,[[4,'M59 58L27 9 68 27 96 9 71 58Z',5]])))
    return lens(m)+place(35,35,58,lens(m===iron?coal:aqua))
  }
  const reactorPaint={energy:amber,fuel:lime,absorber:aqua,redstone:hot}
  const copper=pal('2a1620 5d302e 9b4c31 c56a36 ef9d57 ffd79a')
  const brassSkin=pal('342621 634120 a16727 d09037 e8bb7a fff3c4')
  const rail=(m,across=false)=>rot(across?90:0,p(m,[
    [1,'M0 0H128V128H0Z'],[3,'M7 0H109V128H7Z'],[4,'M13 0H54L32 53 44 128H13Z'],
    [2,'M78 54L109 21V128H67Z'],[5,'M18 0H29L18 40Z']
  ]))
  const pane=p(aqua,[
    [3,'M0 0H128V128H0ZM5 5V123H123V5Z'],
    [5,'M10 34L34 9H47L9 52Z M77 114L116 81 111 99Z M34 49L55 25 51 35Z']
  ])
  const intake=m=>plate(iron)+many(4,j=>kit.production.plate(coal,15,18+24*j,98,19,3,true)+
    box(m,3,20,21+24*j,85,3))
  const connector=(outer,inner)=>plate(outer)+place(11,11,106,lens(iron))+place(24,24,80,lens(inner))
  const ceramic=box(pale,3,0,0,128,128)+border(steel)+box(pale,5,11,11,106,5)
  const controller=m=>plate(coal)+box(iron,0,12,13,104,97)+
    p(m,[[4,'M22 72L41 66 51 35 69 80 81 54 102 52 103 61 87 63 68 98 52 56 48 73 22 80Z']])+
    box(m,5,21,23,31,5)+pin(100,101,.73)
  const hotBox=m=>plate(iron)+place(12,10,104,p(m,[
    [3,'M12 61L38 78 56 5 96 52 110 28 115 87 84 119H44L11 94Z',6],
    [5,'M37 90L56 95 69 53 94 95 79 113H50Z']
  ]))
  const storage=m=>plate(m)+box(iron,0,19,16,90,96)+
    many(3,j=>kit.production.plate(steel,24,22+j*29,80,23,3)+box(aqua,4,32,29+j*29,9,5))
  const generator=m=>plate(m)+place(18,15,95,bolt)+screws
  const basin=m=>plate(iron)+kit.production.plate(m,17,15,94,98,8,true)+
    many(3,j=>box(m,4,28,28+26*j,70,5)+box(m,3,28,34+26*j,54,6))
  const spool=m=>plate(iron)+many(5,j=>kit.production.plate(m,16,9+22*j,96,21,3))+
    kit.production.plate(steel,43,6,11,116,3)
  const tooth=m=>plate(iron)+place(13,13,102,gear(m))
  const air=m=>plate(coal)+many(5,i=>rot(i*72,p(m,[
    [3,'M57 59L44 30 52 13 75 8 95 19 73 48 71 64Z',3],[4,'M51 29L55 16 75 12 62 22Z']
  ])))+pin(64,64,2)
  const solar=plate(iron)+many(4,i=>box(azure,1,10+i*27,9,26,110)+
    box(azure,2,12+i*27,10,6,105)+box(aqua,2,10+i*27,110,26,4))
  const rack=(m,rails)=>plate(m)+many(rails,i=>box(coal,1,19+i*94/rails,14,48/rails,98))
  const cover=m=>plate(m)+many(2,j=>box(steel,2,12,23+j*72,104,9)+box(steel,4,14,25+j*72,92,2))
  const energyCell=m=>plate(coal)+place(12,12,104,lens(m))+place(36,31,56,bolt)
  const emitter=m=>plate(iron)+place(15,15,98,lens(m))+many(4,i=>rot(i*90,box(steel,2,58,6,12,32)))
  const binder=m=>plate(leather)+kit.production.plate(brassSkin,5,20,118,12,3)+
    kit.production.plate(brassSkin,5,96,118,12,3)+place(25,24,78,lens(m))
  // Each assembly specifies the working face on its primary housing. Mechanical parts below take
  // precedence. The same UV and fasteners survive a MachineModel colour change.
  const machines={
    assembler_block:tooth,atomic_forge_block:hotBox,augment_application_block:emitter,
    basic_generator_block:generator,big_solar_panel_block:()=>solar,bio_generator_block:generator,
    centrifuge_block:air,cooler_block:()=>intake(aqua),deep_drill_block:tooth,drone_port_block:emitter,
    enchanter_block:binder,enchantment_catalyst_block:binder,foundry_block:hotBox,fragment_forge_block:hotBox,
    fuel_generator_block:generator,hangar_door:cover,laser_arm_block:emitter,lava_generator_block:generator,
    pipe_booster_block:spool,powered_furnace_block:hotBox,pulverizer_block:tooth,pump_block:basin,
    refinery_block:basin,refinery_module_block:spool,shrinker_block:emitter,steam_engine_block:spool,
    tainted_refinery_block:()=>basin(grape),tech_door:cover,treefeller_block:tooth,unstable_container:emitter
  }
  function apparatus(id,color,tick){
    const geo=id.startsWith('models/'),name=id.split('/').at(-1)
    const layout=regions[id],skin=geo?(color?materials[color]:copper):null
    if(geo&&(!skin||!machines[name]))throw Error('Missing machine construction '+id+' '+color)
    const tier=name.replace(/^machine_/,'').split('_')[0]
    const inactive=name.endsWith('_off')
    const signal=inactive?iron:tick?pale:name.endsWith('_powered')?amber:attachments[tier]||aqua
    // ShrinkerBlockRenderer overrides this bone with fluid_strange_mixture, including its full-face UV.
    const parts=Object.entries(layout).filter(([part])=>name!=='shrinker_block'||!part.startsWith('moving'))
    const list=parts.flatMap(([part,faces])=>faces.map(uv=>({part,uv})))
      .sort((a,b)=>b.uv[2]*b.uv[3]-a.uv[2]*a.uv[3])
    const leading=list[0].uv
    const machineSkin=skin||copper
    function inlay(){
      if(color==='industrial')return box(coal,1,13,87,102,24)+many(4,j=>shift(23*j,0,
        p(amber,[[4,'M17 107L26 90H38L29 107Z']])))
      if(color==='sculk')return p(aqua,[[3,'M12 74L26 91 43 92 59 116H52L40 98 23 96Z']])
      if(color==='diamond')return p(aqua,[[5,'M14 43L44 13H65L14 51Z M78 113L113 78V93L94 113Z']])
      if(color==='camo')return p(leaf,[[1,'M8 86L19 42H42V27H86V54H62V92H8Z']])
      return ''
    }
    function metalwork(part,side,span,cross,wide){
      const top=side==='up'||side==='down'
      const narrow=span/cross<.42
      if(/glass|holo|window|water|ice/.test(part))return part.includes('holo')?controller(aqua):pane
      if(/pipes?|tube|piston|beam|arm|shaft|pillar|rod|spine|rail|leg|support|column/.test(part)){
        const alloy=/pipe|tube|rod/.test(part)?machineSkin:steel
        return narrow?rail(alloy,wide):connector(iron,alloy)
      }
      if(/keyboard|screen|display|processbox|antenna/.test(part))return narrow?rail(aqua,wide):controller(aqua)
      if(/screw|clip|edge|bar|cable|holder|hinge|wire|connector/.test(part)){
        const mount=/clip|cable|wire/.test(part)?machineSkin:iron
        return narrow?rail(mount,wide):plate(mount)+pin(64,64,3)
      }
      if(/fan|blade/.test(part))return narrow?rail(steel,wide):air(steel)
      if(/gear|pivot|stator/.test(part))return narrow?rail(machineSkin,wide):tooth(machineSkin)
      if(/vine/.test(part))return rail(leaf,wide)
      if(/fancygrid/.test(part))return intake(machineSkin)
      if(part==='book')return binder(grape)
      if(name==='big_solar_panel_block'&&span>=7)return solar
      if(narrow)return rail(top?iron:machineSkin,wide)
      if(/port|magnet|catalyst|cap|tank|ring/.test(part))return connector(machineSkin,top?aqua:steel)
      if(span>=8&&side==='north')return machines[name](machineSkin)+inlay()
      if(span>=8&&side==='south')return intake(machineSkin)
      if(span>=8&&top)return cover(iron)+screws
      if(/panel|plate|door|side|wall/.test(part))return cover(machineSkin)
      return top?plate(iron)+screws:plate(machineSkin)+border(iron)
    }
    function component(part,uv){
      const [x,y,w,h,side]=uv
      const span=Math.min(w,h),cross=Math.max(w,h),wide=w>h,slender=span/cross<.45
      const top=['up','down'].includes(side),main=span>=12&&!slender
      const wire=m=>rail(m,wide)
      const housing=(m,detail)=>slender?wire(m):detail
      if(geo)return metalwork(part,side,span,cross,wide)
      if(span<6&&!slender&&name.includes('addon'))return top?field(iron):field(copper)
      if(name==='item_pipe_motor')return slender?wire(copper):plate(copper)+place(11,11,106,
        kit.production.gear(brassSkin,8,tick*22.5))+pin(64,64,1.28)
      if(name==='transparent_item_pipe')return /straight|core|north/.test(part)?pane:connector(copper,steel)
      if(/^(fluid|energy|item|generic|framed)_pipe$/.test(name)||name==='superconductor'){
        const sheathing=name==='item_pipe'?copper:name==='superconductor'?teal:iron
        const line={item:brassSkin,energy:hot,fluid:aqua,superconductor:aqua,generic:steel,framed:steel}[tier]
        if(part.includes('interface'))return slender?wire(sheathing):connector(sheathing,line)
        if(!slender&&part.includes('core'))return connector(sheathing,line)
        return rot(wide?90:0,rail(sheathing)+box(line,2,39,0,50,128)+box(line,4,46,0,13,128))
      }
      if(name.endsWith('_tank_block')){
        if(part==='content')return top?cover(iron):pane
        const m=name.startsWith('creative')?grape:copper
        return housing(m,top?connector(iron,m):cover(m))
      }
      if(name==='black_hole_block'){
        if(part==='core')return full(coal,0)
        if(part==='plane')return full(pale,4)+many(5,n=>rot(n*72,
          p(brassSkin,[[3,'M7 69L15 33 46 10 75 12 35 25Z'],[4,'M17 39L45 16 30 29Z']])))+place(24,24,80,lens(pale))
        return wire(brassSkin)
      }
      if(name==='frame_gantry_arm'||name==='quarry_beam'){
        if(part==='ring')return pane+border(teal)
        return wide?rail(part==='inner_beam'?teal:brassSkin,true):connector(iron,brassSkin)
      }
      if(name==='machine_frame')return part==='inner'?connector(copper,brassSkin):rail(brassSkin,wide)
      if(/metal_beam|metal_girder|pump_trunk/.test(name)){
        const m=name==='metal_beam_block'?leather:iron
        return slender?wire(m):cover(m)+screws
      }
      if(name.startsWith('reactor_')){
        const port=reactorPaint[name.split('_')[1]]
        if(name==='reactor_rod')return part==='glow'?rail(lime,wide):rail(hot,wide)
        if(/reader|screen/.test(part))return controller(port||aqua)
        if(name==='reactor_controller')return housing(iron,main?controller(aqua):cover(coal))
        if(name==='reactor_heat_pipe')return wire(copper)
        if(name==='reactor_vent')return housing(steel,part==='blade'?air(steel):intake(iron))
        if(name==='reactor_reflector')return housing(steel,ceramic)
        if(!port)throw Error('Unknown reactor part '+name)
        const mark=port===amber?bolt:port===aqua?many(3,j=>box(port,4,23,28+26*j,82,13)):
          port===hot?lens(hot):many(3,j=>rot(j*120,p(lime,[[4,'M43 16L83 16 73 47H53Z',4]])))+pin(64,64,2)
        if(top||part.includes('wall'))return slender?wire(coal):intake(coal)
        return slender?wire(part.includes('gold')?brassSkin:coal):plate(coal)+
          place(11,11,106,lens(iron))+place(23,23,82,mark)
      }
      if(name.startsWith('accelerator')){
        if(part.includes('screen'))return controller(aqua)
        if(top&&name!=='accelerator_ring')return cover(iron)
        if(side==='south')return intake(steel)
        if(/rail|guide|stator/.test(part))return wire(part.includes('redstone')?hot:brassSkin)
        const m=name.endsWith('ring')?leather:name.endsWith('sensor')?aqua:copper
        return slender?wire(m):name.endsWith('motor')?tooth(m):name.endsWith('controller')?controller(m):emitter(m)
      }
      if(name.includes('addon')){
        if(part.includes('glass'))return side==='down'?plate(iron):pane
        if(part.startsWith('tank'))return top?connector(copper,signal):
          rail(inactive?iron:azure,wide)+pane
        if(part.includes('energy'))return energyCell(signal)
        if(part.includes('chest'))return storage(copper)
        if(part.includes('barrel'))return wire(brassSkin)
        if(slender)return wire(part==='base'?steel:copper)
        if((main&&side==='north')||uv===leading)return plate(iron)+place(16,16,96,addonGlyph(name,signal))
        if(part==='base')return top?plate(iron)+screws:cover(steel)
        if(span<12)return plate(copper)+box(signal,4,22,82,84,14)
        return side==='south'?intake(iron):connector(copper,signal)
      }
      if(/(fertilizer|destroyer|placer)/.test(name)){
        const tint=name.includes('fertilizer')?leaf:name.includes('destroyer')?hot:aqua
        if(part==='tank')return side==='down'?plate(iron):pane
        if(/laser|ender/.test(part))return wire(tint)
        if(slender)return wire(part==='frame_side'?steel:copper)
        if((main&&side==='north')||part==='core'||uv===leading)
          return name.includes('destroyer')?emitter(tint):name.includes('fertilizer')?
          plate(iron)+place(17,17,94,addonGlyph('crop',tint)):connector(copper,tint)
        return cover(iron)
      }
      if(name.includes('storage'))return slender?wire(part==='cable'?aqua:iron):
        storage(name.startsWith('creative')?grape:copper)
      if(name.includes('augment_station')){
        if(part==='tank')return top?connector(iron,aqua):rail(aqua,wide)+pane
        if(/page/.test(part))return ceramic
        return housing(copper,part==='table'?binder(leather):emitter(name.startsWith('arcane')?grape:aqua))
      }
      if(name.startsWith('spawner_'))return housing(coal,part.includes('brain')?emitter(aqua):rack(copper,3))
      if(name.startsWith('tech_'))return housing(iron,connector(copper,name.endsWith('_on')?lime:hot))
      if(name==='particle_collector_block')return housing(brassSkin,emitter(amber))
      if(name==='charger_block'||name==='power_pole_block')return housing(copper,energyCell(amber))
      if(name==='ceiling_light')return side==='up'?rail(steel,wide):ceramic
      if(name==='item_filter_block')return housing(brassSkin,rack(copper,4))
      throw Error('Unfinished model part '+id+' '+part)
    }
    const symbols=new Map()
    const body=list.map(({part,uv})=>{
      const [x,y,w,h]=uv
      const art=component(part.toLowerCase(),uv)
      if(!symbols.has(art))symbols.set(art,'part'+tick+'_'+symbols.size)
      return fit(x,y,w,h,'<use xlink:href="#'+symbols.get(art)+'"/>')
    }).join('')
    const defs=Array.from(symbols,([art,label])=>'<g id="'+label+'">'+art+'</g>').join('')
    const size=geo?512:256
    return {body:'<defs>'+defs+'</defs>'+fit(0,0,size,size,body),w:size,h:size}
  }
  function ore(name,use){
    const p0=hue(name)
    const raw=name.startsWith('raw'),node=name.startsWith('resource_node')
    if(raw)return kit.production.raw(p0)
    if(!node)return kit.production.ore(name,p0[3],name.startsWith('endstone')?'end':null)
    // Deposits grow through a shattered dark host in the resource nodes.
    const host=use('rock')({color:'46444b',count:26,depth:27,variation:22,aggregate:true,openPlanes:false})
    return use('ore')({host,color:p0[3],glint:p0[5],count:13,scale:1.1,aspect:1.16})
  }
  function tile(name,mode='empty'){
    const m=name==='reactor_wall'?coal:hue(name),glass=name.includes('glass')
    const b=glass?p(teal,[[5,'M8 47L42 16H56L8 58Z M36 45L59 26 49 41Z M91 104L120 75V85Z']]):
      field(m)+p(m,[[3,'M0 87L19 82 26 86 63 79 36 97 0 94Z']])
    const housing=name.startsWith('capacitor')||name.startsWith('machine')?copper:glass?steel:m
    const rail=p(housing,[[1,'M0 0H128V11H0Z'],[4,'M0 2H128V6H0Z'],[3,'M0 6H128V8H0Z']])
    const etch=name.startsWith('reactor')?p(iron,[[2,'M0 31H128V44H0Z M0 84H128V97H0Z'],
      [4,'M0 30H128V34H0Z M0 83H128V87H0Z']]):
      name.startsWith('capacitor')?many(4,k=>box(iron,1,0,10+31*k,128,19)+box(aqua,4,0,13+31*k,128,11)):
      /^(iron|machine|nickel)_plating/.test(name)?many(4,k=>
        box(steel,2,0,10+31*k,128,12)+box(steel,4,0,16+31*k,128,6)):
      name.startsWith('carbon')?alpha(.34,many(4,j=>many(4,k=>shift(j*32,k*32,p(coal,[
        [4,'M0 0H15V15H0Z M16 16H31V31H16Z'],[1,'M16 0H31V15H16Z M0 16H15V31H0Z']]))))):''
    if(glass){
      const strip=p(steel,[[1,'M0 0H128V8H0Z'],[4,'M0 1H128V4H0Z'],[3,'M0 4H128V6H0Z']])
      const edges=strip+rot(180,strip)
      const corners=many(4,j=>rot(j*90,box(steel,3,0,0,8,8)))
      return b+(mode==='particle'?edges+rot(90,edges):mode==='horizontal'?edges:
        mode==='vertical'?rot(90,edges):mode==='center'?corners:'')
    }
    return b+etch+(['horizontal','empty','particle'].includes(mode)?rail+rot(180,rail):'')+
      (['vertical','empty','particle'].includes(mode)?rot(90,rail)+rot(-90,rail):'')+
      (['empty','particle'].includes(mode)?screws:'')
  }
  const core=(m,tier)=>plate(iron)+place(3,3,122,rim(m,tier))+screws
  const rim=(m,tier)=>place(10,10,108,lens(m))+many(tier,i=>rot(360*i/tier,p(steel,[
    [1,'M48 28L52 8H76L81 28Z',3],[4,'M50 21L54 10H73L58 16Z']
  ])))+place(30,30,68,lens(teal))
  // The Soul Flower has two pale stems. Minecraft's crop model repeats them in parallel planes.
  function crop(stage){
    const heights=[29,43,60,79,96,121]
    const bloom=(x,height,flip)=>{
      const stem=p(linen,[
        [2,'M-7 129L-6 95 1 61 -4 27 4 31 11 59 3 96 7 129Z',3],
        [4,'M-4 129L-4 96 3 65 1 80 -1 99 1 129Z M3 59L-2 30 4 39 7 58Z']
      ])
      const bud=p(azure,[
        [2,'M-11 52L-27 32 -19 6 -2 16 13 3 26 22 18 46 2 55Z',3],
        [4,'M-22 30L-16 11 -5 19 -17 22 -12 39Z M3 17L12 8 19 18Z'],
        [1,'M-10 42L7 36 21 20 16 43 2 51Z']
      ])
      const petals=p(azure,[
        [3,'M-26 38L-30 15 -11 1 8 6 24 1 29 19 19 43 -4 52Z',3],
        [1,'M-24 31L-8 38 13 27 27 14 17 41 -4 49Z'],
        [4,'M-26 18L-10 4 4 8 -12 12 -22 27Z M10 9L23 5 18 15 1 19Z'],
        [5,'M-22 17L-11 7 -6 9 -19 20Z']
      ])
      const soul=p(aqua,[[4,'M-12 28L-17 17 -8 22 0 12 4 24 12 18 9 31 -3 35Z'],
        [5,'M-7 29L0 21 2 29 6 27 2 33Z']])
      const width=(.48+.096*stage)*(flip?-1:1)
      return g('translate('+x+' '+(128-height)+') scale('+width+' '+height/128+')',
        stem+(stage<3?bud:petals)+(stage===5?soul:''))
    }
    return bloom(30,heights[stage]*.88,false)+bloom(94,heights[stage],true)
  }
  function crystals(){
    const shard=p(emerald,[
      [3,'M16 128L9 42 57 2 105 16 122 128Z',5],[2,'M50 46L105 16 122 128H68Z'],
      [1,'M82 128L89 96 98 108 103 64 120 128Z'],[4,'M9 42L57 2 105 16 54 47Z'],
      [5,'M15 41L58 6 70 10 37 32 23 72Z']
    ])
    return fit(27,6,68,122,shard)+fit(0,69,53,59,shard)+fit(75,48,52,80,shard)
  }
  function ordinary(name,i,use){
    const m=hue(name)
    if(/_ore|^resource_node_|^raw_/.test(name))return ore(name,use)
    if(name.startsWith('wither_crop_block_stage'))return crop(Number(name.at(-1)))
    if(name.includes('plating'))return tile(name)
    if(name.includes('machine_core_'))return core([iron,steel,brass,teal,azure,violet,hot][+name.at(-1)-1],+name.at(-1))
    if(name.includes('nuke'))return plate(iron)+screws+place(8,8,112,lens(name==='nuke'?amber:lime))+
      many(3,n=>rot(n*120,p(iron,[[0,'M56 48L45 29 62 24 85 28 73 48Z']])) )+pin(64,64,1.72)
    if(name==='uranium_crystal')return crystals()
    if(name==='machine_frame_block')return plate(iron)+many(4,n=>rot(90*n,
      p(steel,[[3,'M0 0H23L72 61 59 68Z'],[4,'M3 0H14L46 43Z']])) )+screws
    if(name==='machine_efficiency_addon')return plate(hot)+place(11,11,106,gear(iron))
    if(name==='reactor_condenser')return plate(iron)+many(2,n=>shift(16+n*52,11,
      kit.production.plate(azure,0,0,44,106,6)+box(aqua,5,8,9,5,78)))
    if(name==='grinder_block')return plate(iron)+kit.production.meshed(steel,64,64,53,0)
    if(name==='addon_indicator_block'||name.startsWith('reactor_')&&name.endsWith('_indicator_block')){
      const tint=name.includes('hot')?hot:name.includes('cold')?azure:amber
      return full(tint,3)+many(4,j=>rot(90*j,box(tint,4,0,0,128,3)))+box(tint,5,60,45,3,38)
    }
    if(name.includes('duct')||name==='generic_pipe')return plate(iron)+screws+
      place(5,5,118,lens(groups[name.split('_')[0]]||steel))+place(25,25,78,lens(coal))
    if(name.includes('extender'))return plate(iron)+screws+place(16,16,96,gear(name.endsWith('off')?steel:amber))
    if(name==='biomass_block')return use('granular')({color:'536b37',stones:29,segmented:true,depth:18})
    if(name==='uranium_dust_block')return use('granular')({color:'41ac52',stones:51,segmented:true,depth:15})
    if(name.startsWith('plastic'))return plate(pale)+(name.endsWith('side')?box(cloth,3,0,82,128,18):'')
    if(/^(adamant|biosteel|duratium|electrum|energite|fluxite|nickel|platinum|silicon|steel)_block$/.test(name)||
      name==='machine_particle_texture')
      return plate(name==='machine_particle_texture'?iron:m)+
      p(m,[[5,'M15 49L49 15H77L15 68Z M15 88L88 15H99L15 100Z'],[1,'M64 108L110 63V79L79 108Z']])
    throw Error('No block design for '+name)
  }
  function liquid(name,i,n,use){
    const m=name.includes('colorshifting')?[hot,wood,brass,lime,teal,azure,violet,leather][i>>1]:
      name==='fluid_molten'?amber:name.includes('plasma')?hot:name.includes('pale')?pale:
      name.includes('strange')?violet:
      name.includes('gas')?coal:grey
    return use('fluid')({
      color:m[3],glow:m[5],flow:name.includes('flow'),
      phase:i/n,bubbles:6,opacity:/gas|steam/.test(name)?.55:1})
  }
  return (path,{use})=>{
    const key=path.slice(6),name=key.split('/').at(-1)
    const [count,animation]=path==='block/superconductor'?[1]:timing[name]||[1]
    const colored=key.startsWith('models/colored/')
    const id=colored?'models/'+name.slice(0,name.lastIndexOf('_')):key
    const draw=i=>{
      if(name.endsWith('_glowmask')){
        // Emission windows follow the two dedicated source masks. They never shade the housing itself.
        const m=name.startsWith('assembler')?aqua:amber
        return {body:fit(0,0,256,256,full(m,4)+box(m,5,0,0,128,40)),w:256,h:256}
      }
      if(regions[id])return apparatus(id,colored?name.split('_').at(-1):null,i)
      if(key.startsWith('fluid/'))return {body:liquid(name,i,count,use),w:128,h:128}
      if(key.startsWith('models/'))throw Error('Missing model UVs for '+key)
      if(key.includes('/'))return {body:tile(key.split('/')[0],name),w:128,h:128}
      return {body:ordinary(name,i,use),w:128,h:128}
    }
    const first=draw(0)
    if(!animation)return first
    const {w,h}=first
    const body=many(count,i=>shift(0,i*h,clip('frame'+i,'M0 0H'+w+'V'+h+'H0Z',draw(i).body)))
    return {body,w,h:h*count,mcmeta:{animation}}
  }
},require('./block-uv.json'))
