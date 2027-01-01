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
  const ceramics=count=>base+repeat(count,i=>plate(m,0,i*128/count,128,128/count,2))
  const enamel={black:'a62526',blue:'232159',brown:'1a9da3',cyan:'292c34',gray:'465256',green:'404921',
   light_blue:'113f94',light_gray:'168990',lime:'488a1e',magenta:'b632a7',orange:'1699b0',pink:'e9d4bc',
   purple:'70259e',red:'962121',white:'447bcc',yellow:'b57745'}
  const accent=material.includes('glazed')?color(enamel,material):m
  const flower=spin(8,gem(m,64,27,1.1))+gem(accent,64,64,1.38)
  const bars=tone=>rot(45,plate(tone,-36,60,200,8,2))+rot(-45,plate(tone,-36,60,200,8,2))
  const lattice=bars(m)
  if(material.includes('glass')){
   const lead=has('oak')?h:has('lead')?s:m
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
   if(clear&&has('clear_leaded')&&id>=0)return border(lead,7)
   if(clear&&id===0&&has('ornate_leaded')){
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
   else if(has('woven'))art+=bars(lead)+lines(lead,2)
   else if(has('small'))art+=repeatGrid(2,2,()=>group('scale(.5)',bars(lead)))
   else if(has('horizontal'))art+=rot(90,lines(lead,4))
   else if(has('square'))art+=clear?four(plate(lead,24,24,80,9,2)):border(lead,14)
   else if(clear&&has('line_bared'))art+=lines(lead,2)+plate(lead,0,60,128,8,2)
   else if(clear&&has('bared'))art+=lines(lead,4)
   else if(clear&&has('bordered'))art+=four(pin(17,17,.9))
   else if(has('tiled'))art+=lines(lead,2)+rot(90,lines(lead,2))
   else if(has('raster'))art+=lines(lead,3)+rot(90,lines(lead,3))
   else if(!has('clear'))art+=lines(lead,has('vertical')?6:2)
   if(clear&&has('diamond_bordered'))art+=bars(lead)
   if(clear&&has('oak')){
    const surround=id<0?four(plate(lead,0,0,128,13,2)):''
    return art+surround+border(lead,16)
   }
   return art+border(lead,5)
  }
  if(material.endsWith('wool')){
   let face=f.wool(m)
   const seam=f.stroke('M0 64H128 M64 0V128',m[1],4)
   const stitch=repeat(8,i=>at(4+16*i,61,f.stroke('M0 0L7 6',m[5],2)))
   if(has('knitted'))face+=repeatGrid(8,8,()=>f.stroke('M1 4L7 11 14 4',m[2],4)+
    f.stroke('M1 2L7 8 14 2',m[4],3))
   else if(has('woved'))face=f.canvas(m)
   else if(has('patched'))face+=fill(m,2,0,0,64,64)+fill(m,2,64,64,64,64)+seam+stitch+rot(90,stitch)
   else if(has('blocky'))face=pave(m,'crystal_floor')
   else if(has('cubed'))face=repeatGrid(2,2,i=>plate(m,0,0,64,64,7))
   else if(has('barky'))face=f.drape(m)
   else if(has('ribbled'))face+=rot(90,lines(m,7))
   else if(has('bundled'))face+=lines(m,5)+plate(h,0,43,128,19)
   else if(has('tripped'))face+=rot(90,lines(m,5))
   else if(has('crafted'))face=cushion(m)
   else if(has('wickered'))face=f.canvas(m,4)
   else if(has('windmill'))face+=four(repeat(3,i=>at(0,10+20*i,
    f.stroke('M1 0L32 3 64 0',m[2],7)+f.stroke('M1 -3L32 0 64 -3',m[4],3))))
   else if(has('tiled'))face=cushion(m)+lines(m,2)+rot(90,lines(m,2))
   else if(has('scaled'))face=f.scales(m)
   else if(has('rectangle'))face=repeatGrid(3,4,i=>plate(m,0,0,42.67,32,5))
   else if(has('stringed')||has('ribbled')||has('barky'))face+=lines(m,9)
   else if(has('cross'))face+=lattice
   else if(has('quilted')||has('crafted'))face=cushion(m,'')
   else if(has('soft'))face+=alpha(.28,f.canvas(m,6))
   else if(has('cornered')&&id!==0)face+=four(path(m,4,'M0 0H28L0 28Z'))
   else if(!has('common_textures')&&!has('cornered'))throw Error('Missing textile '+style)
   return face+(id>=0||has('corner')?border(m,7):'')
  }
  if(material.endsWith('concrete')){
   let face=base+four(path(m,4,'M4 32V4H53L10 10Z'))
   if(has('smooth')||has('common_textures'))return base
   if(has('grid'))face+=lines(m,4)+rot(90,lines(m,4))
   else if(has('railed'))face+=lines(s,2)
   else if(has('grill'))face=f.vent(m)
   else if(has('hazard')||has('warning')||has('creeper')){
    const caution=ramp('f0b125'),dark=ramp('393234')
    const band=(y,h)=>at(0,y,group('scale(1 '+h/32+')',fill(dark,3,0,0,128,32)+
     repeat(5,i=>at(i*32-32,0,path(caution,3,'M0 32L32 0H48L16 32Z')))+
     alpha(.34,fill(caution,5,0,0,128,3)+fill(dark,0,0,28,128,4))))
    if(has('hazard'))return base+band(40,48)
    const label=plate(caution,29,31,70,66,6)
    if(has('warning'))return base+band(0,23)+band(105,23)+label+
     path(dark,2,'M56 39H73L70 71H59Z M59 76H70V88H59Z')
    return base+label+path(dark,2,'M42 42H58V58H42Z M70 42H86V58H70Z M58 58H70V67H79V86H69V79H59V86H49V67H58Z')
   }
   else if(has('striped'))face+=repeat(8,i=>at(32*i-128,0,path(m,2,'M0 0H16L144 128H128Z')))
   else if(has('mosaic'))face=pave(m,'windmill_weave')
   else if(has('grid')||has('tiles'))face=pave(m,'square_paving')
   else if(has('bricks'))face=pave(m,'running_bond')+alpha(.25,base)
   else if(has('stacked'))face=ceramics(2)
   else if(has('stop')){
    const red=ramp('b82929')
    const sign='M46 26H81L102 47V81L81 102H47L26 81V47Z M37 37L91 91'
    return base+f.stroke(sign,red[1],16)+f.stroke(sign,red[3],12)
   }
   else if(has('pillar'))face+=lines(m,4)+(has('top')||has('bottom')?border(m,14):'')
   else if(has('wired'))face+=lines(s,3)
   else if(has('panel')&&id>=0)return base+border(m,10)
   else if(has('panel'))face+=plate(m,12,12,104,104,7,true)
   if(has('bolted')||has('pegged')||has('reinforced'))face+=four(pin(13,13,has('pegged')?.7:1.4))
   if(has('rusted'))face+=repeat(15,i=>gem(h,11+i*37%107,12+i*49%102,.38))
   return face+(id>=0||has('framed')||has('reinforced')?border(s,9):'')
  }
  let face=base
  if(has('layered'))face=ceramics(6)
  else if(has('cut'))face=plate(m,0,0,128,128,5)+plate(m,15,15,98,98,5,true)
  else if(has('decorated'))face+=flower+border(m,12)
  else if(has('column'))face+=lines(m,3)
  else if(has('top'))face+=ring(m,64,64,1.56)
  else if(has('small')||has('minimized'))face=pave(m,'basket_weave_paving')
  else if(has('shrunken'))face=pave(m,'honeycomb_paving')
  else if(has('smooth'))face+=plate(m,0,0,128,128,4)
  else if(has('hexagon'))face=pave(m,'honeycomb_paving')
  else if(has('starry'))face+=mark(accent,'star')
  else if(has('circular'))face+=ring(m,64,64,1.42)+ring(m,64,64,.73)
  else if(has('crossed'))face+=lattice
  else if(has('triangular')||has('paved'))face=pave(m,'diamond_paving')
  else if(has('bricks')||has('layered'))face=pave(m,'running_bond')
  else if(has('inscribed'))face+=border(m,10)+f.scroll(m)
  else if(has('waved'))face+=repeat(4,i=>at(0,32*i,path(m,1,'M0 0L64 18 128 0V9L64 27 0 9Z')))
  else if(has('pillar')||has('column'))face+=lines(m,5)
  else if(has('curled'))face+=four(ring(m,33,33,.77))
  else if(has('tiles')||has('minimized')||has('shrunken'))face=pave(m,'square_paving')
  else if(has('tile'))face+=plate(m,6,6,116,116,7,true)
  else if(has('chiseled'))face+=plate(m,9,9,110,110,11,true)+f.scroll(m)
  else throw Error('Missing ceramic '+style)
  if(material.includes('glazed'))face+=four(gem(accent,64,20,.67))
  return face+(id>=0?border(m,6):'')
 }
}
