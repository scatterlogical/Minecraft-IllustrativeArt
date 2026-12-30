module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {spark, chest, seal, machine, plate, ring, gear, gem, neutral, grid}=f
 const {v, y, d, e}=f.c

 const art={
  'block/crafting/quantum_structure_formed_face':()=>
   machine(d,gear(v,64,64,1.25)+spark(e)),
  'item/adv_pattern_encoder_curio':()=>
   seal(v,grid(27,27,4,4)),
  'item/quantum_armor':()=>
   chest(d),
  'item/quantum_armor_tint':()=>
   neutral(plate(y,29,55,70,18,3)+ring(y,64,63,.7)),
  'item/quantum_armor_tint_glowmask':()=>
   gem(y,64,63,.63),
 }
 return key=>art[key]?.()
}
