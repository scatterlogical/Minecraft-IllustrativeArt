// Round diagonal runs into broad cut-paper edges. Exclude sheets indexed by model UVs.
const {path}=require('../surface.cjs')
const {pigment,fade}=require('../details/materials.cjs')
function contour(grid,w,h){
 const edges=new Map()
 const on=(u,v)=>u>=0&&v>=0&&u<w&&v<h&&grid[v*w+u]
 function add(x,y,u,v){
  const start=y*(w+1)+x
  if(!edges.has(start))edges.set(start,[])
  edges.get(start).push(v*(w+1)+u)
 }
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  if(!on(x,y))continue
  if(!on(x,y-1))add(x,y,x+1,y)
  if(!on(x+1,y))add(x+1,y,x+1,y+1)
  if(!on(x,y+1))add(x+1,y+1,x,y+1)
  if(!on(x-1,y))add(x,y+1,x,y)
 }
 let d=''
 while(edges.size){
  const start=edges.keys().next().value
  const points=[]
  let k=start
  do{
   points.push([k%(w+1),Math.floor(k/(w+1))])
   const targets=edges.get(k)
   const next=targets.pop()
   if(!targets.length)edges.delete(k)
   k=next
  }while(k!==start)
  const mid=(a,b)=>((a[0]+b[0])*.5)+' '+((a[1]+b[1])*.5)
  d+='M'+mid(points.at(-1),points[0])
  for(let j=0;j<points.length;j++){
   const a=points[j],b=points[(j+1)%points.length]
   const p=points.at(j-1)
   if(a[0]*2===p[0]+b[0]&&a[1]*2===p[1]+b[1])continue
   d+='L'+mid(p,a)+'Q'+a.join(' ')+' '+mid(a,b)
  }
  d+='Z'
 }
 return d
}
function outline(groups,w,h,id){
 const mask=new Uint8Array(w*h)
 let art=''
 for(const [code,a,boxes] of groups){
  const grid=new Uint8Array(w*h)
  for(let i=0;i<boxes.length;i+=4){
   const x=boxes[i],y=boxes[i+1],b=boxes[i+2],t=boxes[i+3]
   for(let v=y;v<y+t;v++){
    grid.fill(1,v*w+x,v*w+x+b)
    mask.fill(1,v*w+x,v*w+x+b)
   }
  }
  art+=fade(a/100,path(pigment(code),contour(grid,w,h)))
 }
 const d=contour(mask,w,h)
 const fill=path('#25172a',d)
 const border='<path d="'+d+'" fill="none" stroke="#211329" stroke-width="'+(w/41)+'" stroke-linejoin="round"/>'
 const glow=path('#fffad8','M0 '+(.68*h)+'L'+(.78*w)+' 0H'+w+'L0 '+(.88*h)+'Z')
 const pen=fade(.51,path('url(#hatch)',d))+fade(.25,glow)
 const maskId='mask'+id
 return '<clipPath id="'+maskId+'">'+fill+'</clipPath><g id="pose'+id+'">'+fill+art+
  '<g clip-path="url(#'+maskId+')">'+pen+'</g>'+border+'</g>'
}
module.exports=outline
