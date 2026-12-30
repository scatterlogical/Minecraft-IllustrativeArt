module.exports=kit=>{
 const f=require('../../Workshop/industry.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune}=f
 const color=f.palette({...f.rock,item:'c89f51',heat:'da542f',energy:'d03e62',chemical:'67ac4b',gas:'b292c4',
  fluid:'4e92d9',nitrogen:'badafb',water:'599de9',lava:'f46923',resin:'d19528',resistive:'cc4c41'})
 const tools={adapter:'chain',basic:'gear',collector:'pull',engineering:'item',extractor:'down',fabricator:'earth',
  hydro:'wave',isolator:'shield',condenser:'water',evaporator:'mist',planter:'plant',selector:'aim',soaryn:'chest',
  valve:'gear',xynergy:'bolt',ignition:'fire',sorter:'twin',shifter:'rays',buffer:'field',machine:'gear'}
 return key=>{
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
  if(key.startsWith('item'))return f.component(c,n)
  if(has('rope'))return f.strip(h,true)
  if(has('stake'))return f.boards(h)+f.frame(d)
  if(has('hard')||has('compressed')||has('resin'))return f.pave(c,has('sand')?'flagstone':'basket_weave_paving')
  if(has('water_block')||has('coagulated'))return has('coagulated')?f.pave(c,'flagstone'):f.strip(c)
  if(has('balloon'))return f.cushion(q,'')
  if(has('field')||has('flare')||has('lamp'))return f.glass(e)+small(rune(q,has('light')?'star':
   has('lamp')?'rays':has('flare')?'fire':'spark'))
  if(has('buffer_side'))return f.slab(d)+small(rune(t,{e:'arrow',w:'back',n:'up',s:'down'}[n.slice(-1)]))
  if(has('pipe')&&!has('sorter')&&!has('shifter')&&!has('_io')){
   return f.pipe(has('colored')?q:c,has('alt')?b:has('solid')?s:d)+(has('encased')?f.frame(d):'')
  }
  if(has('io')&&!has('ignition')||has('port'))return f.port(has('pipe')?s:d,c)
  const accent=has('invalid')?j:has('buffered')?b:has('base')?s:has('new')?e:c
  const icon=rune(accent,tools[f.match(tools,n)])
  if(has('bottom'))return f.slab(d)+f.vent(s)
  if(has('top'))return f.slab(has('powered')?a:d)+small(icon,94)
  return f.panel(has('side')?s:d,icon,has('new')||has('buffered'))
 }
}
