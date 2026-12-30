module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {heart, drop, book, mark, filter, slab, vent, machine, glass, pulse, plate, gear, pin, arrow,
  place, alpha}=f
 const {s, b, t, l, m}=f.c
 const animal=more=>pulse(more?8:9,(i,phase)=>machine(s,place(5,8,86,heart(m))+
  place(62,55,63,more?mark(l,'add'):arrow(t,64,64,1.8)))+pin(22+10*i,109,.88))
 const art={
  'block/animal_independence_selector_front_back':()=>
   animal(false),
  'block/animal_stock_increaser_front_back':()=>
   animal(true),
  'block/pink_slime_block':()=>
   slab(m)+alpha(.38,glass(m)),
  'block/simulated_hydroponic_bed_side':()=>
   vent(t)+plate(l,12,4,104,18,3),
  'gui/patchouli':()=>
   book(l),
  'item/hydroponic_simulation_processor':()=>
   filter(l,drop(t)),
  'item/machine_setting_copier':()=>
   filter(s,gear(b,64,64,1)),
  'item/machine_setting_copier_stored':()=>
   filter(b,gear(l,64,64,1)),
 }
 return key=>art[key]?.()
}
