module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {round, spark, bolt, flask, plate, place}=f
 const {t, v, d}=f.c

 const art={
  'ender_battery':()=>
   plate(d,28,16,72,102,8)+plate(t,45,7,38,16,4)+place(27,31,73,bolt(t)),
  'ender_flask':()=>
   flask(v),
  'pearl_chemical':()=>
   round(t,64,64,1.13)+spark(v),
 }
 return key=>art[key]?.()
}
