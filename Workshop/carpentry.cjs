// SignRenderer, HangingSignRenderer and ChestRenderer use different box nets.
const {at,scale,rect,path,ramp,sheet,cube,bevel,repeat}=require('./surface.cjs')
const iron=ramp('#727789')
const link=path(iron[0],'M0 .5L.6 0H2.4L3 .5V2.5L2.4 3H.6L0 2.5Z M1 1V2H2V1Z')
const chain=repeat(2,i=>at(0,i*3,link+path(iron[4],'M0 1L.7 0H2L.8 .7 .4 2Z M2 1H3V2H2Z')+
 rect(1,2,1,1,iron[3])))
const fastener=(x,y,r)=>at(x,y,rect(0,0,1,1,r[0])+rect(.12,.08,.73,.64,r[4])+rect(.37,.23,.25,.5,r[2]))
function grain(m,w,h,seed,metal){
 const tilt=(seed%9)*.018
 return rect(0,0,w,h,m[3])+scale(w,h,metal?
  path('#fffafd27','M0 0H.45L.12 1H0ZM.58 0H.7L.36 1H.25Z'):
  at(tilt,0,path('#39173028','M.04 .33L.58 .22 .72 .27 .45 .26Z M.46 .78L.8 .58 .63 .7 .81 .74Z')+
   path('#fff6d62b','M.1 .73L.22 .54 .57 .48 .26 .61Z M.68 .38L.8 .22 .72 .38Z')))
}
function sign(m,hanging,seed,metal){
 const edge=(i,w,h)=>bevel(m,w,h)
 const board=(i,w,h)=>{
  if(i!==3&&i!==5)return edge(i,w,h)
  const cut=h/3
  return rect(0,0,w,h,m[3])+repeat(3,j=>at(0,j*cut,grain(m,w,cut,seed+j*7,metal)+
   rect(0,0,w,.17,'#ffefc543')+rect(0,cut-.23,w,.23,'#30183247')))+
   rect(0,0,w,.43,m[1])+rect(0,h-.43,w,.43,m[1])+rect(0,0,.4,h,m[1])+rect(w-.4,0,.4,h,m[1])+
   repeat(4,j=>fastener(j%2?w-1.45:.45,j<2?.46:h-1.46,iron))
 }
 if(!hanging)return sheet(cube(0,0,24,12,2,board)+cube(0,14,2,14,2,edge),32)
 const diagonal=repeat(2,i=>at(i*12,0,path(iron[0],'M0 4L5 0H7L12 4V6L6 1.8 0 6Z')+
  path(iron[4],'M0 4L5 0H7L12 4 6 .6Z')+rect(5,0,2,2,iron[2])))
 return sheet(cube(0,12,14,10,2,board)+cube(0,0,16,2,4,edge)+
  at(0,6,repeat(4,i=>at(i*3,0,chain)))+at(14,6,diagonal),32)
}
function chest(m,key,seed){
 const left=key.includes('left'),right=key.includes('right'),paired=left||right
 const width=paired?15:14
 const lock=ramp(key.includes('trapped')?'#e14833':key.includes('ghost')?'#66efdd':
  key.includes('inactive')?'#fc4840':key.includes('active')?'#53ed9a':'#efb845')
 const band=(i,w,h)=>{
  const cap=i<2
  const split=paired&&![2,4].includes(i)
  const outside=(i===5?right:left)
  const count=cap?4:h===5?1:3
  const face=repeat(count,j=>at(0,j*h/count,grain(m,w,h/count,seed+5*j,false)+
   rect(0,0,w,.28,m[1])+rect(0,h/count-.37,w,.37,m[4])))
  const binding=x=>at(x,0,rect(0,0,2,h,m[0])+rect(.3,0,1.4,h,m[1])+
   rect(.35,0,.29,h,m[3])+fastener(.5,1,lock)+fastener(.5,h-2,lock))
  return rect(0,0,w,h,m[3])+face+rect(0,0,w,.75,m[0])+rect(0,h-.6,w,.6,m[0])+
   (split?binding(outside?w-2:0):binding(0)+binding(w-2))
 }
 return sheet(cube(0,0,width,5,14,band)+cube(0,19,width,10,14,band)+
  cube(0,0,paired?1:2,4,1,(i,w,h)=>bevel(lock,w,h)))
}
module.exports=(key,recipe)=>{
 const [material,color]=recipe.split(' ')
 const seed=parseInt(color,16)
 const m=ramp('#'+color)
 return material==='case'?chest(m,key,seed):sign(m,key.includes('hanging/'),seed,material==='metal')
}
