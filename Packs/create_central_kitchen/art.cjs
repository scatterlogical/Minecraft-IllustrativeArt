module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {fire}=f
 const {v}=f.c

 const art={
  'particle/super_dungeon_flame':()=>
   fire(v),
 }
 return key=>art[key]?.()
}
