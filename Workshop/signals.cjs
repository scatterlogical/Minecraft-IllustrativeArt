// Both mods use the same gate outlines. A small output circle denotes inversion.
module.exports=kit=>{
 const f=require('./flight.cjs')(kit)
 const {q,d}=f.c
 const gate=(name,ink=q)=>{
  const id=name.split('_')[0],inverted=['not','nand','nor','xnor'].includes(id)
  const triangle=id==='not'||id==='diode'
  const outline=triangle?'M29 19L97 64 29 109Z':id.endsWith('and')?
   'M28 21H58A43 43 0 0 1 58 107H28Z':'M27 21Q80 20 101 64Q80 108 27 107Q53 64 27 21Z'
  return f.line(ink,triangle?'M6 64H44M84 64H122':'M6 43H51M6 85H51M84 64H122',6)+
   f.path(ink,4,outline,6)+(inverted?f.round(d,104,64,.26)+f.round(ink,104,64,.13):'')+
   (id.startsWith('x')?f.line(ink,'M13 21Q39 64 13 107',5):'')+(id==='diode'?f.plate(ink,96,19,9,90):'')
 }
 const disk=c=>f.plate(c,9,9,110,110,10)+f.plate(d,31,9,66,43)+f.plate(q,69,14,16,32)+
  f.plate(q,23,64,82,54)+f.plate(c,30,72,68,12)+f.plate(d,31,96,44,5)
 return {...f,gate,disk}
}
