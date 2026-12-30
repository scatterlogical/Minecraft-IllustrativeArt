// Order of neighbours in the mask: up, down, left, right, NE, NW, SW, SE.
// Create AllCTTypes, 1.21.1. A corner connects only between two connected sides.
function omni(mask){
 const [u,d,l,r,ne,nw,sw,se]=Array.from({length:8},(_,i)=>(mask>>i)&1)
 if(ne&&!(u&&r)||nw&&!(u&&l)||sw&&!(d&&l)||se&&!(d&&r))return -1
 let x=u+d*2,y=l+r*2
 if(u+d+l+r===4)return x+ne+2*nw+8*(y+sw+2*se)
 if(u+d+l+r===3){
  if(!r&&(nw||sw))return 31+sw+2*nw
  if(!l&&(ne||se))return 39+se+2*ne
  if(!d&&(nw||ne))return 47+nw+2*ne
  if(!u&&(sw||se))return 55+sw+2*se
 }
 if(u+d+l+r===2&&(ne||nw||sw||se))x+=3
 return x+8*y
}
const masks=Array(64).fill(0)
const used=new Set()
for(let mask=0;mask<256;mask++){
 const index=omni(mask)
 if(index===-1)continue
 if(index>63||used.has(index))throw Error('Conflicting connection '+index)
 used.add(index)
 masks[index]=mask
}
if(used.size!==47)throw Error('Incomplete corner coverage')
const layouts={
 omni:masks,
 rectangle:Array.from({length:16},(_,i)=>[0,8,12,4][i%4]+[2,3,1,0][i>>2]),
 across:[0,12,8,4],
 vertical:[0,1,2,3]
}
// Render the shared centre once. Each reachable tile adds its exposed rims and recessed corner joins.
module.exports=(f,type,body,edge,corner)=>{
 const cells=layouts[type]
 if(!cells)throw Error(type)
 const row=Math.sqrt(cells.length),size=64
 const ref=id=>'<use xlink:href="#'+id+'"/>'
 const definition=(id,svg)=>'<g id="'+id+'">'+svg+'</g>'
 const clip='<clipPath id="bounds"><rect width="128" height="128"/></clipPath>'
 const defs='<defs>'+clip+definition('tile',body)+definition('rim',edge)+definition('join',corner)+'</defs>'
 const tiles=cells.map((mask,i)=>{
  const sides=[1,8,2,4]
  let art=ref('tile')
  for(let j=0;j<4;j++){
   if(!(mask&sides[j]))art+=f.rot(j*90,ref('rim'))
   const pair=sides[j]|sides[(j+1)%4]
   if(type==='omni'&&(mask&pair)===pair&&!(mask&[16,128,64,32][j]))art+=f.rot(j*90,ref('join'))
  }
  return f.at(i%row*128,Math.floor(i/row)*128,'<g clip-path="url(#bounds)">'+art+'</g>')
 }).join('')
 return {body:defs+f.group('scale(.5)',tiles),w:row*size}
}
module.exports.layouts=layouts
