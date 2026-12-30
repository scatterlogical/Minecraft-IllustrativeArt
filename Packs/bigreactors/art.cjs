module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {slab, vent, pulse, plate, four, repeat, ramp, ring, pin, arrow}=f
 const {s, t, l, a, d}=f.c
 const port=(color,angle,assembled)=>(assembled?slab(d):vent(s))+ring(s,64,64,1.42)+arrow(color,64,64,1.1,angle)
 const energized=ramp('31ed76')
 const charging=frame=>four(repeat(4,row=>{
  const color=frame===row+1?energized:t
  return plate(color,48+4*row,4+8*row,32-8*row,5,1)
 }))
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
   pulse(5,charging),
 }
 return key=>art[key]?.()
}
