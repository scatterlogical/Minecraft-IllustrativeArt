// Material ramps change with the frame while equipment silhouettes and grips stay fixed.
module.exports=f=>{
 const {s,d,h,q,b,t,j,l,a,v,e,u,m,o}=f.c
 const {at,plate,gem,rune,small,place,rot,ring,round,path,repeat,spin,alpha,spark}=f
 const colors={ferricore:'b37459',blazegold:'ffb51c',celestigem:'36dedd',eclipsealloy:'8c4ed7',fiery:'e96c23',
  afrit:'d75837',djinni:'75b7b1',foliot:'a4be65',marid:'6475c5',iesnium:'4e94b4',sea:'47c8dc',smelter:'ff632e',
  terrastomp:'9cb342',whirlwind:'bbd4ff',corrupt:'c74472',enchanted:'b395ff',soul:'59e7fe',corrupted:'a44450',
  arcane:'7ed3ee',mundabitur:'cb87bb',dark:'443850',trinity:'b468e8',eternal:'e78fb2',xpetrified:'a8dc5f'}
 const brighten=(c,p)=>c.map((hex,i)=>hex.match(/../g).map(pair=>{
  const value=parseInt(pair,16)
  return Math.round(value+(255-value)*p*(i===0?0:.34)).toString(16).padStart(2,'0')
 }).join(''))
 return (key,[count,animation])=>{
  const name=key.split('/').pop(),has=x=>name.includes(x),tier=Number(name.match(/_t([234])/)?.[1]||1)
  const tone=f.match(colors,name)?f.color(colors,name):[o,a,t,v][tier-1]
  function art(i){
   const step=i/count,pulse=(1-Math.cos(step*2*Math.PI))*.5
   const c=brighten(tone,pulse)
   const equipment=has('active')||has('fiery')
   const x=equipment?76+step*21:42+step*48
   const y=equipment?42-17*pulse:51-18*pulse
   const glint=alpha(.56+.42*pulse,spark(q,x,y,.21+.27*pulse))
   if(has('generator'))return f.battery(c,tier)+
    plate(t,39,92-17*i,50,5,2)
   if(has('paxel'))return f.tool(c,'pickaxe')+place(47,1,73,f.tool(c,'axe'))+glint
   if(has('_active'))return f.tool(c,name)+glint
   if(has('fiery')){
    const body=has('ingot')?f.ingot(c):has('sword')||has('pickaxe')?f.tool(c,name):f.mantle(c,name)
    return body+glint
   }
   if(has('bomb')){
    const bomb=f.line(h,'M60 38L79 12 99 20')+round(has('blue')?u:d,60,76,1.02)+
     plate(s,44,23,32,16,3)+spark(a,99-i*5,20-i*2,.44+.13*i)
    return has('baby')?place(18,18,92,bomb):bomb
   }
   if(has('berry'))return f.sprig(l)+round(brighten(l,pulse),64,80,.86)+gem(t,51,73,.58)+glint
   if(has('binding_bound'))return f.book(c)+small(rune(q,{afrit:'fire',djinni:'wind',foliot:'plant',
    marid:'water'}[name.split('_').pop()]),60)+glint
   if(has('feather'))return path(brighten(v,pulse),3,'M19 106L27 51 77 10 112 9 105 46 82 71 81 56 68 85Z',5)+
    f.line(q,'M13 115L86 38',6)+glint
   if(has('tablet'))return plate(s,22,7,84,114,12)+small(rune(c,'eye'),65)+glint
   if(has('iesnium'))return f.ingot(c)+glint
   if(has('remote'))return plate(v,31,4,66,119,11)+plate(d,38,13,52,48,5)+gem(t,64,36,.77)+
    place(39,65,50,rune(c,'link'))+glint
   if(has('mining_dim'))return ring(v,64,64,1.63)+rot(step*360,spin(4,gem(t,64,21,.72)))+
    small(rune(c,'earth'),60)+glint
   if(has('repair_icon'))return f.tool(c,'hammer')+place(50,55,64,rune(l,'heal'))+glint
   if(has('resurrect'))return rune(v,'death')+place(51,55,70,rune(l,'up'))+glint
   if(has('egg'))return f.group('translate(11 -11) scale(.82 1.17)',round(v,64,64,1.09)+gem(c,65,68,1.05))+glint
   if(has('gem'))return f.jewel(c)+(has('fragile')?path(d,1,'M51 23L70 47 47 59 70 91 39 56 58 45Z'):
    has('trinity')?spin(3,gem(q,64,34,.58)):small(rune(v,'eye'),45))+glint
   if(has('prism'))return f.jewel(c)+small(rune(q,{sea:'wave',terrastomp:'earth',whirlwind:'wind',
    smelter:'fire'}[name.split('_')[0]]),63)+glint
   if(has('speck'))return gem(c,64,64,1.3)+glint
   if(has('dust')||has('bone_meal'))return f.dust(c)+(has('bone_meal')?small(rune(q,'plant'),58):'')+glint
   if(has('matter')||has('orb'))return round(c,64,64,1.19)+small(rune(q,has('orb')?'spark':'portal'),70)+glint
   if(has('crystal'))return f.part(c,'crystal')+(has('binding')?small(rune(b,'link'),50):'')+glint
   if(has('stella'))return rot(step*36,rune(c,'star'))+gem(q,64,64,1.02)+glint
   if(has('pact'))return f.book(has('divine')?b:j)+small(rune(q,has('divine')?'wing':'death'),68)+glint
   if(has('relic'))return ring(b,64,64,1.73)+small(rune(c,'gear'),78)+glint
   if(has('amulet'))return f.pendant(b,rune(c,'eye'))+glint
   if(has('scepter'))return rot(39,plate(v,56,23,16,110,4)+gem(c,64,22,1.5)+gem(q,64,21,.63))+glint
   if(has('soul'))return f.fire(c)+small(rune(q,'eye'),42)+glint
   throw Error(key)
  }
  const body=repeat(count,i=>at(0,128*i,f.clip('step'+i,'M0 0H128V128H0Z',art(i))))
  return {body,h:128*count,mcmeta:{animation}}
 }
}
