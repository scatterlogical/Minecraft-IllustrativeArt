module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  const c=f.hueFor(key,q)
  if(!item){
   if(folder('creative'))return has('side')?f.control(v,f.bolt(q)):slab(has('top')?v:d)
   return folder('resource')?f.neutral(slab(q)):has('side')?f.strip(s):slab(s)
  }
  if(folder('tool')){
   const head=n.split('_')[1],size=head==='hammer'?104:['axe','hoe'].includes(head)?112:128
   if(has('handle'))return f.neutral(small(rot(39,plate(q,56,head==='sword'?77:32,16,head==='sword'?45:90)),
    size))
   return f.neutral(small(f.tool(q,head+'_outline'),head==='hammer'?104:128))
  }
  const part=()=>{
   if(has('casing'))return small(frame(c),100)
   if(has('grindings')||has('flakes'))return repeat(6,i=>gem(c,22+i*37%90,43+i*23%60,.68))
   if(has('purified'))return f.dust(c)+f.spark(q,70,30,.56)
   if(has('reinforced'))return f.part(c,'plate')+small(has('alt')?rune(s,'shield'):frame(s),66)
   if(has('dense'))return place(8,33,92,f.part(c,'plate'))+place(24,6,92,f.part(c,'plate'))
   if(has('pebbles'))return repeat(4,i=>round(c,24+i*25,76-i%2*31,.38))
   if(has('slag'))return f.part(d,'raw')
   if(has('chunk'))return f.box(c)
   if(has('scrap'))return f.part(c,'shard')+place(5,58,64,f.ingot(c))
   if(has('slurry'))return f.drop(c)
   if(has('clump'))return f.part(c,'clump')
   return f.component(c,n)
  }
  return folder('resource')?f.neutral(part()):part()
  throw Error(key)
 }
}
