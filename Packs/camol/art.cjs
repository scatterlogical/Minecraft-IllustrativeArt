module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {eye, paint:p}=f
 const {l, h}=f.c

 const art={
  'item/camo_item':()=>
   p(l,[[3,"M7 55L36 15 83 11 117 42 100 97 41 117 11 85Z",5],
    [1,"M12 57L51 40 77 59 42 73 16 83Z M46 113L62 82 105 60 95 94Z"]])+eye(h),
 }
 return key=>art[key]?.()
}
