module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const upgrades={height:'up',speed:'wind',width:'repel',arthropod:'bee',beheading:'death',fire:'fire',
  looting:'chest',sharpness:'blade',smite:'bolt',downgrade:'back',absorption:'pull',solidifier:'earth'}
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(item){
   if(has('upgrade')||has('downgrade'))return f.chip(has('fan')?s:has('spawner')?v:has('saw')?j:t,
    rune(q,has('downgrade')?'repel':upgrades[f.match(upgrades,n)]))
   if(has('feed'))return f.dust(has('cursed')?v:has('nutritious')?l:b)
   if(has('egg'))return path(b,3,'M24 80Q37 9 64 6Q94 10 105 79Q97 146 32 107Z',5)
   if(has('swab'))return rot(43,plate(h,58,10,12,110)+plate(has('used')?v:q,48,6,32,35,11))
   if(has('monocle'))return f.magnify(b,f.eye(t))
   if(has('sword'))return f.tool(d,'sword')
   if(has('mould'))return plate(s,10,10,108,108)+(has('blank')?'':small(rune(d,has('baby')?'life':'field')))
   if(has('filter'))return f.filter(s,rune(l,'field'))
   if(has('baby'))return rune(l,'life')
   throw Error(key)
  }
  if(has('glass'))return f.glass(d)+[...'nesw'].map((dir,i)=>n.endsWith('island')||!n.split('_').pop().includes(dir)?
   rot(i*90,plate(d,0,0,128,11)):'').join('')
  if(has('muffler'))return f.control(has('dragon')?v:d,rune(q,has('bar')?'no':'music'))
  if(has('inhibitor'))return has('back')?port(d,v):f.control(d,rune(v,'portal'))
  if(has('oak'))return f.pave(h,'flagstone')
  if(has('conveyor'))return f.strip(d,true)+small(rune(s,'arrow'))
  if(has('spawner'))return has('bottom')?slab(d):f.switcher(has('side')?s:d,has('_on')?l:v)
  if(has('fan'))return has('front')?slab(d)+f.rotor(s):has('back')?port(d):has('sides')?f.strip(s):slab(s)
  if(has('vent'))return f.vent(d)
  if(has('tap'))return has('bottom')?port(s,l):has('front')?f.pipe(s,l):small(rune(l,has('east')?'arrow':'back'),110)
  if(has('hopper'))return port(d,s)
  if(has('xp'))return slab(l)+small(f.spark(q))
  throw Error(key)
 }
}
