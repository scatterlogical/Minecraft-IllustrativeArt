module.exports=kit=>{
 const f=require('../../Workshop/joinery.cjs')(kit)
 const {plate,rot,repeat,pin,ring,gem}=f
 const {s,h,b,q,d,l}=f.c
 return key=>{
  const [type]=key.split('/'),name=key.split('/').pop(),has=t=>name.includes(t)
  if(type==='item'){
   if(name==='buildtoolplusplus'){
    const frame=plate(h,2,2,124,11)+plate(h,2,114,124,11)+plate(h,2,10,12,107)+plate(h,114,10,12,107)
    const bricks=repeat(3,i=>repeat(3-i,j=>plate(i===2?q:b,14+i*16+34*j,98-16*i,32,16,3)))
    return frame+bricks+repeat(2,i=>plate(b,31+39*i,33,27,9,2)+plate(b,40+39*i,24,9,27,2))+
     f.four(pin(10,10,.79))
   }
   if(has('barrel'))return rot(has('onside')?90:0,plate(h,20,8,88,112,16)+repeat(2,i=>plate(d,17,21+i*71,94,12)))
   if(has('door'))return plate(l,35,6,58,116)+ring(h,64,36,.57)+pin(79,72,.86)
   if(has('caliper'))return rot(36,plate(s,54,9,14,114)+repeat(2,i=>plate(s,32,18+i*44,66,12)))
   return rot(38,plate(h,57,28,14,93)+ring(has('gold')?b:s,64,31,.73)+gem(has('tag')?l:has('shape')?s:b,64,31,.89))
  }
  throw Error(key)
 }
}
