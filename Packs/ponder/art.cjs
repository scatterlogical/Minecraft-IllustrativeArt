module.exports=kit=>{
 const {path,at,rot,repeat,grey}=kit
 // The placement overlay selects one of sixteen compass directions using a vertical UV offset.
 const marker=path(grey,5,'M64 15L107 66H86L84 104H44L42 66H21Z',5)+
  path(grey,4,'M64 18L101 63H83L81 100H65L73 57H89Z')+path(grey,3,'M47 85L81 81V101H47Z')
 const art={
  'gui/placement_indicator':()=>({
   w:64,h:1024,body:repeat(16,i=>at(0,64*i,rot(i*22.5,marker),.5))
  }),
 }
 return key=>art[key]?.()
}
