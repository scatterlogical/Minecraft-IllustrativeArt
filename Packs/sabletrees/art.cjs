module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {handle, hook, rot, repeat:n, fill, path, gem}=f
 const {s, w, h}=f.c
 const dirt=stage=>fill(h,2)+n(16,i=>gem(i%3?h:w,16+i%4*32,16+32*Math.floor(i/4),.85))+
  n(stage,i=>rot(i*111,path(h,0,'M49 0L71 23 60 33 75 64 52 34 62 24Z')))
 const art={
  'block/chopping_block_dirt_1':()=>
   dirt(1),
  'block/chopping_block_dirt_2':()=>
   dirt(2),
  'block/chopping_block_dirt_3':()=>
   dirt(3),
  'item/hook_handle':()=>
   rot(38,handle(h)),
  'item/hook_head':()=>
   rot(38,hook(s)),
  'item/log_hook':()=>
   rot(38,handle(h)+hook(s)),
 }
 return key=>art[key]?.()
}
