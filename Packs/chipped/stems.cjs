// Frame timing and face rectangles from Chipped 4.0.2. Each frame owns its clipping region.
module.exports=f=>{
 const {at,repeat,fill,plate,path,match,group,gem,ramp,alpha,boards,rot,ring,clip}=f
 const {d,h,b,r,t,q,s}=f.c
 function strip(n,animation,paint){
  const body=repeat(n,i=>at(0,i*128,clip('cell'+i,'M0 0H128V128H0Z',paint(i))))
  return {body,h:n*128,mcmeta:{animation}}
 }
 function stems(name){
  const bark=name.includes('warped')?ramp('266268'):ramp('773147')
  const ember=name.includes('warped')?t:r
  const wood=rot(90,f.log(bark,false,false))
  const end=f.log(bark,true,false)+gem(ember,64,64,.7)
  const field=name.includes('firewood')?f.repeatGrid(2,2,()=>group('scale(.5)',end)):
   name.includes('edge')?wood+plate(bark,0,0,27,128,5)+plate(bark,101,0,27,128,5):
   name.includes('center')?wood+plate(bark,33,0,62,128,8):wood
  return strip(5,{interpolate:true,frametime:10},i=>{
   const pulse=[.43,.69,1,.87,.59][i]
   const seam=path(ember,4,'M0 0L6 27 2 56 9 78 4 128H1L3 77 -2 54 2 25Z')
   const cracks=repeat(5,j=>at(9+j*26,0,j%2?rot(180,seam,3,64):seam))
   if(name.includes('glitter'))return field+repeat(17,j=>gem(ember,7+j*37%114,9+j*53%114,.15+(i+j)%5*.1))
   if(name.includes('crying'))return field+repeat(5,j=>at(13+24*j,(31*j+18*i)%120,
    path(ember,4,'M0 -25L6 -2 0 6 -6 -2Z',2)))
   const glow=name.includes('glowing')
   return field+alpha(pulse,cracks+(glow?repeat(5,j=>gem(ember,12+26*j,27+j*49%85,.67)):''))
  })
 }
 return stems
}
