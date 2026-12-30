// Paired trail layers stay neutral so the client can colour the core and wake independently.
const {at,path}=require('../../Workshop/surface.cjs')
module.exports=()=>key=>{
 const [,layer,action,angle,number]=key.match(/^particle\/(top|bot)(stab|slash(45|90|180|270|360))_(\d+)$/)
 const core=layer==='top',t=(Number(number)-1)/(Number(angle)>180?6:5)
 const thickness=(core?5:14)*(.28+.72*Math.sin(.35+2.65*t))
 const opacity=(core?.96:.46)*(1-.73*t*t)
 const white=core?'#ffffff':'#dde7ff'
 function arc(radius,width,start,end){
  const points=[]
  for(let i=0;i<=48;i++){
   const a=i/48,theta=(start+(end-start)*a)*Math.PI/180
   const z=radius-width*(.07+.93*Math.sin(Math.PI*a)**.75)
   const point=r=>[(r*Math.cos(theta)).toFixed(3),(r*Math.sin(theta)).toFixed(3)].join(' ')
   points.push([point(radius),point(z)])
  }
  return path(white,'M'+points.map(p=>p[0]).concat(points.reverse().map(p=>p[1])).join('L')+'Z')
 }
 let shape
 if(action==='stab'){
  const x=12+43*t,w=thickness*.73
  shape=path(white,'M-54 0L'+(x-34)+' -'+w+' '+x+' 0 '+(x-34)+' '+w+'Z')
 }else{
  const sweep=Number(angle),head=sweep*(.28+.72*t)-sweep/2
  const tail=head-sweep*(.26+.73*Math.sin(Math.PI*t))
  shape=arc(56,thickness,tail,head)
  if(!core)shape+=arc(40,thickness*.24,tail+3,head-1)
 }
 return at(64,64,'<g opacity="'+opacity+'">'+shape+'</g>')
}
