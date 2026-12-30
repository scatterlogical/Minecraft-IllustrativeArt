module.exports=kit=>{
 const f=require('./industry.cjs')(kit)
 const {s,b,h,d,q,j,t,o,e,a,u,l,v}=f.c
 const {plate,repeat,rot,ring,gem,small,fill,slab,frame,port,rune}=f
 const color=f.palette({...f.rock,...f.extra,light_green:'76dc81',aqua:'4eddd4',beige:'d4c5a9',coral:'f57664',
  forest:'1a6251',ginger:'da8034',indigo:'544198',olive:'858537',slate:'495867',tan:'bf9565',teal:'238181',
  verdant:'35bf67',platinum:'bad7e7',weathered:'627c72',creative:'b164a0',klaxium:'72bcad',cardboard:'ab8056'})
 const goggles=(m,lens=e,part='')=>rot(-12,(part==='lens'?'':plate(h,6,46,116,30)+plate(m,41,47,46,19))+
  repeat(2,i=>(part==='lens'?'':ring(m,36+i*56,62,.79))+
   (part==='frame'?'':f.round(lens,36+i*56,62,.38)+gem(q,31+i*56,55,.39))))
 const casing=(m,trim=b)=>f.boards(m,4)+frame(trim)+f.four(f.pin(10,10,.8))
 const control=(m,ink)=>slab(m)+plate(d,14,14,100,82,6,true)+small(ink,67)+f.meter(b,4,103)
 const switcher=(m,light)=>slab(m)+ring(d,64,64,1.35)+ring(m,64,64,1.19)+f.round(light,64,64,.68)
 const nozzle=(m,light,count=6)=>port(m,light)+f.spin(count,plate(d,56,8,16,25))
 const striped=(m,trim)=>f.strip(m,true)+repeat(2,i=>plate(trim,0,7+99*i,128,15))
 return {...f,hueFor:color,goggles,casing,control,switcher,nozzle,striped}
}
