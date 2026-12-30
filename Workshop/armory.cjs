// Forged implements. Share the outline and metal silhouette between the base and any emissive pass.
module.exports=kit=>{
 const f=require('./joinery.cjs')(kit)
 const {path,rot,plate,paint,gem,ring,pin,at,repeat}=f
 const {h,b,q,s,d}=f.c
 const tool=(m,key,grip=h)=>{
  const has=t=>key.includes(t)
  const heads={
   pickaxe:'M7 50L22 23 49 14 63 19 81 12 110 26 122 50 88 37 65 43 43 35Z',
   sickle:'M54 53L83 41 91 23 72 12 40 17 19 37 26 14 55 4 92 6 109 23 99 53 64 67Z',
   axe:'M28 15L68 22 101 7 118 49 99 72 85 49 53 46 26 51Z',
   hoe:'M26 14L69 15 104 26 119 60 95 49 62 38 25 41Z',
   hammer:'M9 13H37L41 21H87L91 13H119V53H91L87 45H41L37 53H9Z',
   shovel:'M39 14L64 4 91 14 87 52 65 69 41 52Z',
   wrench:'M32 10L54 28 76 28 95 8 99 41 71 61 54 61 29 40Z',
   dagger:'M53 78L49 40 64 28 78 45 74 78Z',
   spear:'M45 41L64 3 83 41 64 57Z',
   sword:'M51 83L48 28 64 3 80 28 77 83Z'
  }
  const id=Object.keys(heads).find(has)||'sword'
  const blade=/sword|dagger/.test(id)
  const metal=path(m,3,heads[id],4)+path(m,5,blade?'M54 68L53 30 63 13Z':
   id==='sickle'?'M49 9L89 9 97 18 79 12Z':id==='wrench'?'M37 19L43 39 60 51 37 38Z':
   id==='spear'?'M52 39L64 12 59 37Z':'M54 24L76 24 63 32Z')
  const support=plate(grip,56,32,16,90,5)+repeat(3,i=>plate(b,54,87+i*10,20,6,2))
  const guard=blade?plate(b,30,74,68,12,4)+gem(m,64,81,.87):pin(64,35,1.09)
  const body=rot(39,has('glow')||has('outline')?metal:support+metal+guard)
  return ['axe','hoe','sickle','wrench'].includes(id)?f.place(8,8,112,body):body
 }
 const bow=(m,draw)=>{
  const x=68-17*draw
  const line=path(q,3,'M86 9L'+x+' 64 86 119 82 119 '+(x-4)+' 64 82 9Z',1)
  return line+paint(m,[[3,'M79 6L104 23 119 61 105 102 78 122 93 89 97 62 93 39Z',4],
   [5,'M89 18L101 27 109 51Z']])+plate(h,95,47,24,35,6)+
   (draw?plate(b,x-2,61,116-x,6,2)+path(s,4,'M106 52L125 64 106 76Z',2):'')
 }
 const wings=(m,key)=>{
  const wing=path(m,3,key.includes('bat')?'M60 68L37 31 5 21 16 48 9 72 29 66 38 89Z':
   key.includes('butterfly')?'M60 62L27 9 5 26 21 64 9 94 36 104Z':'M60 60L8 17 12 56 21 52 25 77 35 71 44 96Z',4)+
   path(m,5,'M14 34L51 64 30 57Z')
  return wing+f.mirror(128,wing)
 }
 return {...f,tool,bow,wings}
}
