const rails=require('./rails.cjs')
module.exports=f=>{
 const {match,dyes,color,fill,plate,rot,repeat,at,frame,gem,path,ring,alpha,glass,spin,pave,four,pin,
  ramp,repeatGrid,group,cushion,mark}=f
 const {s,b,h,d}=f.c
 return (material,style,id)=>{
  const has=part=>style.includes(part)
  const m=match(dyes,material)?color(dyes,material):material.includes('glass')?f.c.e:ramp('a45f45')
  const base=fill(m,3)
  const border=(tone,width)=>{
   return rails(f,tone,width,id,style,material)
  }
  const lines=(tone,count)=>repeat(count,i=>plate(tone,128*(i+.5)/count-3,0,6,128,1))
  const flower=spin(8,gem(m,64,27,1.1))+gem(m,64,64,.9)
  const lattice=rot(45,plate(m,-36,60,200,8,2))+rot(-45,plate(m,-36,60,200,8,2))
  if(material.includes('glass')){
   const lead=has('oak')?h:has('leaded')?s:m
   if(material==='glass_pane'){
    const rail=fill(lead,1,56,0,16,128)+fill(lead,4,58,0,3,128)+fill(lead,3,61,0,9,128)
    if(has('large_diamond')){
     return rail+path(lead,1,'M56 64L64 42 72 64 64 86Z')+path(lead,5,'M59 64L64 50 69 64 64 78Z')
    }
    if(has('line_bared'))return rail+repeat(3,i=>fill(lead,0,56,23+38*i,16,6)+fill(lead,4,56,24+38*i,16,2))
    return rail
   }
   const clear=material==='glass'
   if(material.endsWith('_stained_glass')&&(style==='large_diamond_X'||style==='vertical_stiped_X')){
    // The centre pane stays translucent. Only the lead and carved highlights cross the solid threshold.
    const field=alpha(.39,base)+alpha(.16,path(m,5,'M14 87L51 32 65 26 14 98Z M73 105L110 67 97 88Z'))
    const rim=four(plate(m,0,0,128,6,1))
    const pattern=style==='large_diamond_X'
     ?f.stroke('M64 4L124 64 64 124 4 64Z',m[1],7)+f.stroke('M64 9L119 64 64 119 9 64Z',m[5],2)
     :plate(m,25,0,9,128,2)+plate(m,94,0,9,128,2)
    return field+pattern+rim+four(gem(m,10,10,.33))
   }
   if(clear&&id===0&&(has('clear_leaded')||has('ornate_leaded'))){
    return path(m,5,'M12 37L35 11H44L12 44Z M88 113L109 92V98Z')
   }
   const hoop=(x,y,z)=>at(x,y,
    f.stroke('M-43 -17L-17 -43H17L43 -17V17L17 43H-17L-43 17Z',lead[0],13)+
    f.stroke('M-43 -17L-17 -43H17L43 -17V17L17 43H-17L-43 17Z',lead[3],9),z)
   let art=clear?f.clearGlass(m):glass(m)+alpha(.22,base)
   if(has('large_diamond')||has('diamond_bordered')){
    art+=clear?rot(45,four(plate(lead,16,16,96,7,1))):rot(45,alpha(.27,plate(lead,16,16,96,96,4,true)))
   }
   else if(has('arched'))art+=(clear?hoop(64,48,.93):ring(lead,64,48,1.21))+lines(lead,2)
   else if(has('circular')||has('circle'))art+=clear?hoop(64,64,1.07):ring(lead,64,64,1.58)
   else if(has('ornate')||has('fancy')||has('snowflake'))art+=spin(has('ornate')?8:4,gem(lead,64,25,.8))
   else if(has('woven'))art+=lattice+lines(lead,2)
   else if(has('small'))art+=repeatGrid(2,2,()=>group('scale(.5)',lattice))
   else if(has('horizontal'))art+=rot(90,lines(lead,4))
   else if(has('square'))art+=clear?four(plate(lead,24,24,80,9,2)):border(lead,14)
   else if(clear&&has('line_bared'))art+=lines(lead,2)+plate(lead,0,60,128,8,2)
   else if(clear&&has('bared'))art+=lines(lead,4)
   else if(clear&&has('bordered'))art+=four(pin(17,17,.9))
   else if(has('tiled'))art+=lines(lead,2)+rot(90,lines(lead,2))
   else if(has('raster'))art+=lines(lead,3)+rot(90,lines(lead,3))
   else if(!has('clear'))art+=lines(lead,has('vertical')?6:2)
   if(clear&&has('diamond_bordered'))art+=lattice
   if(clear&&has('oak')){
    const surround=id<0?four(plate(lead,0,0,128,13,2)):''
    return art+surround+border(lead,16)
   }
   return art+border(lead,5)
  }
  if(material.endsWith('wool')){
   let face=f.wool(m)
   if(has('knitted'))face=pave(m,'clover_paving')
   else if(has('woved'))face=pave(m,'diamond_paving')
   else if(has('patched'))face=pave(m,'flagstone')
   else if(has('blocky'))face=pave(m,'crystal_floor')
   else if(has('cubed'))face=repeatGrid(2,2,i=>plate(m,0,0,64,64,7))
   else if(has('barky'))face=rot(90,f.boards(m,8))
   else if(has('ribbled'))face+=rot(90,lines(m,7))
   else if(has('bundled'))face+=lines(m,5)+plate(h,0,43,128,19)
   else if(has('tripped'))face+=rot(90,lines(m,5))
   else if(has('crafted'))face=cushion(m)
   else if(has('wickered'))face=pave(m,'basket_weave_paving')
   else if(has('windmill')||has('patched'))face=pave(m,'windmill_weave')
   else if(has('tiled')||has('blocky')||has('cubed'))face=pave(m,'square_paving')
   else if(has('scaled'))face=pave(m,'honeycomb_paving')
   else if(has('rectangle'))face=pave(m,'running_bond')
   else if(has('stringed')||has('ribbled')||has('barky'))face+=lines(m,9)
   else if(has('cross'))face+=lattice
   else if(has('quilted')||has('crafted'))face=cushion(m,'')
   else face+=alpha(.48,repeatGrid(8,8,i=>path(m,i%2?2:4,'M0 3L9 1 16 7 9 6Z')))
   return face+(id>=0||has('corner')?border(m,7):'')
  }
  if(material.endsWith('concrete')){
   let face=base+four(path(m,4,'M4 32V4H53L10 10Z'))
   if(has('grid'))face+=lines(m,4)+rot(90,lines(m,4))
   else if(has('railed'))face+=lines(s,2)
   else if(has('grill'))face=f.vent(m)
   else if(has('hazard')||has('striped'))face+=repeat(7,i=>at(40*i-120,0,
    path(has('hazard')?d:m,2,'M0 0H20L148 128H128Z')))
   else if(has('mosaic'))face=pave(m,'windmill_weave')
   else if(has('grid')||has('tiles'))face=pave(m,'square_paving')
   else if(has('bricks'))face=pave(m,'running_bond')
   else if(has('stacked'))face=f.boards(m,4)
   else if(has('creeper'))face+=path(m,1,'M18 23H51V56H18Z M77 23H110V56H77Z M52 56H77V72H94V106H34V72H52Z')
   else if(has('stop'))face+=ring(m,64,64,1.55)+plate(m,27,55,74,18,5)
   else if(has('warning'))face+=mark(m,'info')
   else if(has('pillar'))face+=lines(m,4)+(has('top')||has('bottom')?border(m,14):'')
   else if(has('wired'))face+=lines(s,3)
   else if(has('panel'))face+=plate(m,12,12,104,104,7,true)
   if(has('bolted')||has('pegged')||has('reinforced'))face+=four(pin(13,13,has('pegged')?.7:1.4))
   if(has('rusted'))face+=repeat(15,i=>gem(h,11+i*37%107,12+i*49%102,.38))
   return face+(id>=0||has('framed')||has('reinforced')?border(s,9):'')
  }
  let face=base
  if(has('layered'))face=f.boards(m,6)
  else if(has('cut'))face=plate(m,0,0,128,128,5)+plate(m,15,15,98,98,5,true)
  else if(has('decorated'))face+=flower+border(m,12)
  else if(has('column'))face+=lines(m,3)
  else if(has('top'))face+=ring(m,64,64,1.56)
  else if(has('small')||has('minimized'))face=pave(m,'basket_weave_paving')
  else if(has('shrunken'))face=pave(m,'honeycomb_paving')
  else if(has('smooth'))face+=plate(m,0,0,128,128,4)
  else if(has('hexagon'))face=pave(m,'honeycomb_paving')
  else if(has('starry'))face+=mark(m,'star')
  else if(has('circular'))face+=ring(m,64,64,1.42)+ring(m,64,64,.73)
  else if(has('crossed'))face+=lattice
  else if(has('triangular')||has('paved'))face=pave(m,'diamond_paving')
  else if(has('bricks')||has('layered'))face=pave(m,'running_bond')
  else if(has('inscribed')||has('waved'))face+=repeat(4,i=>at(0,32*i,path(m,1,'M0 0L64 18 128 0V9L64 27 0 9Z')))
  else if(has('pillar')||has('column'))face+=lines(m,5)
  else if(has('curled'))face+=four(ring(m,33,33,.77))
  else if(has('tiles')||has('minimized')||has('shrunken'))face=pave(m,'square_paving')
  else if(has('tile'))face+=plate(m,6,6,116,116,7,true)
  else face+=flower
  if(material.includes('glazed'))face+=four(gem(b,64,20,.67))
  return face+(id>=0?border(m,6):'')
 }
}
