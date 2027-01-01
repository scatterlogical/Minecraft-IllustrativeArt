const rails=require('./rails.cjs')
module.exports=f=>{
 const {at,rot,plate,path,boards,board,match,timber,ramp,repeat,fill,pave,gem,group,pin,
  frame,alpha,four,ring,glass,mirror,place,spin,repeatGrid}=f
 const {b,s,h,t,l,r,q,d,e}=f.c
 return (material,style,id,item,name)=>{
  const has=word=>style.includes(word)
  const wood=match(timber,name)||match(timber,material)||'oak'
  const m=ramp(timber[wood])
  const woodwork=boards(m,4),upright=rot(90,woodwork)
  const bar=(y,color=m)=>plate(color,0,y,128,14,3)+pin(8,y+7,.65)+pin(119,y+7,.65)
  const diagonal=rot(45,plate(m,-29,54,186,20,4))
  const cross=diagonal+mirror(128,diagonal)
  const vine=repeat(10,i=>gem(l,11+i*23%110,6+i*47%62,.53))
  const window=plate(m,12,14,104,100,5,true)
  const handle=plate(b,98,12,17,32,5)+pin(106,26,1.2)
  const trim=()=>{
   return rails(f,m,12,id,style,material)
  }
  const ribs=(count,color=m)=>repeat(count,i=>plate(color,128/count*(i+.5)-4,0,8,128,2))
  if(material.endsWith('_door')||material.endsWith('_trapdoor')){
   const trap=material.endsWith('_trapdoor'),metal=has('iron')||has('heavy')||has('fortified')
   const color=metal?s:has('golden')?b:m
   const lattice=has('screen')||has('meshed')||has('gated')||has('woven')||has('cobweb')
   const bars=has('barred')||has('slotted')||has('gated')||has('airy')
   const clear=has('window')||has('glass')||has('beach')||bars||lattice
   function half(top){
    let face=upright+window+board(m,20,22,88,84,2)
    if(clear&&(top||trap||has('glass'))){
     const pane=has('glass')?f.clearGlass(e):glass(e)
     face=pane+(bars?ribs(4,color):lattice?ribs(5)+rot(90,ribs(5)):has('beach')?ribs(2):
      has('tile')||has('classic')?plate(m,57,0,14,128)+plate(m,0,57,128,14):'')
    }else if(has('paper'))face=fill(q,4)+ribs(4)+rot(90,ribs(3))
    else if(has('secret')||has('solid'))return woodwork
    else if(has('shack')||has('boarded'))face=woodwork+diagonal
    else if(has('sliding'))face=woodwork+ribs(3)
    else if(has('dual')||has('checkered'))face=fill(m,1)+repeatGrid(2,2,i=>plate(m,2,2,60,60,4))
    else if(has('pressed')||has('tiled'))face=pave(m,has('pressed')?'basket_weave_paving':'square_paving')
    else if(has('modern'))face=boards(m,7)+plate(s,24,0,9,128,2)
    else if(has('cut')||has('twisted'))face=rot(90,boards(m,6))+diagonal
    else if(has('supported')||has('reinforced')||metal)face=upright+cross+bar(13,color)+bar(101,color)
    if(has('airy'))face=glass(e)+ribs(2)
    if(has('slotted'))face=rot(90,face)
    if(has('gated'))face+=plate(s,0,52,128,18,3)
    if(has('shack'))face+=bar(80,h)
    if(has('glass'))face+=ribs(2)
    if(has('fortified'))face+=four(pin(17,17,1.32))
    if(has('screened'))face+=ribs(7,s)
    if(has('cobweb'))face=spin(8,plate(q,62,0,4,67,1))+ring(q,64,64,1.34)
    if(has('woven'))face+=cross
    if(has('distorted'))face+=diagonal
    if(has('pointless'))face+=ribs(2)+bar(54)
    if(has('warted'))face+=four(gem(r,19,29,1.02))
    if(has('leafy'))face+=rot(180,vine)
    if(has('vined'))face+=rot(90,vine)
    if(has('suspicious'))face+=f.eye(m)
    if(has('overgrown')||has('leafy')||has('vined'))face+=vine
    if(has('fancy')||has('suspicious'))face+=ring(b,64,64,1.27)
    return face+frame(color)+(top||trap?'':handle)
   }
   return item?at(33,2,half(true)+at(0,128,half(false)),.48):half(has('_top'))
  }
  if(material==='barrel'){
   const band=has('iron')?s:has('gold')||has('gilded')?b:has('copper')?f.c.o:d
   if(has('crate'))return woodwork+cross+frame(m)
   if(has('open'))return fill(m,0)+frame(m)+ring(band,64,64,1.5)
   if(has('top')||has('bottom'))return woodwork+frame(band)+(has('top')?plate(band,40,47,48,24,4):'')
   return upright+bar(14,band)+bar(101,band)
  }
  if(material==='bookshelf'){
   const books=repeat(2,j=>repeat(9,i=>{
    const height=28+(i*17+j*11)%20
    return at(10+i*12,56+j*56-height,plate([t,r,b,h,s][(i+3*j)%5],0,0,12,height,2)+fill(q,4,2,7,8,3))
   }))
   return fill(m,0)+(has('empty')?'':books)+bar(56)+frame(m)+(has('cubed')?plate(m,58,0,12,128):'')+
    (has('botanical')?vine:has('ancient')?four(pin(9,9,.86)):'')
  }
  if(material.endsWith('log')||material.endsWith('stem')){
   const stripped=material.startsWith('stripped')
   const knot=ring(m,64,64,1.31)+ring(m,64,64,.78)+gem(m,64,64,.64)
   const end=f.log(m,true,stripped)+frame(stripped?m:h)
   const outside={acacia:'83796c',birch:'ebe5cf',dark_oak:'5f4532',oak:'856143',spruce:'634637',
    jungle:'78603c',mangrove:'614d45',cherry:'59404c',crimson:'773147',warped:'266268'}
   const skin=stripped?m:ramp(outside[wood]||timber[wood])
   const bark=rot(90,f.log(skin,false,stripped))
   if(!has('top')&&(has('center_cut')||has('edge_cut'))){
    const strippedFace=rot(90,f.log(m,false,true))
    const band=has('center_cut')?'M31 0H96V128H31Z':'M0 0H27V128H0Z M104 0H128V128H104Z'
    return bark+f.clip('fresh',band,strippedFace)
   }
   if(has('bundled')||has('firewood'))return repeatGrid(2,2,()=>place(0,0,64,has('top')?end:bark))+
    (has('bundled')?bar(53,h):'')
   let face=has('top')?end:bark
   if(has('sign')){
    const glyphs={d:'M35 99V29H67L94 51V78L69 99Z',f:'M36 102V27H94M36 62H75',i:'M64 27V102',
     k:'M34 27V102M92 26L36 62 92 102',l:'M37 26V101H95',m:'M28 102V30L63 73 101 30V102'}
    face+=plate(m,21,18,86,91,8,true)+f.stroke(glyphs[style[0]]||'M35 64H93',q[4],9)
   }
   if(has('carved'))face+=knot+four(gem(m,24,24,.68))
   if(has('edged'))face+=frame(m)
   if(has('lumpy'))face+=four(gem(m,30,38,1))
   if(has('wise'))face+=f.eye(m)
   if(has('stern'))face+=plate(m,13,39,102,17)
   if(has('patient'))face+=ring(m,64,64,.88)
   if(has('knotted')||has('center_cut'))face+=knot
   if(has('edge_cut'))face+=plate(m,0,0,30,128,2)
   if(has('planked'))face=has('top')?end+bar(59):upright
   if(has('layered'))face=has('top')?end:rot(90,boards(m,6))
   if(has('mixed')&&!has('top'))face+=board(m,21,0,32,128,2)
   if(has('damaged')||has('chipped'))face+=path(m,0,'M12 0H19L41 42 32 67 64 99 25 67 34 44Z')
   if(has('nailed'))face+=four(pin(15,15,1.17))
   if(has('reinforced'))face+=bar(17,s)+bar(96,s)
   if(has('flower')||has('overgrown')||has('shroom'))face+=vine+(has('flower')?four(gem(q,24,24,.61)):'')
   return face
  }
  let body=woodwork
  if(has('detailed'))body+=four(gem(m,17,17,.8))
  if(has('polished'))body+=path(m,4,'M8 80L85 8H109L8 102Z')
  if(has('shifted'))body=repeat(4,i=>board(m,0,32*i,128,32,i+3))
  if(has('smooth'))body=boards(m,2)
  if(has('vertical'))body=rot(90,boards(m,has('fine')?8:5))
  else if(has('fine')||has('thin'))body=boards(m,8)
  else if(has('mosaic')||has('herringbone')||has('whirlwind'))body=pave(m,'windmill_weave')
  else if(has('brick')||has('stacked'))body=pave(m,'running_bond')
  else if(has('woven')||has('wicker')||has('laced'))body=pave(m,'basket_weave_paving')
  else if(has('diagonal')||has('slanted'))body=place(-28,-28,184,rot(has('slanted')?-45:45,boards(m,7)))
  else if(has('diamond')||has('versailles'))body=pave(m,'diamond_paving')
  else if(has('natural')||has('hewn'))body=boards(m,3)
  else if(has('tiled')||has('shavings'))body=pave(m,'square_paving')
  if(has('panel')||has('boxed')||has('enclosed'))body+=window
  if(has('enclosed'))body+=frame(m)
  if(has('double'))body=repeatGrid(2,2,()=>place(0,0,64,pave(m,'windmill_weave')))
  if(has('whirlwind'))body+=spin(4,gem(m,64,25,.82))
  if(has('mosaic'))body+=frame(m)
  if(has('versailles'))body+=cross
  if(has('thin'))body=boards(m,11)
  if(has('shavings'))body=woodwork+alpha(.7,repeatGrid(4,4,i=>rot(45*i,plate(m,0,0,32,32,3),16)))
  if(has('hewn'))body+=bar(92)
  if(has('wickered'))body+=ribs(3)
  if(has('laced'))body+=diagonal
  if(has('bricky'))body+=trim()
  if(has('stacked'))body=boards(m,7)
  if(has('cornered'))body+=four(path(m,2,'M0 0H35L0 35Z'))
  if(has('pegged'))body+=bar(96)
  if(has('ringed')||has('carved'))body+=ring(m,64,64,1.41)
  if(has('cross')||has('crated'))body+=cross
  if(has('railed')||has('tied')||has('shelved'))body+=bar(54)
  if(has('reinforced'))body+=bar(8,s)+bar(106,s)
  if(has('pegged')||has('nailed')||has('cornered'))body+=four(pin(15,15,1.3))
  return body+(id>=0||has('frame')||has('crated')||has('boxed')?trim():'')
 }
}
