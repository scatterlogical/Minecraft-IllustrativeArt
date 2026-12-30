module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {mark, figure, gear, place}=f
 const {s, b, t, l, r, v, e}=f.c
 const pair=place(0,9,79,figure(t))+place(48,9,79,figure(v))
 const art={
  'accept':()=>
   mark(l,"yes"),
  'add':()=>
   mark(t,"add"),
  'cancel':()=>
   mark(r,"no"),
  'chat':()=>
   mark(e,"chat"),
  'members':()=>
   pair,
  'settings':()=>
   gear(s,64,64,1.32),
  'teams':()=>
   pair+place(27,35,76,figure(b)),
 }
 return key=>art[key]?.()
}
