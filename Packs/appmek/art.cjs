module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {drive, port, inset, flask, plate}=f
 const {s, t, l, d}=f.c

 const art={
  'item/chemical_cell_housing':()=>
   plate(s,9,17,110,101,13)+inset(d,24),
  'item/chemical_storage_cell_16k':()=>
   drive("chemical",2,"disk"),
  'item/chemical_storage_cell_1k':()=>
   drive("chemical",0,"disk"),
  'item/chemical_storage_cell_256k':()=>
   drive("chemical",4,"disk"),
  'item/chemical_storage_cell_4k':()=>
   drive("chemical",1,"disk"),
  'item/chemical_storage_cell_64k':()=>
   drive("chemical",3,"disk"),
  'item/portable_chemical_cell_16k':()=>
   drive("chemical",2,"portable"),
  'item/portable_chemical_cell_1k':()=>
   drive("chemical",0,"portable"),
  'item/portable_chemical_cell_256k':()=>
   drive("chemical",4,"portable"),
  'item/portable_chemical_cell_4k':()=>
   drive("chemical",1,"portable"),
  'item/portable_chemical_cell_64k':()=>
   drive("chemical",3,"portable"),
  'item/portable_chemical_cell_housing':()=>
   plate(t,15,4,98,19,5)+plate(s,9,17,110,101,13)+inset(d,24),
  'part/p2p_tunnel_chemical':()=>
   port(l,flask(l)),
 }
 return key=>art[key]?.()
}
