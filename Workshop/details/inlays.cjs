const {at,scale,path,repeat}=require('../surface.cjs')
const {fade,spark}=require('./materials.cjs')
module.exports=(kit,ns,key,kind,m,seed,w,h)=>{
 const unit=body=>scale(w/128,h/128,body)
 if(kind==='landscape'){
  const above=/sky|night|stars|constellation|moon|background|cloud/.test(key)
  return unit(above?repeat(9,i=>spark((seed+29*i)%128,(seed+31*i)%76,1+i%3,'#fff8d0')):
   fade(.26,path(m[5],'M0 86L27 77 46 79 73 71 125 79 75 76 38 85ZM5 87L49 91 21 92Z')))
 }
 if(kind==='garden')return unit(repeat(4,i=>at((seed+37*i)%107,(seed+i*49)%112,
  path(m[1],'M-6 19L0 1 21 -5 14 13Z')+path(m[4],'M-4 16L2 2 19 -4Z')+
  path(m[2],'M-4 17L18 -2 12 10Z')+path(m[5],'M1 8L4 3 13 0Z'))))
 if(kind==='widget'){
  const lip=path(m[4],'M4 26V6H89L79 10H11Z')+path(m[1],'M4 95L83 88 104 70V96Z')
  return unit(lip+at(49,47,require('./signs.cjs')(key,m,seed)))
 }
 return unit(fade(.57,path(m[4],'M4 51L54 10 90 3 41 44ZM23 66L69 32 53 56Z'))+
  fade(.51,path(m[1],'M0 115L69 92 124 56 81 112 32 125Z'))+spark(40+seed%49,36+seed%29,12,m[5]))
}
