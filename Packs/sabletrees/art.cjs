module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {handle, hook, rot}=f
 const {s, h}=f.c
 const art={
  'item/hook_handle':()=>
   rot(38,handle(h)),
  'item/hook_head':()=>
   rot(38,hook(s)),
  'item/log_hook':()=>
   rot(38,handle(h)+hook(s)),
 }
 return key=>art[key]?.()
}
