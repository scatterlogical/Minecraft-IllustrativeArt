module.exports=f=>{
 const {plate,gem,place,rune,rot,repeat,four,ramp}=f
 const {s,d,q,b,t,l,v,u,j}=f.c
 const tiers={chaotic:[ramp('48274e'),j],draconic:[ramp('b45121'),b],wyvern:[v,t],draconium:[u,s]}
 const marks={aoe:'rays',auto_feed:'plant',aqua_adapt:'water',auto_fire:'fire',cloaking:'eye no',
  damage:'blade',ender_collection:'portal pull',energy:'bolt',energy_link:'bolt link',flight:'wing',
  hill_step:'boot up',jump:'up',large_shield_capacity:'shield twin',mining_stability:'earth gear',
  night_vision:'eye star',proj_accuracy:'aim',proj_anti_immune:'arrow no',proj_damage:'arrow blade',
  proj_grav_comp:'arrow down',proj_penetration:'arrow shield',proj_velocity:'arrow wind',
  shield_capacity:'shield',shield_control:'shield gear',shield_recovery:'shield heal',speed:'wind',undying:'heart'}
 return key=>{
  const [,tier,id]=key.match(/^module\/([^_]+)_(.+)$/)
  const [m,c]=tiers[tier],[sign,detail]=marks[id].split(' ')
  const socket=plate(m,3,3,122,122,18)+plate(d,14,14,100,100,13)+four(gem(c,15,15,.54))
  return socket+place(detail?11:19,detail?9:19,detail?82:90,rune(c,sign))+
   (detail?plate(m,68,67,51,51,9)+place(71,70,45,rune(q,detail)):'')
 }
}
