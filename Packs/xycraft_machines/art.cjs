module.exports=kit=>{
 const f=require('../../Workshop/industry.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune}=f
 const color=f.palette({...f.rock,item:'c89f51',heat:'da542f',energy:'d03e62',chemical:'67ac4b',gas:'b292c4',
  fluid:'4e92d9',nitrogen:'badafb',water:'599de9',lava:'f46923',resin:'d19528',resistive:'cc4c41'})
 return key=>{
  if(!key.startsWith('item/'))throw Error('Missing inventory art '+key)
  const n=key.split('/').pop(),has=x=>n.includes(x),c=color(n,t)
  if(has('hover'))return f.wings(e,n)+small(f.battery(t),79)
  if(has('wrench'))return f.wrench(c)
  if(has('bucket'))return f.bucket(s,has('dye')?v:has('slurry')?h:has('acid')?l:a)
  if(has('clump'))return f.part(c,'raw')
  if(has('cell'))return f.battery(has('creative')?v:b,4)
  if(has('palette'))return f.paper(q)+f.spin(3,gem(t,64,29,.7))+gem(j,64,64,.91)
  if(has('processor'))return f.chip(s,rune(o,'gear'))
  if(n==='resin_ball')return f.round(a,64,64,1.05)
  if(has('sulfur'))return f.dust(b)
  if(has('tablet'))return f.book(t)
  if(has('upgrade'))return f.chip(d,has('base')?'':rune(has('legendary')?b:has('mythic')?v:t,'star'))
  if(has('dirty'))return f.dust(s)
  return f.component(c,n)
 }
}
