module.exports=(kit,paths)=>{
  const f={...require('./fittings.cjs')(kit),...kit.production?.standard}
  const {at,path,plate,ring,gem,gear,pin,repeat,rot,fill,four,ramp,paint:p,timber,metals,boards,mirror,
    slot,tile,steel,brass,leaf,teal,wood,leather,violet,grey,arrow,neutral,group:g,panel,inventory,alpha,paper}=f
  const out={}
  const clamp=(m,w=128)=>plate(m,0,0,w,13,2.8)+pin(7,7,.62)+pin(w-7,7,.62)
  const corner=m=>p(m,[
    [2,'M0 0H34L30 8 15 14 9 29 0 34Z',1.7],[4,'M1 1H32L20 5H6L2 20Z'],
    [1,'M29 6L13 12 6 29 1 31 8 15Z']
  ])+pin(7,7,.75)
  const frame=m=>four(plate(m,0,0,128,10,2)+pin(7,6,.55))
  const strap=m=>at(0,20,clamp(m))+at(0,95,clamp(m))
  const packing=m=>rot(45,plate(m,-25,52,178,24,3))+rot(-45,plate(m,-25,52,178,24,3))
  const port=(n,m,onlyFrame=false)=>{
    const recessedWood=(w,h)=>{
      if(!kit.production)return path(m,3,'M7 7H'+(w-8)+'L8 '+(h-7)+'Z')
      const planks=boards([m[0],m[1],m[2],m[2],m[4],m[5]],h>80?4:2)
      const interior='<svg width="128" height="128" overflow="hidden">'+planks+'</svg>'
      return kit.production.fit(7,7,w-14,h-14,interior)
    }
    const dent=(x,y,w,h)=>at(x,y,onlyFrame?
      path(m,4,'M0 0H'+w+'V'+h+'H0Z M4 4V'+(h-4)+'H'+(w-4)+'V4Z'):
      plate(m,0,0,w,h,5,true)+recessedWood(w,h))
    if(n===1)return dent(12,12,104,104)
    if(n===2)return dent(12,8,104,49)+dent(12,71,104,49)
    return (n===3?dent(12,8,104,49):dent(10,9,47,47)+dent(71,9,47,47))+
      dent(10,72,47,47)+dent(71,72,47,47)
  }
  const controller=(name,m)=>{
    let sign=''
    if(name.startsWith('storage_link'))sign=repeat(3,i=>at(i*12,i*12,
      path(m,3,'M32 76V46L46 32H76V39H50L39 50V76Z',2)))+gem(m,79,79,.48)
    else if(name.startsWith('storage_io'))sign=arrow(m,64,48,1.08)+arrow(m,64,79,1.08,180)
    else if(name.includes('input')||name.includes('output'))sign=arrow(m,64,64,1.28,name.includes('input')?90:-90)
    else if(name.startsWith('controller'))sign=four(gem(m,48,48,.65))
    else sign=four(plate(m,59,19,10,16,2))+ring(m,64,64,.92)+gem(m,64,64,.8)
    return sign
  }
  const mainBoards=(m,kind)=>kind==='side'?rot(90,boards(m))+strap(steel):boards(m,5)+
    (kind==='bottom'?frame(m):port(1,m))
  const block=name=>{
    if(name==='barrel_handle')return plate(steel,29,59,17,23,3)+pin(37,69,.86)
    if(name==='barrel_metal_bands')return strap(steel)
    if(name==='lock')return ring(steel,64,44,1.05)+plate(brass,23,44,82,74,10)+
      path(steel,0,'M53 75L55 65 64 61 74 67 75 78 69 82 73 101H55L59 82Z')
    if(name==='decoration_table')return boards(wood)+frame(steel)+plate(steel,15,15,98,98,7,true)+
      [leather,teal,brass,violet].map((m,i)=>rot(90*i,gem(m,47,47,.88))).join('')
    if(name==='fill_indicators')return repeat(2,i=>{
      const h=i?28:68
      const foundation=kit.production?fill(leaf,3,3*i,0,3,h):''
      return foundation+repeat(h,j=>fill(ramp(j<h*.12?'ed4935':j<h*.27?'f5c53b':'6ac652'),3,3*i,j,3,1))+
        fill(paper,5,3*i,0,.42,h)
    })
    const limited=/^limited_(.*?)barrel_(\d)_top/.exec(name)
    if(limited){
      const [,kind,count]=limited
      const n=Number(count),m=kind?ramp(timber[kind.slice(0,-1)]):grey
      return name.endsWith('_accent')?frame(m)+port(n,m,true):rot(90,boards(m))+frame(m)+port(n,m)
    }
    if(name.startsWith('barrel_')){
      const side=name.startsWith('barrel_side'),top=name.startsWith('barrel_top')
      if(name.includes('packed'))return packing(brass)
      if(name.endsWith('accent'))return side?strap(grey):frame(grey)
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
    const m=name.startsWith('controller')?teal:name.includes('output')?leather:name.includes('input')?brass:steel
    const face=/_side$/.test(name)?plate(m,0,0,128,128,9):plate(m,0,0,128,128,5)
    return face+plate(steel,14,14,100,100,7,true)+four(pin(12,12,.96))+
      (name.endsWith('_bottom')?gear(m,64,64,.83):'')
  }
  function chest(id,shulker){
    const left=id.startsWith('left_'),right=id.startsWith('right_'),double=left||right
    const kind=id.replace(/^(left|right)_/,'')
    const tier=kind.endsWith('_tier'),overlay=kind==='tintable_accent',packed=kind==='packed'
    const material=kind.split('_tier')[0]
    const m=tier?ramp(metals[material]||'a994ab'):kind.startsWith('tintable')?grey:
      shulker?violet:ramp(timber[kind]||timber.oak)
    let art=''
    const piece=(x,y,w,h,degree=0)=>{
      const size=h<7?.45:.68
      const plateCorners=at(0,0,corner(m),size)+mirror(w*8,at(0,0,corner(m),size))
      const trims=plateCorners+at(w*8,h*8,plateCorners,1,180)
      const symbol=tier?trims:overlay?path(m,4,
        'M0 0H'+w*8+'V'+h*8+'H0Z M7 7V'+(h*8-7)+'H'+(w*8-7)+'V7Z'):
        packed?g('scale('+w/16+' '+h/16+')',packing(brass)):
        g('scale('+w/16+' '+h/16+')',rot(degree,boards(m,h<7?2:4))+frame(m)+
          (shulker?rosette(m):''))
      art+=at(x*8,y*8,symbol)
    }
    const rosette=m=>four(rot(45,plate(m,45,11,38,38,6,true),64,30))+gem(m,64,64,1.12)
    if(shulker){
      piece(16,0,16,16)
      piece(32,28,16,16)
      for(let i=0;i<4;i++){
        piece(16*i,16,16,12)
        piece(16*i,44,16,8)
      }
    }else{
      const w=double?15:14
      for(const [y,h] of [[0,5],[19,10]]){
        piece(14,y,w,14,90)
        piece(14+w,y,w,14,90)
        if(!left)piece(0,y+14,14,h)
        piece(14,y+14,w,h)
        if(!right)piece(14+w,y+14,14,h)
        piece(28+w,y+14,w,h)
      }
      if(tier)art+=plate(m,0,8,double?32:48,32,3)+pin(double?14:23,22,1.22)
    }
    return tile(art,512)
  }
  const gui={}
  gui.decoration_table=tile(at(37,130,panel(176,91))+panel(250,137)+fill(paper,4,41,132,168,6)+
    repeat(4,i=>slot(7,16+i*30)) +repeat(3,i=>slot(55,46+i*30)+slot(99+i*18,16))+
    slot(99,106)+slot(131,102,26)+arrow(brass,124,115,.21)+slot(161,16,82,112,paper)+
    inventory(44,138),256,256,4)
  gui.decoration_table_elements=tile(repeat(2,i=>at(64*i,0,
    (i?neutral:s=>s)([0,1,2,3].map((j)=>at(0,16*j,plate(steel,0,0,16,16,2)+
      at(0,0,port(Math.min(4,j+1),wood),.125))).join('')+
      at(16,16,port(4,wood),.125)+at(16,32,rot(90,boards(wood))+strap(steel),.125)+
      at(16,48,boards(wood),.125)+at(32,48,boards(grey),.125)+at(48,48,boards(leaf),.125))))+
      repeat(3,i=>arrow(i===2?grey:leaf,35+i*8,4,.15,90))+repeat(3,i=>arrow(grey,35+i*8,12,.15))+
      plate(steel,35,18,10,13,1.2)+repeat(4,i=>fill(paper,5,37,20+i*2.5,6,.9)),128,64,4)
  gui.limited_barrels=tile(repeat(4,i=>at(84*(i%2),82*Math.floor(i/2),neutral(
    g('scale(.65625 .640625)',boards(grey)+port(i+1,grey)+frame(grey)))))+
    at(168,0,block('fill_indicators')),256,256,4)
  const items=require('./storageItems.cjs')(f)
  for(const key of paths){
    const [family,name,part]=key.split('/')
    if(family==='item')out[key]=tile(items(part||name))
    if(family==='block')out[key]=tile(part?mainBoards(nameForBreak(part),'side'):block(name))
    if(family==='entity')out[key]=chest(part,name==='shulker_box')
    if(family==='gui')out[key]=gui[name]
  }
  function nameForBreak(k){
    if(k.includes('tintable'))return grey
    if(k.includes('shulker'))return violet
    return ramp(timber[k.replace('_chest','')])
  }
  return out
}
