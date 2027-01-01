// Inventory only. The placed decorations use the local block recipes.
module.exports=kit=>{
 const f=require('../../Workshop/fabric.cjs')(kit)
 const {path,at,repeat,rot}=f
 const {q,j}=f.c
 const candy=path(j,3,'M18 111V32L36 9H90L111 32V60H86V37L47 36V111Z',4)+
  repeat(3,i=>at(0,i*24,path(q,4,'M20 49L45 36V46L20 60Z')))
 return key=>{
  if(key==='item/candy_cane')return at(4,14,rot(23,candy),.94)
  throw Error(key)
 }
}
