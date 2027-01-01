module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {pulse, plate, four, repeat, ramp}=f
 const {t}=f.c
 const energized=ramp('31ed76')
 const charging=frame=>four(repeat(4,row=>{
  const color=frame===row+1?energized:t
  return plate(color,48+4*row,4+8*row,32-8*row,5,1)
 }))
 const art={
  'gui/multiblock/charging':()=>
   pulse(5,charging),
 }
 return key=>art[key]?.()
}
