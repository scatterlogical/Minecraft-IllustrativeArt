module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {flask, box, mark, filter, figure, eye}=f
 const {s, b, w, t, l, r, v, d}=f.c

 const art={
  'item/block_filter':()=>
   filter(s,box(w)),
  'item/lifeless_filter':()=>
   filter(d,mark(r,"no")),
  'item/mob_filter':()=>
   filter(l,eye(l)),
  'item/player_filter':()=>
   filter(t,figure(b)),
  'item/potion_filter':()=>
   filter(v,flask(v)),
 }
 return key=>art[key]?.()
}
