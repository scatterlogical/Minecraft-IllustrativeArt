module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {d,q,b,h,t,l,j,m,v,a,s,w}=f.c
 const stones={accelerator:'bolt',aesthetic:'bloom',altar:'star',attuned:'link',brazier:'fire',entangler:'paw',
  grower:'plant',healer:'heal',igniter:'fire',imbuer:'water',mundane:'earth',poisoner:'spore',repulsor:'repel',
  vacuum:'pull',plate:'gem'}
 return key=>{
  const name=key.split('/').pop(),has=x=>name.includes(x),c=has('sylvan')?l:h
  if(has('mortar'))return f.plate(s,18,45,92,61,19)+f.plate(d,9,34,110,30,11)
  if(has('pouch'))return f.bag(h,true)
  if(key.startsWith('block/')){
   if(/orchid|bloom|daisy/.test(key))return f.sprig(l,has('orchid')?a:has('daisy')?b:v)
   return f.ashlar(s,0,0,128,128)+f.small(f.rune(has('bottom')?d:has('brazier')?a:t,stones[name.split('_')[0]]),89)
  }
  if(has('staff'))return has('glow')?f.spark(has('crystal')?t:l,91,31,has('1')?.53:.79):
   f.wand(h,f.jewel(has('crystal')?t:l))
  if(has('living'))return f.tool(l,key)
  if(has('mask'))return f.helm(h)+f.small(f.eye(l))
  if(has('wildwood_plate'))return f.chest(h)
  if(has('sylvan')||has('wildwood'))return f.mantle(c,name.replace('_robe','_robes'))
  if(has('knife')||has('blade'))return f.tool(has('knife')?s:t,has('knife')?'dagger':'sword')
  if(has('_bark'))return f.rot(27,f.board(f.color(f.timber,name),29,20,70,89))
  if(has('currant')||has('berry'))return f.leaf(l,63,49,-33)+f.repeat(3,i=>f.round(
   has('black')?d:has('white')?q:has('elder')?v:j,34+i*29,62+i%2*29,.53))
  if(has('powder'))return f.dust(has('spell')?t:has('growth')?l:v)
  if(has('focus'))return f.ring(b,64,64,1.36)+(has('empty')?'':f.bud(l))
  if(has('eye'))return f.eye(j)
  if(has('salad')||has('stew'))return f.jar(has('salad')?m:h)
  if(has('tablet'))return f.seal(h,f.bud(l))
  if(has('pestle'))return f.part(s,'rod')
  if(has('old_root'))return f.line(h,'M22 114L43 73 35 42 109 13',15)
  if(has('poultice'))return f.seal(l,f.mark(q,'plus'))
  if(has('chalice'))return f.plate(h,54,41,20,66)+f.plate(b,31,97,66,17)+f.plate(l,16,19,96,51,19)
  if(has('imbuer'))return f.box(h)+f.drop(t)
  if(has('mana'))return f.book(t)
  return f.small(f.sprig(l,has('nightshade')?v:has('infernal')?a:null),115)
 }
}
