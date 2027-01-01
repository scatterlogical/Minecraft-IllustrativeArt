module.exports=kit=>{
 const f=require('../../Workshop/fabric.cjs')(kit)
 const {extra,color,cushion,candle,strings,plate,path,rot,place,pin,seal,box,rod,paint,at,group}=f
 const {b,q,h,d}=f.c
 return key=>{
  const m=color(extra,key),has=fragment=>key.includes(fragment)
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
  throw Error(key)
 }
}
