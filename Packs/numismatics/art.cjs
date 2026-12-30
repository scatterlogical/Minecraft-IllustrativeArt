module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,casing,control,switcher,nozzle,striped}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),c=f.hueFor(key)
  if(key.includes('/coin/')){
   const [metal,stamp]={bevel:[o,'gem'],cog:[b,'gear'],crown:[v,'spike'],sprocket:[s,'star'],
    spur:[h,'rays'],sun:[a,'spark']}[n]
   const edge=f.spin(12,plate(metal,60,9,8,12,2))
   if(key.includes('/outline/'))return f.spin(24,plate(q,56,6,17,8,2))
   return ring(metal,64,64,1.56)+edge+f.round(metal,64,64,.89)+small(rune(metal,stamp),69)
  }
  if(has('guide'))return f.book(h)+gem(b,63,58,.91)
  if(has('outline'))return repeat(2,i=>plate(q,5,24+i*74,118,6)+plate(q,5+i*112,24,6,80))
  if(has('card'))return plate(c,5,23,118,82,9)+plate(d,8,36,112,14)+plate(b,17,61,25,25)+
   f.place(62,51,48,rune(q,has('authorized')?'yes':has('id_')?'life':'gem'))
  const metal=has('creative')?v:has('industrial')?s:has('andesite')?d:b
  if(has('depositor'))return control(metal,rune(q,has('select')?'aim':has('locked')?'shield':'down'))
  if(has('glass')||has('display_case_front'))return f.glass(e)+frame(has('glass')?h:metal)
  if(has('endcap'))return port(metal,s)
  if(has('drum'))return f.pipe(metal,h)
  if(has('comb'))return slab(d)+f.grille(metal,true)
  if(has('front')||has('face'))return control(metal,rune(q,has('salepoint')?'gem':has('bank')?'chest':'field'))
  if(has('side')||has('short'))return striped(h,metal)
  if(has('back'))return port(h,metal)
  if(has('block')||has('casing')||has('plate'))return slab(metal)+frame(has('top')?h:d)
  throw Error(key)
 }
}
