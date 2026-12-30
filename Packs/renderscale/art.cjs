module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {plate, gear, neutral}=f
 const {t, y}=f.c
 const config=color=>gear(color,64,64,1.36)+plate(color,41,49,46,30,5)
 const art={
  'gui/config-icon':()=>
   config(t),
  'gui/config-icon-mono':()=>
   neutral(config(y)),
 }
 return key=>art[key]?.()
}
