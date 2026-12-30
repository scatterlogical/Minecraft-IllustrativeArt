// GrongletRender.createBodyLayer uses a 64-unit page with one body and nine paper-thin appendages.
const {at,bevel,cube,path,ramp,repeat,scale,sheet}=require('../../Workshop/surface.cjs')
module.exports=key=>{
 const shell=ramp(key.includes('rogdoric')?'#78b6c2':key.includes('utheric')?'#ec5647':'#ffcc19')
 const iris=ramp('#3b1926')
 const diamond=(x,y,a,b)=>at(x,y,scale(a,b,path(shell[1],'M0 -1L1 0 0 1 -1 0Z')+
  path(shell[4],'M0 -.83L.67 0 -.13 .31 -.84 0Z')+path(shell[5],'M0 -.83L-.09 -.08 -.84 0Z')))
 const body=cube(0,0,8,4,12,(i,w,h)=>{
  let side=bevel(shell,w,h)
  if(i===3)return side+repeat(2,j=>at(1.6+j*4.8,2.5,
   path(iris[0],'M-1 -.2L-.53 -1H.81L1 .24 .32 1H-.53Z')+
   path('#fffad7','M-.64 -.2L-.31 -.8H.3L.16 -.24Z')))+path(iris[1],'M3.2 3L4 3.3 4.8 3 4 3.75Z')
  if(h>4)return side+repeat(3,j=>diamond(4,2+4*j,2.35,1.95))+
   repeat(4,j=>diamond(j%2?6.8:1.2,j<2?4:8,.85,1.41))
  return side+repeat(w/4,j=>diamond(2+4*j,1.85,1.61,1.54))
 })
 const barb=path(shell[0],'M0 0L1.18 .5 2 1.3V3.5L1 3.17 .25 2Z')+
  path(shell[3],'M.33 .47L1.86 1.41V3.24L.86 2.71Z')+path(shell[5],'M.33 .47L1.86 1.41 1.2 1.61Z')
 const fins=repeat(3,i=>at(0,4*i,barb+at(4,0,scale(-1,1,barb))))
 const sides=at(28,0,fins)+repeat(3,i=>at(12+i*4,16,fins))
 const crest=repeat(3,i=>at(24,20+i*2,repeat(2,j=>at(8*j,0,
  path(shell[0],'M0 2L.45 0 2 1.45 4 .12 6 1.46 7.55 0 8 2Z')+
  path(shell[4],'M.25 2L.61 .52 2 2 4 .52 5.83 2 7.51 .52 7.71 2Z')))))
 const foot=path(shell[1],'M0 0H2L3 1.76 1.41 2 .1 1.38Z')+path(shell[4],'M0 0H1.61L2.5 1.38 1.13 .95Z')
 const feet=repeat(2,i=>at(24+i*8,16,foot+at(8,0,scale(-1,1,foot))+
  at(0,4,scale(1,-1,foot+at(8,0,scale(-1,1,foot))))))
 return sheet(body+sides+crest+feet)
}
