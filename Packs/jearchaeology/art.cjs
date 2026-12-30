module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {rod, rot, path, plate}=f
 const {b, q, m, e, h, k}=f.c
 const brush=rot(41,rod(h,54,44,20,77)+path(q,3,'M31 13L58 19 96 6 82 54H44Z',4)+
  path(q,1,'M74 18L87 12 77 50H67Z')+plate(b,42,44,44,21,5))
 const sniff=plate(m,13,35,102,68,18)+plate(k,30,54,21,30,5,true)+plate(k,76,54,21,30,5,true)+
  path(e,4,'M21 23L7 1 31 18Z M97 20L111 2 106 25Z')
 const art={
  'gui/emi/icon/brush':()=>
   brush,
  'gui/emi/icon/sniff':()=>
   sniff,
 }
 return key=>art[key]?.()
}
