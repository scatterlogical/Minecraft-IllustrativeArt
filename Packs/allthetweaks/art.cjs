const {at,path,repeat,group,ramp,rect}=require('../../Workshop/surface.cjs')
module.exports=()=>key=>{
 if(key!=='block/greg_star_block')throw Error(key)
 const frame=i=>{
  const light=Math.cos(i*Math.PI*2/11),gold=ramp('#e29937'),metal=ramp('#464461')
  const rays=repeat(8,j=>group('rotate('+45*j+')',
   path(metal[0],'M-17 -27L0 -63 17 -27 0 0Z')+
   path(gold[3],'M-13 -26L0 -58 13 -26 0 -8Z')+path(gold[1],'M0 -58L13 -26 0 -8Z')+
   path(gold[4],'M-13 -26L0 -58 -4 -25Z')+
   '<g opacity="'+(.5+.5*Math.cos(j*Math.PI/4-i*2*Math.PI/11))+'">'+
   path(gold[5],'M-8 -27L0 -53 5 -29 0 -14Z')+'</g>'))
  return rect(0,0,128,128,metal[0])+rect(3,3,122,122,metal[3])+
   path(metal[1],'M5 25L25 5H103L123 25V103L103 123H25L5 103Z')+
   repeat(4,j=>group('rotate('+90*j+' 64 64)',path(gold[4],'M6 6H22L6 22Z M22 9H104L98 14H26Z')))+
   at(64,64,rays+path(metal[0],'M-26 -12L-10 -26H13L26 -12V12L12 26H-12L-26 12Z')+
    path(gold[4],'M19 -11L7 -19H-9L-20 -7V10L-8 19H10L20 9V-2H0V5H10L5 10H-6L-11 5V-4L-5 -10H6L13 -6Z')+
    '<g opacity="'+(.5+.5*light)+'">'+path('#fffada','M-23 -13L-16 -16 -13 -24 -10 -16 -3 -13 -11 -10 -13 -4 -16 -10Z')+
    '</g>')
 }
 return {body:repeat(11,i=>at(0,i*128,frame(i))),h:1408,mcmeta:{animation:{frametime:2}}}
}
