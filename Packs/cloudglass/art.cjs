module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 return key=>{
  const m=f.color(f.dyes,key)
  const haze=f.paint(m,[[4,'M0 51L33 36 72 40 99 21 128 27V51L92 46 31 59 0 56Z'],
   [2,'M0 98L41 88 81 96 112 81 128 83V113L71 119 0 111Z'],[5,'M16 48L39 40 60 43Z M54 85L83 74 103 77Z']])
  return f.alpha(key.includes('transparent')?.23:.67,f.fill(m,3)+haze)+f.alpha(.6,f.four(f.fill(m,4,0,0,128,2)))
 }
}
