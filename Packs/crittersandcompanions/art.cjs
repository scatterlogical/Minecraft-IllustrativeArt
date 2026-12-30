module.exports=kit=>{
 const f=require('../../Workshop/flight.cjs')(kit)
 const {s,d,q,b,t,e,h,o,v,u,j,l,a,m,w}=f.c
 const {plate,fill,small,gem,rune,repeat,rot,slab,frame,ring,port,round,place,path,spin,line,leaf}=f
 const creature=(n,color)=>n.includes('octopus')?round(color,64,47,.88)+repeat(4,i=>plate(color,24+i*22,68,15,41)):
  n.includes('koi')?f.fish(o)+gem(q,62,63,.68):round(color,64,79,.91)+repeat(2,i=>plate(color,34+i*43,7,17,64,8))
 return key=>{
  const n=key.split('/').pop(),has=x=>n.includes(x),folder=x=>key.includes('/'+x+'/')
  const item=key.startsWith('item/'),index=Number(n.match(/[0-9]+$/)?.[0]||0)
  if(has('slime_block'))return f.glass(t)+frame(t)
  if(has('cocoon'))return round(q,64,64,1.14)+small(f.spool(s),98)
  if(has('acorn'))return has('hat')||folder('armor')?f.helm(h)+leaf(l,60,37,53):
   round(o,64,77,.96)+plate(h,18,29,92,35,12)+leaf(l,57,38,69)
  if(has('bucket')||folder('bucket_content')||n==='koi_fish'){
   const icon=creature(n,[has('bunny')?q:m,t,v,b][index])
   if(has('bucket'))return f.bucket(s,u)+place(33,37,62,icon)
   return !folder('bucket_content')?icon:place(33,37,62,icon)
  }
  if(has('pearl'))return has('necklace')?f.pendant(q,round(e,64,64,1)):round(q,64,64,1.06)+gem(e,50,47,.77)
  if(has('clam'))return f.helm(m)+gem(q,64,76,1.12)
  if(has('wing'))return f.wings(e,'butterfly')
  if(has('armor'))return f.wings(e,'butterfly')+small(f.chest(f.hueFor(n)),78)
  if(has('hook'))return f.hook(s)
  if(has('silk'))return has('lead')?f.link(q):f.spool(q)
  if(has('bottle'))return f.flask(has('snail')?l:t)
  throw Error(key)
 }
}
