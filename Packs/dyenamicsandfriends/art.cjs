module.exports=kit=>{
 const f=require('../../Workshop/fabric.cjs')(kit)
 const {extra,color,curtain,cushion,candle,strings,fill,plate,path,rot,repeat,gem,at,group,paint,frame,
  four,ring,glass,alpha,place,rod,mirror,spin,boards,fire,flange,seal,pin,round,box,pave}=f
 const {b,q,d,h,r,s,t}=f.c
 return key=>{
  const m=color(extra,key),has=fragment=>key.includes(fragment)
  const is=end=>key.endsWith(end)
  const trim=plate(b,0,10,128,6,2)+plate(b,0,112,128,6,2)
  const fabric=fill(m,3)+repeat(8,i=>at(i*16,0,path(m,2,'M0 0H3L7 128H4Z')))
  if(key.startsWith('item/')){
   if(has('string_curtain'))return place(13,10,104,strings(m,'top'))
   if(has('super_candle'))return candle(m,true)
   if(has('candle_holders'))return place(15,2,98,candle(m))+plate(b,19,83,90,16,6)+plate(b,36,99,56,17,4)
   if(has('chalk_box'))return box(m)+place(34,25,69,rot(35,rod(q,50,12,28,104)))
   if(has('chalk'))return rot(42,rod(m,44,10,40,106)+plate(m,44,7,40,21,7))
   if(has('cushion'))return rot(-14,at(12,25,group('scale(.81 .62)',cushion(m))))
   if(has('sheet'))return rot(-15,plate(m,10,32,107,72,9)+plate(m,9,23,107,62,9)+plate(q,34,21,17,81))
   if(has('rune'))return seal(m,path(q,5,'M23 30L65 8 104 48 71 78V115H53V47H73V56L83 47 62 30 38 45Z',5))
   if(has('hammocks'))return paint(m,[[3,'M6 26L44 61 81 63 121 26 97 88 59 105 29 91Z',5],
    [4,'M17 43L42 69 82 70 103 52 87 81 52 87Z']])+pin(11,29,1.3)+pin(116,29,1.3)
  }
  if(has('/string_curtain/'))return strings(m,key)
  if(has('/curtain/'))return curtain(m,key)
  if(has('/sofa/')){
   const edge=is('middle')?'':is('inner')?'tr':is('side')?'rl':is('front')?'b':
    is('corner')?'br':is('edge')?'l':is('_1')?'tl':is('_2')?'tr':is('seat_back')?'t':'trbl'
   return cushion(m,edge)+(is('/back')||is('_back')&&!is('seat_back')?plate(h,0,111,128,17,3):'')
  }
  if(has('stool/')||has('/cushion/'))return is('side')?fabric+trim:cushion(m)
  if(has('lamp/')||has('paper_lamp')){
   if(is('top'))return fill(m,3)+frame(h)+flange(b,64,64,.7)
   return fabric+trim+repeat(4,i=>plate(h,i*32,0,3,128,1))
  }
  if(has('super_candle'))return fill(m,3)+repeat(5,i=>plate(m,4+i*25,0,18,26+i*29%70,8))+
   (has('_lit_')?place(34,5,60,fire(b)):'')
  if(has('porcelain'))return fill(m,3)+four(path(m,4,'M5 45L9 9 79 4 20 15Z'))
  if(has('amphora')){
   if(is('top'))return fill(m,3)+ring(m,64,64,1.63)
   return fill(m,3)+trim+repeat(5,i=>gem(m,i*26+11,63,.62))+(is('front')?ring(b,64,64,1.21):'')
  }
  if(has('/plate/'))return fill(m,3)+ring(m,64,64,1.67)+ring(b,64,64,1.36)+spin(6,gem(m,64,40,.49))
  if(has('/glazedresymmetry/')){
   const column=has('pillar')&&!is('top')
   return fill(m,3)+(column?fabric+trim:frame(m))+spin(column?4:8,gem(m,64,28,1.07))+
    gem(b,64,64,1.06)+(is('side')?four(pin(12,12,1)):'')
  }
  if(has('crystal_glass')){
   const face=alpha(.34,fill(m,3))+glass(m)
   if(is('pane_top'))return fill(m,3)+plate(m,0,46,128,36,4)
   return (is('rot')?rot(90,face):face)+(is('out')?frame(m):is('_in')?four(gem(m,64,7,.38)):'')
  }
  if(has('petrified'))return pave(m,'honeycomb_paving')+(is('side')?trim:is('top')?frame(m):'')
  if(has('painted_planks'))return boards(m,5)
  if(has('hammocks'))return fabric+trim
  if(has('/presents/')){
   if(has('_inside_'))return fill(m,1)+frame(m)
   const ribbon=plate(b,49,0,30,128,4)+plate(b,0,49,128,30,4)
   const knot=ring(b,39,64,.67)+ring(b,89,64,.67)+gem(r,64,64,.82)
   return fill(m,3)+ribbon+(has('_side_')?plate(m,0,24,128,6,2):has('_bottom_')?'':knot)+
    (has('trapped')?four(gem(r,16,16,.53)):'')
  }
  if(has('/sacks/')){
   if(is('open'))return fill(m,0)+frame(m)
   return fabric+(is('front')?trim+plate(q,38,40,52,45,5):is('bottom')?frame(m):
    is('closed')?plate(h,0,30,128,13,3)+ring(b,64,40,.56):ring(m,64,64,1.2))
  }
  throw Error(key)
 }
}
