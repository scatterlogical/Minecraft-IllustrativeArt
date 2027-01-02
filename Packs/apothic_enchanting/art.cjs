module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {d,h,b,l,v,k,j,t,u,m,a,q,s,e,w}=f.c
 const {plate,gem,repeat,board,fill,place,rot,frame}=f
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
  throw Error('Unknown non-block key '+key)
 }
}
