module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {terminal, port, frame, drop, bolt, paper, book, box, mark, slab, gear, grid}=f
 const {s, b, t, r, y, q, d, u, g, o}=f.c

 const art={
  'aspect/read/list/network/craftingingredients':()=>
   box(o),
  'aspect/read/list/network/craftingjobs':()=>
   gear(t,64,64,1.31),
  'aspect/read/list/network/recipes':()=>
   book(b),
  'aspect/write/energy/craft':()=>
   bolt(b),
  'aspect/write/fluid/craft':()=>
   drop(u),
  'aspect/write/item/craft':()=>
   box(s),
  'aspect/write/recipe/craft':()=>
   paper(q),
  'part/crafting_writer_back':()=>
   slab(d)+frame(b),
  'part/crafting_writer_front_active':()=>
   port(t,mark(g,"yes")),
  'part/crafting_writer_front_error':()=>
   port(r,mark(r,"no")),
  'part/crafting_writer_front_inactive':()=>
   port(y,mark(y,"yes")),
  'part/interface_crafting':()=>
   terminal(t,gear(t,64,64,1.2)),
  'part/interface_crafting_attuned':()=>
   terminal(b,gear(b,64,64,1.2)),
  'part/interface_crafting_attuned_error':()=>
   terminal(r,mark(r,"no")),
  'part/interface_crafting_enumerated':()=>
   terminal(t,grid(28,28,4,4)),
 }
 return key=>art[key]?.()
}
