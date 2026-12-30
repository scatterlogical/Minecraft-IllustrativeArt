module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {ingot, flange, inset, spin, round, spark, dust, rod, slab, pulse, eye, at, rot, repeat:n, path,
  gem, pin, four, alpha}=f
 const {b, t, y, q, d, m, h, j, g}=f.c
 const core=m=>slab(m)+inset(d)+flange(m,64,64,.9)+eye(t)
 const wind=angle=>pulse(11,(i,x)=>rot(angle,alpha(.62,n(3,j=>at((i*12+j*31)%165-40,23+j*32,
  path(q,5,'M-52 5L8 0 39 5 45 15 37 20 32 14 35 10 23 8Z'))))),1)
 const shell=spin(8,path(q,4,'M51 34L66 4 71 36Z',4))+round(q,64,64,1.01)+
  path(h,3,'M34 82L26 58 44 32 76 28 99 49 95 78 68 95 48 78 56 55 74 57 65 69 78 73 84 54 56 45 39 61Z',3)
 const art={
  'block/fake_active_conduit':()=>
   core(g),
  'block/mechanical_conduit':()=>
   core(b),
  'block/prismarine_alloy_block':()=>
   slab(t)+inset(g)+four(pin(20,20,1)),
  'block/wind':()=>
   wind(0),
  'block/wind_vertical':()=>
   wind(90),
  'item/calcium_rich_powder':()=>
   dust(q),
  'item/prismarine_alloy':()=>
   ingot(t),
  'item/prismarine_alloy_rod':()=>
   rot(42,rod(t,51,4,26,120)),
  'item/spiky_shell':()=>
   shell,
  'item/suspicious_rock':()=>
   round(y,64,64,1.14)+gem(t,75,38,.82)+spark(q,44,72,.4),
 }
 return key=>art[key]?.()
}
