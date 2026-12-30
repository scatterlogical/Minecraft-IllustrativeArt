module.exports=kit=>{
 const f=require('../../Workshop/caverns.cjs')(kit)
 const {plate,place,at,gem,path,ring,rot,round,repeat,fill,ashlar,leaf,sprig}=f
 const {d,h,t,l,s,j,u,v,m,b,q,e,a,w}=f.c
 const colors={grongle:'926b47',smogstem:'745574',wigglewood:'a688a7',ancient_root:'786665',cloggrum:'ad906f',
  rogdorium:'d3683c',rogdoric:'d3683c',utherium:'ce445c',utheric:'ce445c',froststeel:'73adc7',regalium:'edbc53',
  forgotten:'5aaa91',depthrock:'53545c',shiverstone:'839197',tremblecrust:'8e463e',dreadrock:'372f3e',
  blood:'ad2741',ink:'343146',indigo:'644a9d',puff:'d7b983',veil:'65b7bf',ancient:'857167'}
 const sling=key=>{
  const step=key.includes('pulling')?Number(key.at(-1))+1:0
  const ball=key.includes('rogdoric')?a:key.includes('utheric')?j:key.includes('blister')?m:
   key.includes('goo')?l:key.includes('self')?q:key.includes('gronglet')?h:d
  const y=20+step*22
  return rot(32,path(h,3,'M21 13L35 10 45 38 64 56 87 32 94 8 108 13 101 43 74 72 76 122H54L55 72 30 46Z',5)+
   plate(w,48,84,31,28)+path(w,4,'M21 13L64 '+y+' 108 13 105 21 64 '+(y+9)+' 24 21Z',3)+
   (step?round(ball,64,y,.4):''))
 }
 const render=key=>{
  const has=k=>key.includes(k)
  const stone=has('rogdoric')?a:f.match(colors,key)?f.color(colors,key):d
  const c=has('_ore')?f.match(colors,key.split('_').at(-2))?f.color(colors,key.split('_').at(-2)):
   f.metal(key.split('_').at(-2)):stone
  const shared=f.draw(key,c,stone)
  if(shared)return shared
  if(has('slingshot'))return sling(key)
  if(has('battleaxe'))return rot(39,plate(h,55,12,18,123)+plate(c,20,22,88,23)+
   repeat(2,i=>at(64,33,path(c,3,'M-27 -7L-44 -25Q-64 0 -41 32L-23 9Z',4),1,i*180))+gem(b,64,33))
  if(has('spear'))return f.tool(s,key)
  if(has('bucket'))return f.bucket(c,has('virulent')?l:has('gwibling')?u:null)+
   (has('gwibling')?place(36,44,56,f.fish(e)):'')
  if(has('raw_cloggrum')||has('raw_froststeel'))return has('block/')?f.pave(c,'flagstone'):f.part(c,key)
  if(has('disc'))return f.disc(has('secret')?v:has('anthem')?l:has('mammoth')?b:has('relict')?t:m)
  if(has('tusk'))return path(q,3,'M11 103Q88 94 107 8Q127 96 29 118Z',5)+path(q,5,'M18 105L72 87 31 110Z')
  if(has('catalyst'))return ring(has('crumbling')?h:b,64,64,1.44)+f.spark(t)
  if(has('mask'))return f.helm(h)+place(28,42,72,f.eye(b))
  if(has('shield'))return plate(c,20,9,88,85,13)+path(c,3,'M20 78H108L64 121Z',4)+ring(b)+gem(c,64,64)
  if(has('lantern_item'))return ring(c,64,20,.41)+plate(c,27,30,74,87)+plate(a,36,40,56,64)+f.spark(q)
  if(has('stew')||has('bowl'))return path(h,3,'M7 44H121L95 100 74 112H42L21 91Z',5)+
   plate(has('bloody')?j:has('inky')?d:has('indigo')?v:has('veil')?t:l,9,37,110,34,15)+
   repeat(4,i=>gem(q,25+25*i,51+i%2*7,.61))
  if(has('gwibling'))return f.fish(has('raw')?t:h)
  if(has('dweller')||has('gloomper_leg'))return rot(35,plate(q,54,69,20,50)+round(has('raw')?m:w,64,50,1)+
   gem(has('leg')?h:q,64,44))
  if(has('stick')||has('twig'))return rot(38,plate(h,53,7,17,118)+leaf(l,64,65,41)+(has('stick')?round(t,64,23,.5):''))
  if(has('seeds')||has('underbeans'))return repeat(4,i=>round(has('roasted')?h:has('seeds')?q:t,
   31+i*22,48+(i%2)*31,.48))
  if(has('mob_effect'))return has('pure')||has('purity')?f.spark(q):has('chilly')?f.spark(e):has('feather')?
   leaf(q,28,106,43,2.24):has('brittle')?f.bolt(h):has('resistance')?f.seal(l,f.drop(t)):f.drop(has('goo')?l:t)
  if(has('shard')&&!has('block/'))return f.part(c,'shard')
  if(has('cluster')||has('item/rogdorium'))return f.jewel(c)
  if(has('pie'))return round(h,64,64,1.33)+round(v,64,64,1.02)+repeat(3,i=>rot(32,plate(b,33+i*26,34,9,60)))
  if(has('bush')){
   const stage=Number(key.at(-1)),size=62+stage*22
   return place((128-size)/2,128-size,size,sprig(l)+repeat(stage*2,i=>
    round(has('underbean')?t:stage===3?m:b,32+(i%2)*62,41+Math.floor(i/2)*32,.33)))
  }
  if(has('blister'))return leaf(l,65,50,41)+round(has('rotten')?h:has('bomb')?d:m,64,74,1)
  if(has('item/mogmoss')||has('item/blue'))return place(14,22,100,f.canopy(has('blue')?u:l))
  if(has('paste'))return f.dust(b)
  if(has('item/')&&!has('vine')&&!has('kelp'))return round(has('blood')?j:has('goo')?l:has('bulb')?b:d,64,64,1.05)
  if(has('mushroom_veil'))return rot(180,sprig(v,has('end')?t:null))
  if(has('engorged'))return fill(c,3)+repeat(has('_3')?13:has('_2')?9:5,i=>round(j,18+i*59%92,16+i*39%95,.41))
  if(has('mushroom')){
   if(has('_cap'))return fill(c,3)+repeat(7,i=>gem(c,11+i*17,15+i*29%95,i%2?.72:1.1))
   if(has('_stem'))return rot(90,f.boards(c,6))
   return plate(q,49,45,30,83)+path(c,3,'M5 74L24 36 65 12 107 38 123 74Z',4)+gem(q,59,42)+gem(q,87,53,.6)
  }
  if(has('farmland'))return fill(h,has('moist')?1:2)+repeat(5,i=>plate(has('moist')?d:h,i*26,0,21,128))
  if(has('rug'))return f.cushion(has('blue')?u:l,[])
  if(has('tall_')||has('ditchbulb')||has('shimmerweed')){
   const stem=has('shimmer')?t:l
   if(has('_bulb'))return round(has('ungrown')?l:b,64,49,has('ungrown')?.32:.62)
   if(has('bottom'))return sprig(stem)+plate(stem,57,0,14,86)
   return has('ungrown')?place(28,56,72,sprig(stem)):sprig(stem,has('shimmer')?e:null)
  }
  if(has('coarse'))return f.pave(h,'flagstone')+repeat(6,i=>gem(d,15+i*18,22+i*47%82,.72))
  if(has('turf')||has('soil')){
   const grass=has('frozen')?e:has('ashen')?s:l
   if(has('overlay'))return repeat(9,i=>leaf(q,7+i*14,0,180,.47+i%3*.22))
   if(has('side'))return f.pave(h,'flagstone')+repeat(9,i=>leaf(grass,7+i*14,0,180,.47+i%3*.22))
   if(has('top'))return fill(grass,2)+f.canopy(grass)
   return has('soil')?f.pave(h,'flagstone'):sprig(grass)
  }
  if(has('gourd')||has('gloom_o'))return rot(90,f.boards(has('boom')?w:v,6))+
   (has('top')?ring(h):has('side')?'':place(15,15,98,f.eye(has('carved')?d:a)))
  if(has('totem'))return f.boards(h)+place(18,16,92,has('top')?f.spark(b):f.eye(has('inactive')?d:t))
  if(has('infuser'))return f.slab(d)+ring(h)+gem(has('inactive')?d:has('rogdorium')?a:t,64,64,1.66)
  if(has('vent'))return f.vent(d)
  if(has('bars'))return repeat(3,i=>plate(c,13+44*i,0,12,128))+plate(c,0,52,128,14)
  if(has('pebble'))return gem(c,64,87,1.45)+(has('pebbles')?gem(s,26,73)+gem(c,87,51):'')
  if(has('lantern'))return fill(a,4)+f.frame(c)+f.spark(q)
  if(has('block')&&key.includes('_block'))return has('goo')?fill(l,3)+f.glass(l):f.slab(c)
  if(/rock$|stone$|crust$|sediment$/.test(key))return has('loose')?f.pave(c,'flagstone'):ashlar(c,0,0,128,128)
  if(has('vine')||has('veil'))return rot(180,sprig(t,has('glowy')?b:null))
  if(has('gronglet'))return round(c,64,88,.81)+leaf(l,64,68,20)
  if(has('growth'))return f.jewel(c)
  return sprig(has('kelp')?t:l,has('bulb')||has('butter')?b:has('bristle')?m:has('miser')?v:null)
 }
 const gauges=require('./gauges.json')
 const gauge=require('../../Workshop/gauges.cjs')
 return key=>{
  if(key.startsWith('block/')&&key.endsWith('gronglet'))return require('./gronglet.cjs')(key)
  if(Object.hasOwn(gauges,key))return gauge(key,gauges[key])
  const body=render(key)
  if(!key.startsWith('item/'))return body
  if(/battleaxe|slingshot/.test(key))return place(13,13,102,body)
  if(/mogmoss|droopvine|glitterkelp/.test(key))return place(10,10,108,body)
  return body
 }
}
