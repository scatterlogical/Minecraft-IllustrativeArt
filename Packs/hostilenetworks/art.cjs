module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {terminal, port, bolt, seal, filter, figure, pulse, plate, arrow}=f
 const {s, b, l, r, a, v, k, g}=f.c
 const screen=pulse(31,(i,x)=>terminal(v,figure(k)+plate(g,11,7+i*3.6,106,9,2)),2)
 const dir=(color,angle)=>arrow(color,64,64,1.84,angle)
 const fab=(color,angle)=>seal(color,dir(color,angle))
 const art={
  'block/data_center_io_port_energy':()=>
   port(b,bolt(a)),
  'block/data_center_io_port_inputs':()=>
   port(l,arrow(l,64,64,1.6,90)),
  'block/data_center_io_port_models':()=>
   port(v,figure(v)),
  'block/data_center_io_port_outputs':()=>
   port(r,arrow(r,64,64,1.6,-90)),
  'block/data_center_north':()=>
   screen,
  'gui/sprites/widget/fab_left':()=>
   fab(s,180),
  'gui/sprites/widget/fab_left_hovered':()=>
   fab(b,180),
  'gui/sprites/widget/fab_right':()=>
   fab(s,0),
  'gui/sprites/widget/fab_right_hovered':()=>
   fab(b,0),
  'gui/sprites/widget/left':()=>
   dir(s,180),
  'gui/sprites/widget/left_hovered':()=>
   dir(b,180),
  'gui/sprites/widget/right':()=>
   dir(s,0),
  'gui/sprites/widget/right_hovered':()=>
   dir(b,0),
  'item/fab_directive':()=>
   filter(k,figure(v)),
 }
 return key=>art[key]?.()
}
