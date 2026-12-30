module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, seal, mark, jewel, vent, machine, gear}=f
 const {b, v, y}=f.c

 const art={
  'block/altar_side':()=>
   vent(v),
  'block/altar_top':()=>
   machine(v,spark(b)),
  'item/_glyph_template_augment':()=>
   seal(y,mark(y,"add")),
  'item/_glyph_template_component':()=>
   seal(y,gear(y,64,64,1.2)),
  'item/_glyph_template_form':()=>
   seal(y,jewel(y)),
 }
 return key=>art[key]?.()
}
