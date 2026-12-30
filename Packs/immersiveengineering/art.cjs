module.exports=kit=>{
 const f=require('../../Workshop/industry.cjs')(kit)
 const {s,d,q,b,a,o,j,h,l,t,e,u,v}=f.c
 const {plate,fill,rot,repeat,small,rune,place,gem}=f
 const color=f.palette({slag:'736168',hempcrete:'c4b596',concrete:'989694',clinker:'ad5744',grit:'cab297',
  treated:'87533a',duroplast:'e4ded2',graphite:'4a4952',netherite:'50445a'})
 const icons={attention:'spark',cat:'paw',cold:'frost',creeper:'death',ear_defenders:'shield',electric:'bolt',
  falling:'down',fire:'fire',hot:'wave',magnet:'pull',shrieker:'rays',sound:'music',turret:'aim',villager:'life',
  warden:'eye',bevels:'gem',hammer:'gear',ornate:'bloom',screwdriver:'blade',treated_wood:'plant',warning:'spark',
  windmill:'wind',wirecutter:'no',wolf:'paw',fortune:'gem',antenna:'rays',induction:'wave',tesla:'bolt',
  insulation:'shield',mace:'spike',slope:'up',cell:'bolt',switchboard:'field',timer:'time',siren:'music'}
 return key=>{
  const n=key.split('/').pop(),has=k=>n.includes(k),c=color(n.replace(/[0-9]$/,''))
  const icon=ink=>rune(ink,icons[f.match(icons,n)])
  if(key.includes('stone_decoration')){
   const index=Number(n.slice(-1))||0
   const rows=has('tile')?2:has('wall')?5:has('top')?3:4
   let body=fill(c,3)
   if(/brick|tile|sill|reinforced|leaded/.test(n)){
    body=fill(d,1)+repeat(rows,y=>repeat(3,x=>
     f.ashlar(c,x*64-(has('tile')?0:y%2*32),128*y/rows,64,128/rows,index+x+y)))
    if(has('sill'))body+=plate(c,0,has('up')?0:has('down')?108:55,128,20)
    if(has('reinforced'))body+=f.frame(d)
   }
   return body+f.alpha(.32,repeat(has('sand')||has('gravel')?85:23,i=>{
    const x=(i*37+index*17)%121,y=(i*i*13+index*37)%123
    return f.path(c,i%2?5:1,'M'+x+' '+y+'l7 1 -4 4 -3 -2Z')
   }))
  }
  if(has('icon_arrow')){
   const angle=has('up')?-90:has('down')?90:has('left')?180:0
   return rot(angle,has('double')?repeat(2,i=>place(1+i*62,32,64,rune(q,'arrow'))):rune(q,'arrow'))
  }
  if(has('falling'))return rot(33,rune(q,'life'))+place(70,56,58,rune(a,'down'))
  if(has('icon_'))return icon(q)
  if(has('base_'))return f.slab(has('back')?s:a)+f.frame(d)
  if(has('banner'))return f.paper(q)+small(icon(d),63)
  if(has('upgrade'))return f.chip(has('powerpack')?o:s,icon(a))
  if(has('door')){
   const door=plate(c,0,0,128,128)+plate(d,13,12,102,104,6,true)+
    (has('top')?place(18,18,92,f.glass(e)):plate(c,20,19,88,90))+
    (has('framed')?f.frame(b):'')+(has('bottom')?gem(b,111,22,.77):'')
   return key.startsWith('item')?place(34,6,59,door)+place(34,64,59,door)+place(43,15,41,f.glass(e)):door
  }
  if(has('sign'))return (has('hanging')?f.line(d,'M24 45L64 9 104 45'):plate(c,56,54,16,66))+
   plate(c,5,36,118,56)+repeat(2,i=>plate(d,22,52+i*17,84,7))
  if(has('scaffolding'))return plate(c,0,0,128,13)+plate(c,0,115,128,13)+
   (has('sides')?f.line(c,'M4 4L124 124M4 124L124 4'):plate(c,0,0,15,128)+plate(c,113,0,15,128))
  if(has('lamp'))return fill(has('on')?a:s,4)+f.grille(d,true)+f.frame(d)
  if(has('wire'))return has('razor')?repeat(3,i=>f.ring(s,16+i*48,64,.91)):f.pipe(o)
  if(has('glass'))return f.glass(e)+f.frame(has('panzer')?d:h)
  if(has('cushion'))return f.cushion(j,'')
  if(has('curtain'))return f.strip(a,true)
  if(has('electromagnet'))return has('bottom')?f.slab(d):has('top')?f.port(s,j):f.strip(o)
  if(has('pipe'))return has('side')?f.pipe(s,j):f.port(s,has('end')?o:d)
  if(has('hatch'))return f.port(d,b)
  if(has('blueprint'))return f.spool(u)
  if(has('interface'))return has('back')?f.port(h):f.panel(h,rune(b,'gear'),has('front'))
  if(has('engineering'))return f.boards(h)+f.frame(s)
  if(key.includes('connector'))return f.panel(d,icon(j))
  if(has('fluorescent'))return rot(38,plate(has('rod')?s:e,51,3,26,122)+repeat(2,i=>plate(d,48,5+i*102,32,16)))
  if(has('glider'))return f.wings(q,'')
  if(has('grinding'))return f.gear(s,64,64,1.22)+f.ring(has('blade')?d:o)
  if(has('maneuver'))return f.belt(h)+small(f.gear(s,64,64,1),64)
  if(has('electronic'))return f.chip(has('adv')?u:l,rune(q,'bolt'))
  if(has('wolf'))return f.medallion(s,rune(t,'paw'))
  if(has('incognito'))return rune(d,'eye')
  return f.component(c,n)
 }
}
