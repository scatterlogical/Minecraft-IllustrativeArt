module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {helm, boot, chest, mark, path, plate, gem}=f
 const {s, y}=f.c
 const legs=path(y,3,'M21 9H107V115H74L68 55H59L53 115H21Z',6)+plate(y,18,9,92,23,4)+plate(s,51,10,27,20)
 const shield=path(y,3,'M12 23L64 6 116 23 107 86 64 120 21 86Z',6)+
  path(y,1,'M64 18L103 31 96 78 64 105Z')+gem(s,64,56,1.13)
 const art={
  'gui/item_equip_slots/boots':()=>
   boot(y),
  'gui/item_equip_slots/chestplate':()=>
   chest(y),
  'gui/item_equip_slots/helmet':()=>
   helm(y),
  'gui/item_equip_slots/leggings':()=>
   legs,
  'gui/item_equip_slots/mainhand':()=>
   mark(y,"sword"),
  'gui/item_equip_slots/offhand':()=>
   shield,
 }
 return key=>art[key]?.()
}
