module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {flange, coil, wheel, slab, vent, machine, paint:p, at, repeat:n, fill, ring, pin}=f
 const {s, b, r, d, o}=f.c
 const tread=fill(d,1)+n(4,i=>at(0,32*i,p(d,[
  [3,'M0 0L60 9V31L0 22Z M68 9L128 0V22L68 31Z',2],[4,'M2 2L58 10 8 8Z M70 11L125 2 115 9Z']])))
 const track=fill(d,1)+flange(d)+ring(s,64,64,.96)+pin(64,64,1.4)
 const art={
  'block/borehead_bearing_bottom':()=>
   slab(s)+flange(d),
  'block/borehead_bearing_gearbox':()=>
   machine(s,wheel(b)),
  'block/borehead_bearing_side':()=>
   vent(s),
  'block/custom_break_particles/suspension_mount':()=>
   coil(o),
  'block/custom_break_particles/wheel':()=>
   tread,
  'block/rockcutting_base':()=>
   slab(d)+flange(s),
  'block/rockcutting_wheel':()=>
   wheel(s),
  'block/suspension_0':()=>
   coil(r),
  'block/suspension_1':()=>
   coil(s),
  'block/tire/tire_0':()=>
   tread,
  'block/tire/tire_1':()=>
   track,
 }
 return key=>art[key]?.()
}
