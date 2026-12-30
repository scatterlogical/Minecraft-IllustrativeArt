// Clockwise joined edges from north, then inside corners from NW. Full cell 41 is unused.
const layouts={
 pieced:[5,1,[0,15,5,10,15],[0,0,0,0,15]],
 simple:[4,4,[0,15,4,8, 10,5,2,1, 7,14,6,12, 11,13,3,9]],
 full:[8,6,[
  0,2,10,8,6,12,7,14, 4,6,14,12,3,9,11,13, 5,7,15,13,7,14,7,14,
  1,3,11,9,11,13,11,13, 15,15,15,15,15,15,15,15, 15,15,15,15,15,15,15,15
 ],[
  0,0,0,0,4,8,6,12, 0,0,0,0,2,1,3,9, 0,0,0,0,4,8,2,4,
  0,0,0,0,2,1,1,8, 5,15,9,3,11,7,4,8, 10,0,12,6,13,14,2,1
 ]],
 sheet:[2,2,[15,5,10,15],[0,0,0,15]]
}
module.exports=(f,ns,key,rule,centre,edge,corner)=>{
 const {at,rot,repeat}=f
 const tile=(edges,corners)=>repeat(4,i=>rot(i*90,
  (edges&(1<<i)?'':edge)+(corners&(1<<i)?corner:'')))
 const defs='<defs><clipPath id="cell"><path d="M0 0H128V128H0Z"/></clipPath>'+
  '<g id="centre">'+centre+'</g></defs>'
 const draw=(mask,notches=0)=>'<g clip-path="url(#cell)"><use xlink:href="#centre"/>'+tile(mask,notches)+'</g>'
 if(rule==='SOLID'||rule==='CUTOUT'){
  const ctm={ctm_version:1,type:'ctm',layer:rule,textures:[ns+':'+key+'_ctm']}
  return {body:defs+draw(0),mcmeta:{ctm}}
 }
 const [cols,rows,masks,notches=[]]=layouts[rule]
 const body=defs+masks.map((mask,i)=>at(i%cols*128,Math.floor(i/cols)*128,draw(mask,notches[i]))).join('')
 const result={w:cols*128,h:rows*128,body}
 if(rule==='sheet')return {...result,companion:true}
 const fusion={type:'connecting',layout:rule}
 if(ns==='rechiseledcreate'){
  fusion.connections={type:'false'}
  if(rule==='full')delete fusion.layout
 }
 return {...result,mcmeta:{fusion}}
}
