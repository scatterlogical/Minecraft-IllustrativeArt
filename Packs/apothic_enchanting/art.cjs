module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {d,h,b,l,v,k,j,t,u,m,a,q,s,e,w}=f.c
 const {plate,gem,repeat,board,fill,place,rot,frame}=f
 const sets={bee:[b,'bee'],heart:[u,'heart'],crystal:[e,'gem'],sea:[u,'water'],echoing_deep:[k,'music'],
  echoing_sculk:[t,'music'],soul_touched_deep:[k,'fire'],soul_touched_sculk:[t,'fire'],sculk:[t,'eye'],
  deep:[d,'spike'],draconic:[v,'wing'],pearl:[v,'portal'],ender_library:[k,'book'],end:[v,'eye'],geode:[m,'gem'],
  glowing:[a,'spark'],hell:[j,'fire'],melon:[l,'plant'],stone:[s,'earth'],sight:[k,'eye'],treasure:[b,'star'],
  rectifier:[t,'gear'],filtering:[h,'aim'],raven:[d,'wing'],apothic:[k,'star']}
 const tomes={archers:[l,f.bow(h,0)],boots:[u,f.boot(q)],chestplates:[s,f.chest(b)],extraction:[v,f.arrowAt(q,-90)],
  fishers:[t,f.hook(s)],helmets:[h,f.helm(s)],improved_scrapping:[b,f.gear(s,64,64)],leggings:[e,f.legs(d)],
  miners:[h,f.tool(s,'pickaxe')],others:[d,f.spark(q)],scrapping:[s,f.gear(h,64,64)],weaponry:[j,f.tool(q,'sword')]}
 return key=>{
  if(key.startsWith("particle/sga_"))return require("./glyphs.cjs")(key)
  const name=key.split('/').pop(),has=x=>key.includes(x)
  if(has('items/')){
   if(tomes[name])return f.book(tomes[name][0])+place(40,26,61,tomes[name][1])
   if(has('disks'))return f.disc(has('arcana')?v:has('eterna')?t:b)
   if(has('lead'))return f.link(has('flimsy')?h:v)
   if(has('trident'))return rot(32,plate(d,56,34,16,88)+plate(s,30,41,68,13)+repeat(3,i=>plate(s,29+i*29,14,13,34)))
   if(has('web'))return f.spin(6,f.line(m,'M64 64V8L95 43 64 29',4))
   if(has('tendril'))return f.line(t,'M19 112Q114 94 74 46T107 12',15)
   return f.book(v)
  }
  const [c,id]=sets[Object.keys(sets).find(x=>has(x))]||[h,'book']
  const n=has('_2')||has('t2')?1:has('_3')||has('t3')?2:0
  if(has('top')||has('bottom')||has('side')||has('base_shelf'))return f.boards(c,has('side')?4:6)+
   (has('bottom')?'':frame(d))+(has('top')||has('side2')?f.small(f.rune(b,id),67+n*9):'')
  const volumes=repeat(2,r=>repeat(6,i=>{
   const x=i*19+8,y=r*60+59,height=32+((i*7+r*5+n*11)%17)
   const cover=[c,w,b,c,k,t,d][(i+n+2*r)%7]
   return plate(cover,x,y-height,18,height,2)+fill(b,4,x+3,y-9,12,3)+fill(q,4,x+3,y-height+5,12,2)
  }))
  return fill(d,1)+(has('empty')?'':volumes)+repeat(3,i=>board(c,0,i*60,128,9,i))+frame(c)+
   (has('empty')||has('basic')||name==='books'?'':f.small(f.medallion(c,f.rune(q,id)),59))
 }
}
