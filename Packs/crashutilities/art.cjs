module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {paper, box, mark, repeat:n, plate}=f
 const {s, b, r, q}=f.c

 const art={
  'gui/invseetab':()=>
   box(b),
  'gui/listtab':()=>
   n(3,i=>plate(s,9,19+i*34,110,20,3)),
  'gui/maptab':()=>
   paper(q)+mark(r,"no"),
 }
 return key=>art[key]?.()
}
