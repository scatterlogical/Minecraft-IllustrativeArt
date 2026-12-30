module.exports=kit=>{
 const f=require('../../Workshop/forge.cjs')(kit)
 const {wheel, machine, pulse, rot, plate, pin, boards}=f
 const {s, w, d, h}=f.c
 const side=color=>boards(color,4)+plate(s,0,13,128,18,4)+pin(15,22,1)+pin(113,22,1)
 const top=color=>boards(color,4)+plate(d,53,9,22,110,5,true)+plate(s,60,17,8,94,2)
 const art={
  'block/saw_blade':()=>
   pulse(2,i=>rot(15*i,wheel(s))),
  'block/saw_bottom':()=>
   boards(w),
  'block/saw_front':()=>
   machine(w,wheel(s)),
  'block/saw_middle':()=>
   side(w),
  'block/saw_side':()=>
   rot(90,side(w)),
  'block/saw_top':()=>
   top(w),
  'block/sawmill_bottom':()=>
   boards(h),
  'block/sawmill_front':()=>
   machine(h,wheel(s)),
  'block/sawmill_middle':()=>
   side(h),
  'block/sawmill_side':()=>
   rot(90,side(h)),
  'block/sawmill_top':()=>
   top(h),
 }
 return key=>art[key]?.()
}
