module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {d,b,q,t,j,h,v,a,s,u,l,m,e,k}=f.c
 const {rot,plate,gem,ring,repeat,place,rune}=f
 const icons={abyss:'portal',acting:'life',authority_jump:'up',ba:'blade',binding_eyes:'link',black_burning:'fire',
  black_flame_eyes:'eye',bleeding:'water',borrowed_authority:'star',bound:'chain',clairvoyance_eyes:'eye',
  cm:'gear',confusion:'wind',death_collection_eyes:'death',fay_sight_eyes:'eye',fear:'death',flung:'arrow',
  foresight:'aim',immunity_exchange:'shield',insight_eyes:'eye',interesting_block:'earth',mana_taken:'gem',
  misfortune:'no',peaceful_garden:'plant',probability_alter:'rays',rage:'fire',reversion_eyes:'eye',reverted:'back',
  ripper:'blade',ripper_invis:'mist',rpsw:'twin',selective_displacement:'portal',treasury_projection_gauntlet:'item',
  wall_stick:'boot',wounded:'heart',zap:'bolt'}
 const blades={caliburn:b,clarent:j,dagger:s,emrys:v,morgan:d,replica:h,replica_ridge:e,rhongomyniad:q,
  rule_breaker:m,theripper:k}
 return key=>{
  const name=key.split('/').pop(),has=x=>key.includes(x),n=Number(name.at(-1))||0
  const c=has('blood')||has('rage')||has('bleed')||has('wound')||has('ripper')?j:has('fay')||has('familiar')?t:
   has('black')||has('death')||has('abyss')?d:has('insight')?u:has('reversion')?m:has('ba_')?a:v
  if(has('mob_effect')){
   const icon=rune(c,icons[name.replace('_cooldown','')])
   return has('cooldown')?f.seal(d,icon):icon
  }
  if(has('block/')){
   if(has('cloth'))return f.cushion(v)+f.star(b)
   if(has('crosshair'))return f.aim(q)
   if(has('barrier'))return f.rune(e,'shield')
   if(has('circuit'))return f.spin(n+2,f.line(t,'M64 64L44 37 44 14 60 14',4))
   const color=has('casting')?a:has('fae')?t:has('changeable')?b:c
   return f.stroke(has('square')?'M6 6H122V122H6Z':'M64 6A58 58 0 1 1 63.9 6Z',color[3],5)+
    f.spin(has('square')?4:has('fae')?7:n+5,f.line(color,'M64 11L96 77 32 77Z',2))
  }
  if(blades[name])return f.tool(blades[name],has('rhong')?'spear':has('dagger')||has('ripper')?'dagger':'sword')
  if(has('bow'))return f.bow(d,has('standby')?0:n+1)
  if(has('hammer'))return f.small(f.tool(s,'hammer'),104)
  if(has('staff'))return f.wand(has('emrys')?v:has('spatial')?t:b,f.star(t))
  if(has('scroll'))return f.scroll(n?b:v,n?f.star(t):f.eye(j))
  if(has('powder'))return f.dust(has('eye')?l:has('ender')?t:has('quartz')?q:f.metal(name))
  if(has('attuned'))return f.jewel(f.metal(name))+gem(b,64,64)
  if(has('attuner'))return f.medallion(b,f.aim(v))
  if(has('book'))return f.book(has('fun')?m:v)
  if(has('mortar'))return plate(s,15,49,98,57,16)+(has('pestle')?rot(37,plate(h,42,5,17,80)):'')
  if(has('pestle'))return f.part(s,'rod')
  if(has('fae_essence'))return f.drop(t)
  if(has('faecake'))return f.plate(q,16,39,96,62,15)+gem(m,64,37)
  if(has('kodoku'))return f.jar(v)
  if(has('gauntlet')||has('glove'))return rot(38,plate(has('treasury')?b:s,34,32,61,78,13)+
   repeat(4,i=>plate(s,34+16*i,13,14,41))+plate(d,24,82,81,25)+gem(v,64,94,.86))
  if(has('commands'))return f.paper(has('first')?b:q)+repeat(n||4,i=>gem(j,64,30+20*i,.67))
  if(has('red_key'))return repeat(has('keys')?3:1,i=>rot(31-i*24,plate(j,56,31,15,93)+ring(b,64,27,.64)))
  throw Error(key)
 }
}
