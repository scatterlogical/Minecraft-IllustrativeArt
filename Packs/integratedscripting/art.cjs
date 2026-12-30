module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 const {terminal, flange, frame, paper, disc, slab, vent, pulse, repeat:n, gem, arrow}=f
 const {t, v, q, d, k, j, g}=f.c

 const art={
  'block/mendesite':()=>
   pulse(38,(i,x)=>slab(k)+n(4,j=>gem(v,25+25*j,60+x*19,1+.25*x))),
  'block/scripting_drive_side':()=>
   vent(t),
  'block/scripting_drive_top':()=>
   slab(d)+flange(t),
  'customoverlay/script':()=>
   paper(q),
  'item/scripting_disk':()=>
   disc(t),
  'part/terminal_back':()=>
   slab(d)+frame(t),
  'part/terminal_scripting':()=>
   pulse(2,i=>terminal(t,arrow(i?g:t,64,64,1.6))),
 }
 return key=>art[key]?.()
}
