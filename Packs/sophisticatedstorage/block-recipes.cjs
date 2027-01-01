'use strict';
const create=require('../../BlockGenerators/legacy/contracts.cjs')
module.exports=create(require('./block-contracts.json'),require('./base.cjs'),kit=>{
  const f={...require('./fittings.cjs')(kit),...kit.production.standard}
  const {at,path,plate,ring,gem,gear,pin,repeat,rot,fill,four,ramp,paint:p,timber,metals,boards,mirror,
    slot,tile,amber,steel,brass,leaf,teal,wood,leather,violet,grey,arrow,neutral,group:g,panel,inventory,alpha,paper}=f
  const clamp=(m,w=128)=>plate(m,0,0,w,13,2.8)+pin(7,7,.62)+pin(w-7,7,.62)
  const corner=m=>p(m,[
    [2,'M0 0H34L30 8 15 14 9 29 0 34Z',1.7],[4,'M1 1H32L20 5H6L2 20Z'],
    [1,'M29 6L13 12 6 29 1 31 8 15Z']
  ])+pin(7,7,.75)
  const frame=m=>four(plate(m,0,0,128,10,2)+pin(7,6,.55))
  const strap=m=>at(0,26,clamp(m))+at(0,90,clamp(m))
  const rope=ramp('cf9e58')
  const wrapping=plate(rope,48,0,32,128,4)+repeat(7,i=>at(0,18*i,
    path(rope,4,'M49 14L73 1H78L51 18H48Z')+path(rope,2,'M49 18L77 3V6L57 18Z')))
  // Horizontal binding crosses the lid and base. A single vertical wrap runs down the staves.
  const packing=side=>wrapping+(side?'':rot(90,wrapping)+plate(rope,49,49,30,30,4)+pin(64,64,1.3))
  const port=(n,m,onlyFrame=false)=>{
    const recessedWood=(w,h)=>{
      const planks=boards([m[0],m[1],m[2],m[2],m[4],m[5]],h>80?4:2)
      const interior=kit.production.clip(planks)
      return kit.production.fit(7,7,w-14,h-14,interior)
    }
    const dent=(x,y,w,h)=>at(x,y,onlyFrame?
      path(m,4,'M0 0H'+w+'V'+h+'H0Z M4 4V'+(h-4)+'H'+(w-4)+'V4Z'):
      plate(m,0,0,w,h,5,true)+recessedWood(w,h))
    if(n===1)return dent(12,12,104,104)
    if(n===2)return dent(12,8,104,49)+dent(12,71,104,49)
    return dent(10,9,47,47)+dent(71,9,47,47)+
      (n===3?dent(12,71,104,49):dent(10,72,47,47)+dent(71,72,47,47))
  }
  const controller=(name,m)=>{
    let sign=''
    if(name.startsWith('storage_link'))sign=repeat(3,i=>at(i*12,i*12,
      path(m,3,'M32 76V46L46 32H76V39H50L39 50V76Z',2)))+gem(m,79,79,.48)
    else if(name.startsWith('storage_io'))sign=arrow(m,64,48,1.08)+arrow(m,64,79,1.08,180)
    else if(name.includes('input')||name.includes('output'))sign=arrow(m,64,64,1.28,name.includes('input')?90:-90)
    else if(name.startsWith('controller'))sign=four(gem(m,48,48,.65))
    else if(name==='storage_connector_overlay')sign=four(plate(m,59,19,10,16,2))+ring(m,64,64,.92)+gem(m,64,64,.8)
    else throw Error('Unknown controller '+name)
    return sign
  }
  const mainBoards=(m,kind)=>kind==='side'?rot(90,boards(m))+strap(steel):boards(m,5)+
    (kind==='bottom'?frame(m):port(1,m))
  const block=name=>{
    if(name==='barrel_handle')return plate(steel,29,59,17,23,3)+pin(37,69,.86)
    if(name==='barrel_metal_bands')return strap(steel)
    if(name==='lock')return ring(steel,64,44,1.05)+plate(brass,23,44,82,74,10)+
      path(steel,0,'M53 75L55 65 64 61 74 67 75 78 69 82 73 101H55L59 82Z')
    if(name==='decoration_table'){
      const fit=kit.production.fit
      const tabletop=kit.production.clip(boards(wood)+frame(wood)+port(1,wood))
      const surface=fit(0,0,32,32,tabletop)+fit(0,32,32,32,tabletop)+
        fit(32,0,28,28,kit.production.clip(boards(wood,3)))+fit(32,28,28,28,kit.production.clip(boards(wood,3)))
      const skirt=fill(wood,1,32,56,32,8)+plate(wood,32,56,32,8,2)+
        repeat(7,i=>fill(wood,1,60,8*i,i<3?32:28,8)+plate(wood,60,8*i,i<3?32:28,8,1.5))
      const posts=repeat(10,i=>plate(wood,6*i,64,6,16,1))+repeat(3,i=>plate(wood,64+6*i,56,6,16,1)+
        plate(wood,60+6*i,72,6,16,1))+repeat(6,i=>plate(wood,6*i,80,6,6,1))+
        plate(wood,78,72,6,12,1)
      const paints=[leather,leaf,brass,teal,violet].map((m,i)=>plate(m,8*i,86,8,10,1)+
        plate(steel,8*i,87,8,2,.5)).join('')
      const tools=plate(steel,40,88,12,6,1)+plate(leaf,0,96,8,8,1)+plate(steel,6,96,12,6,1)+
        repeat(6,i=>plate(i%2?grey:steel,4*i,104,4,8,1))
      return surface+skirt+posts+paints+tools
    }
    if(name==='fill_indicators')return repeat(2,i=>{
      // LimitedBarrelRenderer samples 3/128 wide with heights 68/128 and 28/128.
      const h=i?28:68,x=3*i
      return fill(leaf,3,x,0,3,h)+fill(amber,3,x,0,3,Math.ceil(h*.27))+
        fill(leather,4,x,0,3,Math.ceil(h*.12))+fill(paper,5,x,0,.42,h)
    })
    const limited=/^limited_(.*?)barrel_(\d)_top/.exec(name)
    if(limited){
      const [,kind,count]=limited
      const n=Number(count),m=kind?ramp(timber[kind.slice(0,-1)]):grey
      const face=rot(90,boards(m))+frame(m)
      return face+port(n,m,name.endsWith('_accent'))
    }
    if(name.startsWith('barrel_')){
      const side=name.startsWith('barrel_side'),top=name.startsWith('barrel_top')
      if(name.includes('packed'))return packing(side)
      if(name.endsWith('accent'))return (side?rot(90,boards(grey)):boards(grey))+frame(grey)
      return (side?rot(90,boards(grey)):boards(grey))+(top?port(1,grey):'')+
        (name.endsWith('_open')?fill(steel,0,16,16,96,96):'')
    }
    if(name.endsWith('_storage_connector')){
      const m=ramp(timber[name.replace('_storage_connector','')])
      return boards(m)+frame(m)+plate(steel,12,12,104,104,13,true)
    }
    if(name.includes('barrel')){
      const [kind,side]=name.split('_barrel_')
      if(kind in metals)return four(corner(ramp(metals[kind])))
      const m=ramp(timber[kind])
      return mainBoards(m,side)+(side==='top_open'?fill(steel,0,17,17,94,94):'')
    }
    if(name.includes('overlay'))return neutral(controller(name,steel))
    if(name.startsWith('storage_link')){
      if(name.endsWith('_side'))return plate(steel,0,0,112,16,3)+pin(12,8,.73)+pin(100,8,.73)
      const facing=name.endsWith('_bottom')?gear(steel,64,64,.88):port(1,wood)
      return kit.production.fit(0,0,112,112,plate(steel,0,0,128,128,8)+facing)
    }
    if(!/^(controller|storage_(input|output|io))_(top|side)$/.test(name))throw Error('Unknown storage face '+name)
    const m=name.startsWith('controller')?teal:name.includes('output')?leather:name.includes('input')?brass:steel
    const face=/_side$/.test(name)?plate(m,0,0,128,128,9):plate(m,0,0,128,128,5)
    return face+plate(steel,14,14,100,100,7,true)+four(pin(12,12,.96))
  }
  function nameForBreak(k){
    if(k.includes('tintable'))return grey
    if(k.includes('shulker'))return violet
    return ramp(timber[k.replace('_chest','')])
  }
  return key=>{
    const [,name,part]=key.split('/')
    return part?mainBoards(nameForBreak(part),'side'):block(name)
  }
},require('./block-uv.json'))
