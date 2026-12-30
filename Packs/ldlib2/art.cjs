// Match the emissive mask to the windings and cut the same edge channels in both layers.
const neighbours=require('../../Workshop/neighbours.cjs')
module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {fill,path,repeat,rot}=f
 const {s,o,a}=f.c
 return (key,rule)=>{
  if(!key.includes('machine_coil_cupronickel'))throw Error(key)
  const bloom=key.includes('_bloom')
  if(bloom){
   const layer=(x,y,corner=false)=>repeat(5,i=>{
    const left=corner&&(i===0||i===4)?12:x
    const top=Math.max(y,i*26+6)
    const bottom=Math.min(128-y,i*26+12)
    return bottom<=top?'':fill(a,4,left,top,128-2*left,bottom-top)
   })
   if(rule==='sheet')return {w:256,h:256,companion:true,body:
    layer(0,0)+f.at(128,0,layer(12,0))+f.at(0,128,layer(0,12))+f.at(128,128,layer(0,0,true))}
   return layer(12,12)
  }
  const winding=repeat(5,i=>{
   const y=i*26
   return fill(o,1,0,y,128,24)+fill(o,3,0,y+3,128,16)+fill(a,4,0,y+6,128,6)+
    path(o,5,'M16 '+(y+4)+'h39l-9 4H10Z')
  })
  const body=fill(s,0)+winding
  const rail=fill(s,0,0,0,128,12)+fill(s,2,0,1,128,7)+fill(s,4,0,1,128,2)
  const pin=fill(s,0,0,0,12,12)+fill(s,3,1,1,8,8)
  if(rule==='sheet')return neighbours(f,'ldlib2',key,rule,body,rail,pin)
  return body+repeat(4,i=>rot(i*90,rail))
 }
}
