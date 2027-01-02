module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, seal, mark, jewel, vent, machine, gear}=f
 const {b, v, y}=f.c

 const art={
  'item/_glyph_template_augment':()=>
   seal(y,mark(y,"add")),
  'item/_glyph_template_component':()=>
   seal(y,gear(y,64,64,1.2)),
  'item/_glyph_template_form':()=>
   seal(y,jewel(y)),
 }
 return key=>art[key]?.()
}
