// DnDecorBlocks and BlockPattern bind each connected sprite to a particular Create layout.
module.exports=(f,swatches)=>{
 const sheet=require('../../Workshop/connections.cjs')
 const {plate,repeat,path,fill,at,rot,gem,mirror,pin,group}=f
 const {s,b,d,h,q}=f.c
 function belt(m,diagonal){
  // FullBeltRenderer scrolls by 3/8 or 1/2 of the 256-unit strip.
  const pitch=diagonal?24:32
  const slat=plate(m,0,0,128,pitch,3)+fill(d,1,0,0,128,3)+
   path(m,4,'M18 6L72 8 26 11Z')+pin(12,pitch/2,.58)+pin(116,pitch/2,.58)
  return {h:256,body:fill(d,2,0,0,128,256)+repeat(12,i=>at(0,i*pitch,slat))+
   fill(d,2,0,0,6,256)+fill(d,2,122,0,6,256)}
 }
 return (key,type)=>{
  const name=key.split('/').pop()
  const has=x=>key.includes(x)
  const tone=f.match(swatches,name)?f.color(swatches,name):has('zinc')?s:has('belt')?h:s
  if(type==='straight'||type==='diagonal')return belt(tone,type==='diagonal')
  const m=has('bottom')?tone.map((v,i)=>tone[Math.max(0,i-1)]):tone
  const rim=plate(m,0,0,128,12,2)+fill(m,1,0,11,128,2)+pin(24,6,.55)+pin(104,6,.55)
  const corner=path(m,2,'M108 0H128V20L119 18 110 9Z',2)+pin(121,7,.66)
  const grain=path(m,4,'M10 42L82 13 60 26Z M46 108L116 64 102 83Z')
  const ribs=repeat(4,i=>plate(m,5+32*i,0,22,128,3))
  const diagonal=path(m,2,'M0 0H9L128 119V128H119L0 9Z')+path(m,4,'M3 0H9L128 119V125Z')
  const mesh=diagonal+mirror(128,diagonal)
  let art=fill(m,3)+grain
  if(has('grate')||has('catwalk')){
   const unit=group('scale(.25)',mesh+gem(m,64,64,1.07))
   art=f.repeatGrid(4,4,()=>unit)+(has('inner')?plate(m,60,0,8,128,1):'')
   if(has('ornate'))art+=f.four(gem(b,64,26,.73))
  }else if(has('glass')){
   art=f.alpha(.4,path(q,4,'M2 51L49 4H62L4 62Z M68 127L127 68V79L79 127Z'))+
    (has('_end')?mesh:gem(b,64,64,.65))
  }else if(has('girder')||has('beam')||has('support')){
   art=has('_top')?fill(d,2)+plate(m,16,16,96,96,10)+mesh+pin(64,64,1.33):
    mesh+plate(m,0,0,15,128,3)+plate(m,113,0,15,128,3)+pin(64,64,1.51)
   if(has('diagonal'))art+=f.four(plate(d,45,15,38,11,2))
  }else if(has('deepslate')||has('checker')){
   art=fill(d,1)+f.repeatGrid(4,4,i=>plate(has('checker')&&(i+(i>>2))%2?d:m,0,0,32,32,4))
  }else if(has('stone_metal')){
   art=fill(d,2)+path(m,3,'M10 36L50 12 111 21 122 87 92 117 21 105Z',3)+grain+gem(d,64,64,1.22)
  }else if(has('metal')||has('plating')){
   art+=type==='rectangle'||has('_side')?ribs:has('_top')?f.four(pin(24,24,.68)):
    plate(m,25,25,78,78,8,true)+f.four(plate(d,58,21,12,8,2))
  }else if(has('/pillar/'))art+=ribs
  else if(has('/layered/'))art+=rot(90,ribs)
  else if(has('/cap/'))art+=plate(m,22,22,84,84,7,true)
  else throw Error(key)
  return sheet(f,type,art,rim,corner)
 }
}
