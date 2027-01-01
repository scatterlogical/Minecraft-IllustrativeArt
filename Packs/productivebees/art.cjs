// Honey supers, landing ledges, cut comb and apiary tools.
module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {plate,fill,rot,board,boards,pin,repeat,gem,paint,at,neutral,path,place}=f
 const {b,s,a,d,q,h,e,y,v}=f.c
 const wing=path(e,4,'M57 61L28 48 17 18 38 8 55 22 65 57Z',4)+path(q,5,'M23 19L38 13 49 26 34 20Z')
 const bee=m=>wing+f.mirror(128,wing)+path(d,1,'M21 70L3 78 22 85Z',3)+plate(m,14,44,102,63,19)+
  repeat(2,i=>plate(d,33+i*25,45,14,61,4))+plate(d,89,58,14,21,6)+pin(94,63,.58)+path(d,1,'M88 88L108 85 99 94Z')
 return key=>{
  const [type,kind,part,species,last]=key.split('/')
  if(type==='item'){
   if(kind==='iron_bee')return bee(s)
   if(kind==='all_bees')return place(5,3,79,bee(b))+place(43,45,84,bee(a))
   if(kind==='honey_bucket2')return f.bucket(s,a)
   if(kind==='honey_treat_type')return neutral(rot(31,plate(h,57,50,14,74)+
    repeat(4,i=>plate(a,32,7+i*15,64,17,7))))
   if(kind==='obsidian_shard')return rot(21,path(d,2,'M26 83L55 8 102 31 85 98 52 119Z',5)+
    path(v,2,'M55 13L44 87 84 94 62 76 98 33Z')+path(v,5,'M31 81L52 19 40 77Z'))
  }
  throw Error(key)
 }
}
