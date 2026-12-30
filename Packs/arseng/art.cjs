module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {drive, terminal, port, frame, inset, jar, book, jewel, glass, plate, arrow, place}=f
 const {s, b, t, v, d, m}=f.c

 const art={
  'block/me_source_jar':()=>
   glass(v)+frame(b)+place(22,21,84,jar(v)),
  'block/source_acceptor':()=>
   port(v,arrow(m,64,64,1.7)),
  'block/source_drive_cell':()=>
   terminal(v,jewel(m)),
  'item/portable_source_cell_housing':()=>
   plate(t,15,4,98,19,5)+plate(s,9,17,110,101,13)+inset(d,24),
  'item/source_cell_housing':()=>
   plate(s,9,17,110,101,13)+inset(d,24),
  'item/source_storage_cell_16k':()=>
   drive("source",2,"disk"),
  'item/source_storage_cell_1k':()=>
   drive("source",0,"disk"),
  'item/source_storage_cell_256k':()=>
   drive("source",4,"disk"),
  'item/source_storage_cell_4k':()=>
   drive("source",1,"disk"),
  'item/source_storage_cell_64k':()=>
   drive("source",3,"disk"),
  'part/p2p_tunnel_source':()=>
   port(v,jewel(m)),
  'part/p2p_tunnel_spell':()=>
   port(v,book(b)),
 }
 return key=>art[key]?.()
}
