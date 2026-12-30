module.exports=kit=>{
 const f=require('../../Workshop/ars.cjs')(kit)
 const {d,s,b,a,t,e,v,u,q,h,l,m,j,k,w}=f.c
 const {gem,ring,plate,place,repeat,path,rune,rot,slab,frame,spark}=f
 const devices={animal_generator:'paw',animal_spawner:'life',aura_detector:'eye',aura_timer:'time',auto_crafter:'gear',
  blast_furnace:'fire',chorus:'portal',chunk_loader:'field',conversion:'link',crushing:'down',field_creator:'earth',
  firework:'rays',flower:'bloom',furnace_heater:'fire',generator_limit:'no',hopper:'down',item_distributor:'twin',
  lower_limiter:'down',moss:'plant',nature_altar:'star',oak:'plant',pickup:'no',powder_placer:'spore',placer:'earth',
  potion:'flask',projectile:'arrow',rf_converter:'bolt',slime:'water',snow:'frost',spawn_lamp:'spark',spring:'wave',
  time_changer:'time',weather:'mist'}
 const feelings={anger:[j,'bolt'],euphoria:[v,'rays'],fear:[d,'eye'],grief:[u,'water'],joy:[b,'star'],
  rage:[a,'fire'],sorrow:[e,'wave'],terror:[k,'death']}
 const finders={cave:s,end_city:v,fortress:j,loot:b,netherite:d,outpost:h}
 const items={birth_spirit:'plant',break_prevention:'shield',calling_spirit:'music',ender_access:'portal',
  farming_stencil:'field',multiblock_maker:'earth',pet_reviver:'paw',range_visualizer:'aim',
  shockwave_creator:'wave',shockwave_creator_player:'life',breathless:'wind'}
 return key=>{
  const name=key.split('/').pop(),has=x=>name.includes(x)
  const c=has('depth')?k:has('sky')?e:has('gold')?b:has('decay')?s:has('ancient')?h:has('infused')?t:l
  if(has('chest'))return f.chest(c)
  if(has('pants')||has('shoes'))return f.mantle(c,name)
  if(has('enabled'))return f.tool(c,name)+spark(b,75,33,.71)
  if(key==='block/aura_timer_glass_top')return f.four(plate(t,8,8,112,8,1))+
   path(e,5,'M20 42L39 20H50L20 52Z M81 108L108 81V93Z')
  const base=f.draw(key,c,c)
  if(base)return base
  if(key.startsWith('block/')){
   if(has('bark'))return f.draw(key.replace('bark','log'),h,h)
   if(has('eye'))return f.eye(b)
   if(has('bloom')||has('flower')&&!has('generator'))return f.sprig(l,has('end')?m:t)
   if(has('mushroom'))return plate(q,53,55,22,73)+f.round(has('crimson')?j:has('warped')?t:has('wart')?w:l,64,53,.97)
   if(has('cactus'))return rot(90,f.boards(l,6))
   if(has('glass'))return f.glass(t)
   if(has('brick'))return f.pave(has('nether')?w:c,'running_bond')+f.four(gem(c,64,15,.81))
   if(has('_block'))return slab(c)
   if(has('stone'))return f.ashlar(c,0,0,128,128)
   if(has('chute'))return has('inside')?f.vent(d):has('top')?frame(h):f.vent(h)
   if(has('grass'))return has('top')?f.fill(w,3)+f.canopy(j):f.pave(w,'flagstone')+f.fill(j,2,0,0,128,24)
   if(has('crate'))return f.boards(k)+frame(d)+(has('top')||has('bottom')?'':gem(t,64,64,1.22))
   if(has('rail'))return repeat(4,i=>plate(h,8,i*32+5,112,16))+
    repeat(2,i=>plate(has('nether')?j:has('end')?v:l,17+i*80,0,14,128))
   if(name==='light')return spark(b,64,64,1.62)
   if(has('water'))return f.fill(t,3)+f.wave(e)
   const id=Object.keys(devices).find(x=>name.startsWith(x))
   if(!id)throw Error(key)
   if(has('bottom'))return f.boards(h)+frame(d)
   if(has('top'))return slab(h)+frame(b)+ring(l,64,64,1.19)+gem(t,64,64,1.11)
   const trim=has('nether')?j:has('creator')?t:has('oak')?h:has('timer')?u:has('hopper')?s:
    has('blast')?a:has('lower')?d:l
   return f.boards(h)+frame(b)+f.small(f.medallion(trim,rune(q,devices[id])),97)
  }
  if(items[name])return rune(has('shock')?e:t,items[name])
  if(has('finder'))return f.aim(finders[name.replace('_finder','')])
  if(has('token'))return f.medallion(h,rune(...feelings[name.slice(6)]))
  if(has('bottle'))return has('overlay')?f.neutral(f.small(f.drop(q),48)):f.flask(has('vacuum')?d:has('two')?u:l)
  if(has('color_changer'))return has('overlay')?gem(q,64,37,1.07):f.wand(h,has('fill')?f.drop(b):f.bud(m))
  if(has('stick'))return f.part(h,'rod')
  if(has('eye'))return f.eye(has('improved')?t:l)
  if(has('book'))return f.book(l)
  if(has('clock'))return f.arrowAt(b,-90)
  if(has('powder')||has('meal'))return f.dust(has('crimson')?j:c)
  if(has('fiber'))return repeat(3,i=>f.line(b,'M'+(20+21*i)+' 106q-6 -42 46 -88',7))
  if(has('leaf'))return f.leaf(b,35,108,37,2.3)
  if(has('death'))return ring(d,64,64,1.33)+f.small(f.skull(q),56)
  if(has('staff'))return f.wand(h,spark(b))
  if(has('cart'))return ring(d,38,94,.58)+ring(d,92,94,.58)+plate(s,7,32,114,58)+gem(l,64,64,1.22)
  if(has('aura'))return f.bag(has('trove')?b:h,true)
  if(has('iron')||has('gold'))return f.ingot(c)
  throw Error(key)
 }
}
