// Patchouli connection examples. Leave actual configuration screenshots in the book intact.
const {rect,path,at,scale,ramp,repeat,bevel}=require('../../Workshop/surface.cjs')
const ink='#1b1930',gold=ramp('#d98b43'),steel=ramp('#758fb2'),cyan='#63faf0',lime='#80fc59'
const panel=(x,y,w,h,m)=>rect(x-1,y-1,w+2,h+2,ink)+at(x,y,bevel(m,w,h))
const chest=panel(-16,-13,32,26,gold)+rect(-16,-4,32,3,ink)+panel(-3,-6,6,10,steel)+
 path(gold[1],'M-14 6H-7L-14 8Z M9 1H11V11H9Z')
const device=(core,selected=false)=>path(selected?lime:ink,'M-15 -9L-9 -15H9L15 -9V9L9 15H-9L-15 9Z')+
 panel(-10,-10,20,20,steel)+panel(-7,-7,14,14,ramp(core))+
 path('#fffbd4','M-5 1L1 -5H4L-4 4Z')+repeat(2,i=>rect(-13+24*i,-4,2,8,core))
const node=device(cyan),wire=rect(22,61,84,6,'#17627d')+rect(22,63,84,2,cyan)
const pair=at(23,64,node)+at(105,64,node)
const examples={
 laser_node1:at(47,64,chest)+at(79,64,node),
 laser_node2:at(32,64,chest)+at(64,64,node)+at(96,64,chest),
 laser_node3:wire+pair,
 laser_connector1:wire+pair+at(64,64,device('#ffb739')),
 laser_connector_advanced1:wire+at(24,64,device('#dc7fff'))+at(104,64,device('#dc7fff'))+
  path('#ebbaff','M64 35L67 43 75 46 67 49 64 57 61 49 53 46 61 43Z'),
 laser_wrench:wire+at(24,64,device(cyan,true))+at(104,64,node)+
  path(lime,'M33 78L52 85 45 88 58 100 53 105 40 92 38 98Z')
}
module.exports=()=>key=>{
 const art=examples[key.split('/').pop()]
 if(!art)throw Error(key)
 const grid=repeat(8,i=>rect(i*16,0,.5,128,'#403759')+rect(0,i*16,128,.5,'#403759'))
 return {body:scale(2,2,rect(0,0,128,128,'#312943')+grid+art),w:256}
}
