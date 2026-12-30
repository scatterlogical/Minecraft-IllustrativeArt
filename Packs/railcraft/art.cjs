module.exports=kit=>{
 const f=require('../../Workshop/industry.cjs')(kit)
 const {s,b,a,d,j,h,e,q,t,v,o,l}=f.c
 const {rot,plate,fill,repeat,rune,gem,small,place}=f
 const badges={activator:'bolt',booster:'up',buffer_stop:'no',control:'gear',coupler:'link',detector:'eye',
  disembarking:'back',dumping:'down',embarking:'arrow',gated:'field',launcher:'arc',locking:'shield',
  locomotive:'fire',one_way:'yes',routing:'twin',throttle:'wind',whistle:'music',transition:'chain'}
 const rails={abandoned:o,high_speed:b,high_speed_electric:a,electric:t,iron:s,strap_iron:h,reinforced:d}
 return key=>{
  const n=key.split('/').pop(),has=k=>n.includes(k)
  if(has('chimney'))return has('side')?f.pave(wall(),'running_bond'):has('interior')?fill(d,1):
   f.slab(has('top')?wall():h)+plate(d,18,18,92,92,7,true)
  function wall(){return f.ramp('994337')}
  if(has('battery'))return f.slab(d)+(has('top')?f.ring(s):f.vent(d))+
   plate(has('silver')?s:h,9,has('side_b')?87:14,110,17)
  if(key.startsWith('block/')){
   const c=f.color(f.dyes,n),m=has('steel')?d:s
   if(has('post'))return f.strip(c,true)
   if(has('valve'))return f.port(m,has('front')?b:d)+f.frame(c)
   if(has('wall'))return (has('side')?f.strip(m):f.slab(m))+f.frame(c)
   if(has('strengthened_glass')){
    const edge=plate(c,0,0,128,8,1)
    const end=edge+repeat(2,i=>plate(c,3+i*103,3,19,17,4)+f.pin(12+i*103,11,.68))
    const rails=rot(90,edge)+rot(-90,edge)
    const shine=f.path(e,5,'M34 63L57 39H65L34 72Z M69 93L92 70V78Z')
    return shine+rails+(!has('side')?end+rot(180,end):has('top')?end:has('bottom')?rot(180,end):'')
   }
   const gauge=has('gauge'),y=has('bottom')?92:has('center')?54:15
   return f.glass(e)+(gauge?repeat(6,i=>fill(m,2,13,13+i*19,i%2?11:24,5)):'')+
    (has('side')?plate(c,0,0,13,128)+plate(c,115,0,13,128)+plate(c,108,y,20,20)+
     gem(gauge?m:b,118,y+10,.51):f.frame(c))+(gauge?plate(m,41,5,46,10):'')
  }
  if(n.endsWith('_track')){
   const base=f.match(rails,n),badge=f.match(badges,n)
   const ties=repeat(4,i=>f.board(base==='abandoned'?d:h,2,6+i*32,124,18,i))
   const iron=repeat(2,i=>plate(rails[base],15+i*79,0,19,128)+fill(q,4,18+i*79,2,4,124))
   return small(rot(24,ties+iron+(has('electric')?plate(j,57,0,14,128):'')),92)+
    plate(d,59,58,64,64,12)+place(63,62,56,rune(has('electric')?a:q,badges[badge]))
  }
  if(has('bore'))return f.gear(d,64,64,1.2)+small(f.rotor(s),82)
  const icons={bed:'heart',cargo:'chest',energy:'bolt',tank:'water',void:'portal',world:'spike',
   layer:'down',relayer:'chain',remover:'no',undercutter:'blade'}
  return repeat(2,i=>f.ring(d,34+i*60,103,.49))+f.path(s,3,'M5 43H123L106 97H22Z',5)+
   plate(d,4,36,120,16)+place(28,10,72,rune(has('track')?a:has('void')?v:t,icons[f.match(icons,n)]))
 }
}
