'use strict';
// Chisel item and menus use their original GUI palette and measurements.
module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {plate,path,fill,rot,pin,group,arrow,panel,slot,grid,inventory}=f
 const {b,s,h}=f.c
 const chisel=()=>rot(45,
  path(s,3,'M42 3H86L75 30 71 79H57L53 30Z',5)+path(s,5,'M44 5H84L81 13H48Z M49 17H59V63Z')+
  path(s,1,'M79 16L72 29 69 74H63L66 27Z')+plate(h,48,71,32,50,9)+plate(b,45,66,38,14,4)+
  path(h,4,'M53 82H59L54 108Z')+pin(64,110,.73))
 function interfaceArt(key){
  const cube=fill(s,2,0,202,48,48)+path(s,4,'M9 217L24 210 39 217 24 225Z')+
   path(s,3,'M9 217L24 225V242L9 234Z')+path(s,1,'M39 217L24 225V242L39 234Z')
  const layouts={
   chisel2gui:()=>panel(248,202)+slot(7,7,50)+grid(61,7,10,6)+inventory(70,119)+cube,
   chiselfabricgui:()=>panel(193,209)+grid(7,14,10,6)+arrow(b,16,133,.34,-90)+slot(7,144)+inventory(25,126),
   rei_recipes:()=>slot(45,16)+grid(0,55,6,10)
  }
  return {body:group('scale(2)',layouts[key]()),w:512,h:512}
 }
 return key=>key==='item/chisel'?chisel():interfaceArt(key)
}
