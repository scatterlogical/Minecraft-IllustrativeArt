module.exports=f=>{
 const {h,d,q,s,v,b,t,j,k,e,l,u,a,w}=f.c
 const {plate,ring,gem,frame,slab,ashlar,fill,small,rot,repeat,place,rune,path}=f
 const runes={acceleration:'rays',capacity:'earth',capacity_augmented:'heal',charging:'bolt',dislocation:'portal',
  efficiency:'gear',orb:'gem',sacrifice:'blade',sacrifice_self:'heart',speed:'wind'}
 const casing=(c,name)=>{
  const [sides='tblr',corner]=name.split('casing')[1].slice(1).split('_').map(x=>x||undefined)
  const surface=fill(c,2)+f.alpha(.31,f.glass(c))
  const trim=['t','r','b','l'].map((edge,i)=>sides.includes(edge)?rot(i*90,plate(d,0,0,128,14)+
   plate(c,0,2,128,8,2)):'').join('')
  const cap=corner?rot(['tl','tr','br','bl'].indexOf(corner)*90,plate(d,0,0,19,19)+gem(b,9,9,.43)):''
  return surface+trim+cap
 }
 const dungeon=(name,c)=>{
  const has=x=>name.includes(x),base=ashlar(c,0,0,128,128)
  if(has('metal'))return slab(c)
  if(has('eye'))return base+small(f.eye(has('inert')?s:j),99)
  if(has('pillar'))return rot(90,f.boards(c,4))+(has('heart')?small(f.heart(j)):
   has('special')?small(f.star(b)):has('top')?plate(d,0,0,128,23):has('bottom')?plate(d,0,105,128,23):'')
  if(has('brick')){
   const cols=has('small')?4:has('brick3')?3:2,rows=has('small')?5:has('brick2')?4:3
   return fill(c,2)+f.repeatGrid(cols,rows,i=>ashlar(c,0,0,128/cols,128/rows,i))+
    (has('cracked')?path(d,1,'M29 0L67 44 49 76 85 128 40 77 58 45Z'):'')
  }
  if(has('ore'))return f.ore(c,j)
  if(has('tile'))return f.pave(c,'square_paving')+(has('special')?frame(b):'')
  if(has('polished'))return plate(c,0,0,128,128,2)
  if(has('spike'))return (has('trap')?slab(d):'')+rune(s,'spike')
  if(has('alternator')||has('emitter'))return f.machine(c,has('emitter')?f.bolt(j):f.gear(b,64,64))
  return base
 }
 return (key,c)=>{
  const name=key.split('/').pop(),has=x=>name.includes(x),n=Number(name.at(-1))||0
  if(key.startsWith('block/dungeon/'))return dungeon(name,({c:k,d:d,st:s,v:v})[name.split('_').pop()]||h)
  if(has('tau')){
   const size=24+13*n
   return place(64-size/2,128-size,size,f.sprig(has('weak')?l:k,n>5?has('weak')?q:j:null))
  }
  if(has('casing'))return casing(has('hellforged')?w:has('swift')?v:j,name)
  if(has('ritual_stone'))return ashlar(d,0,0,128,128)+frame(c)+small(f.star(c))
  if(has('rune')){
   const id=name.replace(/^rune_(2_)?/,'').replace(/_e$/,'')
   const sign=runes[id]?small(rune(has('_2_')?b:j,runes[id]),84):''
   return name.endsWith('_e')?sign:ashlar(d,0,0,128,128)+frame(has('_2_')?b:s)+sign
  }
  if(has('athanor')){
   if(has('front'))return slab(c)+f.furnace(c,has('lit'))
   if(has('side'))return f.vent(c)+plate(has('lit')?a:d,19,51,90,17)
   if(has('top'))return slab(c)+ring(d,64,64,1.3)
   return slab(d)
  }
  if(has('altar')){
   if(has('glow'))return f.four(gem(j,64,20,.84))
   if(has('decoration'))return gem(b,21,21,1.12)
   if(has('corner'))return plate(d,0,0,128,29)+plate(d,0,0,29,128)
   if(has('edge'))return plate(d,0,0,128,22)
   if(has('inside'))return fill(d,2)+f.four(gem(j,64,18,.87))
   return slab(d)+frame(w)+(has('side')?plate(j,0,46,128,34):has('incense')?f.fire(a):f.drop(j))
  }
  if(has('crafter')&&has('top'))return slab(d)+frame(b)+ring(j)
  if(has('crafter'))return slab(d)+frame(has('formed')?b:h)+small(f.gear(has('active')?j:has('lit')?a:s,64,64))
  if(has('tank'))return f.glass(j)+frame(d)
  if(has('glass'))return f.glass(j)+frame(j)
  if(has('path'))return f.pave(has('wood')?h:has('obsidian')?d:has('worn')?k:s,
   has('tile')?'square_paving':'running_bond')
  if(has('pillar'))return has('accent')?plate(b,0,has('mid')?54:98,128,21):rot(90,f.boards(d,has('mid')?4:6))
  if(has('brick'))return f.pave(has('cluster')?t:j,has('large')?'square_paving':'running_bond')
  if(has('crystallarium'))return slab(d)+f.jewel(v)
  if(has('cluster'))return rune(t,'spike')
  if(has('raw_demonite'))return f.pave(k,'flagstone')
  if(has('crystal')||has('cluster'))return f.jewel(c)
  if(has('teleposer'))return slab(k)+(has('top')?rune(v,'portal'):plate(v,0,48,128,31))
  if(has('bloodstone')||has('sands')||has('raw_demonite'))return f.pave(has('sands')?w:j,'flagstone')
  if(has('orb_link'))return ring(b)+gem(j,64,64,1.32)
  if(has('trim'))return frame(w)
  if(has('block'))return slab(c)
  if(has('anchor'))return slab(d)+f.aim(j)
  if(has('infernalis'))return f.fire(j)
  if(has('accumulator'))return f.machine(d,f.drop(t))
  if(has('tabula'))return slab(d)+f.book(j)
  if(has('hellfireforge'))return slab(d)+f.furnace(j,true)
  if(has('maleficum'))return slab(d)+(has('vas')?ring(j):f.jewel(v))
  throw Error(key)
 }
}
