module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {slab, vent, pulse, plate, ring, pin, arrow}=f
 const {s, t, l, a, d}=f.c
 const port=(color,angle,assembled)=>(assembled?slab(d):vent(s))+ring(s,64,64,1.42)+arrow(color,64,64,1.1,angle)
 const art={
  'block/energizer/powerportfe_active_assembled_input':()=>
   port(l,0,true),
  'block/energizer/powerportfe_active_assembled_input_connected':()=>
   port(l,0,true)+pin(32,26,1.05),
  'block/energizer/powerportfe_active_assembled_output':()=>
   port(a,180,true),
  'block/energizer/powerportfe_active_assembled_output_connected':()=>
   port(a,180,true)+pin(32,26,1.05),
  'block/energizer/powerportfe_active_input':()=>
   port(l,0,false),
  'gui/multiblock/charging':()=>
   pulse(7,i=>plate(d,7,43,114,42,5)+plate(t,10,47,13+i*15,34,3)),
 }
 return key=>art[key]?.()
}
