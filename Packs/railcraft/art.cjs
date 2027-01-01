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
  if(key.startsWith('block/'))throw Error('Use block recipes for '+key)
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
