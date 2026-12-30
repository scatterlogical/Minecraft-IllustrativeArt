module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {fill, plate, alpha}=f
 const {t, l, r, d}=f.c
 const toggle=(color,x)=>plate(d,0,8,128,112,11,true)+plate(color,x,14,62,100,8)
 const art={
  'gui/sprites/widget/button/toggle_off':()=>
   toggle(r,5),
  'gui/sprites/widget/button/toggle_on':()=>
   toggle(l,61),
  'gui/sprites/widget/selection_list/background':()=>
   fill(d,1),
  'gui/sprites/widget/selection_list/item_enabled_selected':()=>
   alpha(.6,plate(t,1,1,126,126,5)),
 }
 return key=>art[key]?.()
}
