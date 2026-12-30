module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {b,q,l,j}=f.c
 return key=>f.ring(b,64,64,1.63)+f.spin(8,f.gem(l,64,17,.5))+
  f.rot(Number(key.slice(-2))*11.25,f.path(j,3,'M64 114L50 64 64 14 78 64Z',4)+
   f.path(q,4,'M64 19L53 64H75Z')+f.gem(b,64,64,.77))
}
