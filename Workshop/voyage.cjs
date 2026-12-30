// BoatModel uses 128x64. Chest boats keep the same hull coordinates on a square page.
// Twilight Forest draws the storage separately, so leave the storage islands clear there.
const {at,scale,rect,path,ramp,sheet,cube,bevel,repeat}=require('./surface.cjs')
function glider(m){
 const feather=path(m[0],'M0 0L3 1 5 7 6 1 9 2 10 8 9 20 6 16 5 18 3 12 2 14Z')+
  path(m[3],'M.6 .8L3 1.6 5.8 9 6.5 2 8.5 2.7 9.4 9 8.7 18 5.5 14 5 16 3.3 10 2.3 12Z')+
  path(m[4],'M1 2L3 2.4 6 11 8.8 6 6.8 13 3 6 2.4 9Z')+
  path(m[1],'M9.2 4L8.4 17 5.4 11 8 13Z M3 3L5 10 3.2 8Z')+
  path(m[5],'M1 2L3 3 2 3Z M7 3L8 4 7 8Z M7 12L8 14 8 16Z')
 return sheet(at(24,2,feather)+at(46,2,scale(-1,1,feather))+
  rect(22,2,2,8,m[1])+rect(34,3,2,14,m[1])+rect(24,0,9,2,m[2]),32)
}
module.exports=recipe=>{
 const [kind,color]=recipe.split(' ')
 const m=ramp('#'+color),brass=ramp('#dfa24e')
 if(kind==='glider')return glider(m)
 const planks=(i,w,h)=>{
  if(w<4||h<4)return bevel(m,w,h)
  const count=h>8?5:2
  return rect(0,0,w,h,m[2])+repeat(count,j=>at(0,h*j/count,scale(w,h/count,
   rect(0,0,1,1,m[3])+path(m[4],'M0 0H1L.6 .1 .08 .15Z M.18 .65L.49 .4 .26 .64Z')+
   path(m[2],'M0 1L.24 .81 .77 .9 1 .73V1Z M.45 .5L.72 .26 .85 .5 .69 .4Z'))))+
   rect(0,0,w,.62,m[0])+rect(0,h-.65,w,.65,m[1])+
   repeat(2,j=>at(j?w-3:1,0,bevel(m,2,h)+at(.3,1,bevel(brass,1.4,1.4))))
 }
 const hull=cube(0,0,28,16,3,planks)+cube(0,19,18,6,2,planks)+cube(0,27,16,6,2,planks)+
  cube(0,35,28,6,2,planks)+cube(0,43,28,6,2,planks)
 const oars=repeat(2,i=>at(62,20*i,cube(0,0,2,2,18,planks)+cube(0,0,1,6,7,planks)))
 const chest=cube(0,76,12,8,12,planks)+cube(0,59,12,4,12,planks)+cube(0,59,2,4,1,(i,w,h)=>bevel(brass,w,h))
 return sheet(hull+oars+(kind==='cargo'?chest:''),kind==='skiff'?64:128,128)
}
