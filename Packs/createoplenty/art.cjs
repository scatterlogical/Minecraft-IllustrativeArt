module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {paper}=f
 const {a, q, d}=f.c

 const art={
  'item/black_sand_paper':()=>
   paper(d),
  'item/orange_sand_paper':()=>
   paper(a),
  'item/white_sand_paper':()=>
   paper(q),
 }
 return key=>art[key]?.()
}
