module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {bolt, mark, fill}=f
 const {b, t, d}=f.c

 const art={
  'gui/sprites/energy':()=>
   mark(b,"bolt"),
  'gui/sprites/progress':()=>
   fill(t,3)+fill(t,4,0,0,128,22),
  'gui/sprites/progress_base':()=>
   fill(d,1)+fill(d,0,0,0,128,24),
 }
 return key=>art[key]?.()
}
