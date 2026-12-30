module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {eye, gear, neutral}=f
 const {t, v, y}=f.c

 const art={
  'gui/config-icon':()=>
   gear(v,64,64,1.36)+eye(t),
  'gui/config-icon-mono':()=>
   neutral(gear(y,64,64,1.36)+eye(y)),
 }
 return key=>art[key]?.()
}
