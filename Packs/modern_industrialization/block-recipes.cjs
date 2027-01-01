'use strict';
const {timing}=require('./miData.cjs');
const contracts=require('./block-contracts.json');
module.exports=require('../../BlockGenerators/legacy/contracts.cjs')(contracts,require('./base.cjs'),kit=>{
  const k=require('./foundry.cjs')(kit);
  const {paint:p,place,steel,brass,amber,wood,leaf,grey,teal,violet,cloth,at,rot,around,rect,poly,line,
    oct,fan,chip,flakes,raw,drill,ring,wire,coil,ramp,color,alpha,group:g}=k
  const shared=k.production
  const nut=shared.standard.nut
  const rail=shared.plate
  const cog=m=>shared.gear(m)
  const metal=shared.sheet
  const bolts=(m=steel)=>[15,113].map(x=>nut(m,x,15,16)+nut(m,x,113,16)).join('')
  const inset=(m,x=20,y=20,w=88,h=88)=>rect(x,y,w,h,m[0])+rect(x+4,y+4,w-8,h-8,m[1])
  const casing=m=>metal(m)+inset(m,14,14,100,100)+rail(m,17,16,94,94)+bolts()
  const rocks=shared.raw,bricks=shared.bricks
  const casingPipe=m=>casing(m)+rail(m,45,-1,38,130)+rail(m,-2,45,132,38)+
    place(20,20,88,oct(m))+nut(steel,64,64,50)
  const tank=m=>p(m,[[3,'M0 0H128V128H0Z M21 14H106L114 26V102L103 114H24L14 102V25Z'],
    [1,'M0 0L14 13V111L0 128Z M0 128L14 114H114V13L128 0V128Z'],
    [4,'M1 1H127L117 8H12L4 10Z']])+alpha(.22,poly(k.blue,4,'17 60 L56 15 86 15 16 87'))
  // Model rails occupy the outer two units on each side. Keep the centre completely
  // transparent for TankRenderer, including when a locked empty tank shows only a thin meniscus.
  function reservoir(id){
    const metal=({creative:'df36d3',quantum:'e7edf5'})[id]
    const m=metal?ramp(metal):color(id)
    const rails=around(4,i=>rot(90*i,p(m,[
      [3,'M0 0H128L112 16H16Z'],
      [1,'M0 0H128L124 4H5Z M13 13H115L112 16H16Z'],
      [4,'M6 4H118L108 7H19L14 10Z'],
      [2,'M14 12L40 8 29 13Z M78 13L86 9 84 13Z']
    ])))
    const clamp=poly(m,3,'0 0H14L20 6V14L14 20H6L0 14')+nut(m,10,10,12)
    const reflection=poly(grey,5,'23 55L26 41 44 24 51 23 39 38')+
      poly(grey,5,'40 44L54 30 52 36 43 45')
    return rails+around(4,i=>rot(90*i,clamp))+reflection+rot(180,reflection)
  }
  const pipe=name=>{
    const m=name.startsWith('fluid')?teal:name.startsWith('item')?brass:name.startsWith('me')?cloth:grey
    const open=name.startsWith('fluid')
    const column=rect(0,0,16,128,m[0])+rect(2,0,12,128,m[3])+rect(2,0,3,128,m[4])+rect(12,0,2,128,m[2])
    const tube=open?rect(0,0,4,128,m[0])+rect(1,0,2,128,m[4])+rect(12,0,4,128,m[0])+rect(13,0,2,128,m[2]):column
    const flow=name.endsWith('_out')?wood:name.endsWith('_in')?leaf:name.endsWith('item_item')?steel:m
    const cap=rect(0,0,16,16,m[0])+rect(2,2,12,12,m[2])+nut(m,8,8,10)
    return around(8,i=>at(i*16,0,tube+around(4,j=>
      rail(name.endsWith('in_out')&&j%2?leaf:flow,0,21+32*j,16,name.includes('_')?10:6))+
      (i===3?around(4,j=>at(0,16*j,cap)):'')+(i===0?at(0,112,cap):'')))
  }
  const vents=(m,n=5)=>around(n,i=>rail(m,24,21+i*17,80,11))
  const target=m=>place(4,4,120,ring(m))+nut(m,64,64,48)
  const arrow=m=>poly(m,4,'20 48L67 48 67 24 113 64 67 104 67 80 20 80',5)
  const bolt=m=>poly(m,4,'71 15 L27 72 57 71 47 113 97 49 67 49',5)
  const drop=m=>poly(m,3,'64 11 L99 62 94 89 72 108 46 103 29 82 31 60',5)+poly(m,5,'36 73 L43 56 56 44 44 78')
  const flame=(m,i)=>p(m,[
    [3,`M28 91 L29 54 45 63 57 ${28-3*i} 75 61 88 43 99 76 89 98 59 104Z`,4],
    [4,'M43 83 L48 70 55 75 64 52 77 83 71 96 52 96Z'],[5,'M56 91 L62 76 69 91Z']
  ])
  const machine=(name,i)=>{
    const [,id,face]=name.split('/')
    const hot=face.endsWith('_active')
    const m=hot?amber:steel
    const port=place(8,8,112,oct(steel))+place(12,12,104,oct(steel.map((v,j)=>steel[Math.max(0,j-2)])))
    const frame=rail(steel,10,14,108,99)+inset(steel,18,22,92,82)
    const mark={
      boiler:drop(steel),large_boiler:drop(brass),steam_blast_furnace:coil(brass),
      electric_blast_furnace:bolt(amber),coke_oven:raw(k.cavity),steam_quarry:drop(steel),
      electric_quarry:bolt(amber),oil_drilling_rig:drop(k.cavity),electric_storage:k.battery(amber),
      transformer:wire(wood),electrolyzer:bolt(teal),distillation_tower:drop(wood),
      fluid_extractor:arrow(teal),distillery:coil(brass),pressurizer:nut(brass,64,64,105),
      chemical_reactor:drop(leaf),replicator:oct(k.blue),fusion_reactor:fan(teal),nuclear_reactor:cog(leaf),
      mixer:drop(teal),centrifuge:ring(steel),hatch_item:oct(brass),large_tank:rail(teal,22,10,81,108),
      macerator:cog(steel),water_pump:fan(teal),steam_turbine:coil(brass)
    }[id]
    const badge=mark&&!face.startsWith('overlay_top')?place(89,88,34,oct(steel))+place(94,93,24,mark):''
    const body=draw=>frame+place(18,22,89,draw)+nut(m,102,96,11)+badge
    const dial=draw=>port+place(19,19,90,draw)+badge
    const fill=hot?teal:steel
    const wave=Math.sin(i*1.57)
    const rotor=rot(i*22.5,fan(m))
    const teeth=rot(i*11,cog(m))
    const valve=rot(i*30,ring(fill))+nut(m)
    const drum=at(0,wave*4,coil(m))
    const pilot=hot?leaf:wood
    const controls=rail(grey,8,9,18,102)+nut(pilot,17,22,14)+nut(steel,17,41,12)+
      around(3,j=>rail(steel,11,61+j*11,12,7,1))
    const burner=()=>{
      const long=id==='large_boiler',brick=id==='coke_oven'
      const front=brick?shared.clip(bricks(color('fire_clay'))):long?coil(steel):vents(steel,6)
      const bed=rail(steel,16,24,96,73,7,true)+inset(steel,19,27,90,64)
      const bars=around(3,j=>rail(steel,30,48+j*13,68,7))
      const grate=around(5,j=>rail(steel,24+17*j,84,12,20,2))
      return body(front+bed+(hot?place(24,15,80,flame(amber,i)):bars)+grate+nut(pilot,17,15,15))
    }
    const column=(x,m)=>rail(steel,x,9,27,106,5,true)+rect(x+5,16,17,92,m[1])+
      rect(x+5,hot?37:82,17,hot?71:26,m[3])+rect(x+6,19,4,79,m[5])+
      around(5,j=>rect(x+15,27+j*16,8,3,steel[5]))
    const terminal=mark=>body(controls+inset(steel,33,12,80,92)+place(34,18,74,mark)+rail(grey,15,104,87,9))
    const ram=(inlet,outlet)=>rail(steel,10,0,108,17)+
      around(2,j=>rail(inlet,21+63*j,16,23,25+5*wave))+
      rail(outlet,12,36+5*wave,104,18)+rail(steel,13,82,102,18)+rail(steel,26,100,76,15)
    const sides=face.startsWith('overlay_side')
    const top=face.startsWith('overlay_top')
    if(sides&&id==='replicator')return body(rot(i*36,target(fill)))
    if(sides&&id==='centrifuge')return body(rot(90,drum))
    if(sides&&id==='diesel_generator')return body(drum+place(31,20,71,bolt(amber)))
    if(sides&&id==='water_pump')return body(at(0,wave*8,drop(fill)))
    if(sides&&id==='mixer')return body(rot(i*18,fan(fill)))
    if(sides&&id==='compressor')return body(vents(m))
    if(sides&&id==='distillery')return body(coil(brass)+place(27,23,78,drop(fill)))
    if(sides&&id==='electrolyzer')return body(column(20,fill)+column(81,fill)+place(37,29,58,bolt(m)))
    if(sides&&id==='fluid_extractor')return body(column(25,fill)+place(53,29,61,rot(90,arrow(fill))))
    if(top&&id==='mixer')return dial(rotor+nut(fill,64,64,53))
    if(top&&id==='assembler')return body(vents(steel)+arrow(m))
    if(top&&id==='compressor')return dial(ring(m)+place(32,32,64,oct(grey))+nut(m))
    if(top&&id==='water_pump')return dial(valve)
    if(top&&id==='diesel_generator')return dial(rotor+nut(brass,64,64,38))
    if(top&&id==='fluid_extractor')return dial(drop(fill)+rail(m,11,94,106,16))
    if(top&&id==='wiremill')return dial(wire(m))
    if(top&&id==='macerator')return dial(teeth)
    if(top&&id==='polarizer')return body(poly(m,3,'15 19H43V83H85V19H113V89L90 112H38L15 89',4)+
      rail(wood,14,12,30,27)+rail(teal,84,12,30,27))
    if(top&&id==='transformer')return body(coil(wood))
    if(/furnace|boiler|coke_oven/.test(id))return burner()
    if(/quarry|drilling/.test(id))return body(at(0,8*wave,drill(m)))
    if(/turbine|centrifuge|mixer/.test(id))return dial(rotor)
    if(/fusion|nuclear|runic|replicator/.test(id)){
      const plasma=hot?({fusion_reactor:teal,nuclear_reactor:leaf,runic_multis:violet,replicator:cloth})[id]:steel
      return dial(rot(i*29,k.sun(3,poly(plasma,4,'-8 -8 L-39 -38 2 -56 27 -37 6 -11',4)))+nut(m,64,64,28))
    }
    if(id==='transformer')return body(coil(wood)+place(20,9,88,bolt(amber)))
    if(id==='electric_storage')return body(controls+place(27,13,91,k.battery(amber)))
    if(id==='hatch_energy')return terminal(bolt(m))
    if(id==='smiley')return body(nut(m,39,39)+nut(m,89,39)+line('M32 84L64 102 94 84',m,6))
    if(id==='distillation_tower')return body(controls+column(73,fill)+column(38,hot?amber:steel))
    if(id==='heat_exchanger')return body(column(4,fill)+column(97,hot?wood:steel)+place(32,28,66,drum))
    if(id==='vacuum_freezer')return dial(k.sun(6,line('M0 0V-50 M-13 -36L0 -22 13 -36',hot?cloth:steel,5)))
    if(id==='electrolyzer')return body(rail(steel,4,82,118,30)+column(13,fill)+column(87,fill)+
      place(32,25,64,bolt(m)))
    if(id==='chemical_reactor')return body(controls+place(30,11,93,drop(fill)+place(36,35,75,bolt(m))))
    if(id==='distillery'||id==='large_tank')return body(column(15,fill)+place(49,12,77,drop(fill))+
      rail(m,55,96,54,11))
    if(id==='hatch_fluid')return terminal(drop(steel))
    if(/fluid|water/.test(id))return dial(at(0,6*wave,drop(fill)))
    if(id==='hatch_item')return terminal(arrow(brass))
    if(id==='packer'||id==='unpacker')return body(rail(grey,14,25,100,78,5,true)+
      inset(steel,21,32,86,64)+place(21,19,85,rot(id==='packer'?180:0,arrow(m)))+nut(pilot,108,17,14))
    if(id==='wiremill')return body(wire(m))
    if(id==='macerator')return dial(teeth)
    if(id==='cutting_machine')return dial(k.sun(12,poly(m,3,'-15 -37L-2 -60 1 -45 14 -32',3))+
      place(13,13,102,oct(m))+nut(steel,64,64,38))
    if(id==='polarizer')return body(rot(-34,ring(m))+rail(m,15,50,99,23))
    if(id==='compressor')return body(ram(steel,m))
    if(id==='pressurizer')return body(ram(brass,m)+place(37,58,52,ring(teal)))
    if(id==='assembler')return body(teeth+place(63,61,60,arrow(fill)))
    if(id==='diesel_generator')return dial(rotor+place(30,30,72,bolt(m)))
    throw Error(name)
  }
  function face(name,i){
    if(name.startsWith('machines/'))return machine(name,i)
    if(name.startsWith('pipes/'))return pipe(name.slice(6))
    if(name.startsWith('overlays/')){
      const m=name.includes('energy')?amber:name.includes('fluid')?teal:name.includes('item')?brass:steel
      return name.endsWith('_auto')?place(80,78,43,arrow(m)):place(24,24,80,ring(m))
    }
    if(name==='hatch_placement_overlay')return tank(k.blue)
    if(name==='locked'){
      // RenderHelper tints this pair of locks on the front lip of the tank.
      const lock=poly(grey,5,'0 5V2L2 0H6L8 2V5H6V2H2V5')+poly(grey,5,'0 5H8V14H0Z M3 8V11H5V8Z')
      return at(10,104,lock)+at(110,104,lock)
    }
    if(name.endsWith('_ore'))return shared.ore(name,color(name.replace(/^deepslate_/,'').slice(0,-4))[3])
    if(name.endsWith('_block')){
      if(name.startsWith('raw_'))return rocks(color(name.slice(4,-6)))
      const m=color(name.slice(0,-6))
      return /coal|monazite|bauxite|coke|sulfur|salt/.test(name)?rocks(m):metal(m)
    }
    if(name==='casings/configurable_tank')return shared.sheet(k.blue)+bolts()
    if(name.endsWith('_tank'))return reservoir(name.slice(0,-5))
    if(name.includes('_barrel_')){
      const m=color(name.split('_barrel')[0])
      return metal(m)+(name.endsWith('side')?rail(steel,0,16,128,13)+rail(steel,0,99,128,13):ring(m))+bolts()
    }
    if(name.includes('coil_')){
      const m=color(name.split('_coil')[0])
      return casing(steel)+(name.endsWith('top')?ring(m):coil(m))
    }
    if(name==='trash_can')return casing(steel)+inset(grey)+at(0,i,vents(steel,4))+rail(brass,19,97,90,12)
    if(name==='fire_clay_bricks')return bricks(wood)
    if(name==='bronze_plated_bricks')return bricks(brass)
    if(name.includes('bricked_'))return bricks(name.includes('steel')?steel:brass)+bolts()
    if(name==='creative_storage_unit')return casing(violet)+target(brass)
    if(name==='nuclear_casing')return casing(leaf)+bolts(amber)
    if(name==='itnt'||name==='nuke')return metal(name==='itnt'?wood:leaf)+rail(steel,0,34,128,60)+
      k.sun(3,poly(brass,4,'-5 -5 L-24 -26 24 -26 5 -5',3))+nut(steel)
    if(name==='fusion_chamber')return casing(violet)+target(teal)
    if(name==='forge_hammer')return casing(steel)+place(11,11,106,k.gearParts.hammer(brass))
    if(name==='casings/steel_crate')return casing(steel)+line('M17 17L110 110 M110 17L17 110',steel,14)
    const mat=name.replace(/^(solid_|clean_|plasma_handling_)/,'').split('_machine')[0]
    const m=({nuclear:leaf,frostproof:cloth,heatproof:wood,blastproof_casing:grey,creative_storage_unit:violet,
      nuclear_casing:leaf})[mat]||color(mat)
    if(name.endsWith('pipe'))return casingPipe(m)
    if(/_machine_(hull|casing)$/.test(name)||name==='blastproof_casing'){
      return casing(m)+(name.endsWith('_hull')?vents(steel):'')
    }
    throw Error('Unknown factory part '+name)
  }
  return (key,context)=>{
    const name=key.slice(6)
    const settings=timing[key]
    const render=frame=>{
      if(name.startsWith('machines/runic_multis/overlay_front')){
        return context.use('production/inlays').rune(settings?frame:-1)
      }
      return face(name,frame)
    }
    if(!settings)return render(0)
    const [count,frametime]=settings
    const animation={frametime}
    if(count===20)animation.frames=Array.from({length:38},(_,i)=>i<20?i:38-i)
    return {...context.sheet(Array.from({length:count},(_,i)=>[render(i)])),mcmeta:{animation}}
  }
});
