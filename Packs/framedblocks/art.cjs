module.exports=kit=>{
 const f=require('../../Workshop/armory.cjs')(kit)
 const {s,a,t,d}=f.c
 return key=>{
  if(key.includes('button'))return f.frame(s)+(key.endsWith('front')?f.four(f.pin(20,20,.69)):'')
  if(key.endsWith('axe'))return f.tool(s,'axe')
  if(key.endsWith('chain'))return f.link(s)
  if(key.endsWith('paste'))return f.drop(t)
  return f.ring(s,64,23,.49)+f.plate(d,25,29,78,89,8)+f.plate(key.includes('soul')?t:a,35,39,58,67)+
   f.spark(f.c.q,64,72,.87)
 }
}
