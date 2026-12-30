module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {rod, box, paint:p, rot, plate, place}=f
 const {w, t, h, j}=f.c
 const boat=(color,cargo)=>p(color,[[2,'M5 49L43 31 113 29 123 42 104 82 48 102 14 84Z',5],
  [0,'M12 48L45 36 110 33 94 54 46 69Z'],[4,'M8 54L45 74 117 42 99 65 46 83Z'],
  [1,'M14 74L49 89 107 67 100 80 49 97Z']])+rot(38,rod(h,55,36,10,85)+plate(color,50,98,21,21,3))+
  (cargo?place(30,5,70,box(w)):'')
 const art={
  'item/crimson_boat':()=>
   boat(j,false),
  'item/crimson_chest_boat':()=>
   boat(j,true),
  'item/warped_boat':()=>
   boat(t,false),
  'item/warped_chest_boat':()=>
   boat(t,true),
 }
 return key=>art[key]?.()
}
