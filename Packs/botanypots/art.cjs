module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const colors={...f.dyes,...f.rock,terracotta:'bc6847',bricks:'b0523a',mud:'84604c',prismarine:'54a99d',
  end_stone:'e2d7a6',nether:'61263a',red_nether:'92333e'}
 return key=>{
  if(key.endsWith('seed'))return f.neutral(f.path(f.c.s,3,'M63 117L56 61 10 23 52 28 66 47 112 13 91 61 72 70Z',5))
  if(key.endsWith('soil'))return f.neutral(f.box(f.c.s))
  const hue=f.match(f.dyes,key)||f.match(colors,key.replace(/_bricks_/,'_'))||'bricks'
  const m=f.ramp(colors[hue])
  const brick=key.includes('bricks'),glaze=key.includes('glazed')
  const band=brick?f.repeat(4,i=>f.ashlar(m,32*i,0,32,16,i)):f.plate(m,0,0,128,16,3)
  return f.four(band+f.fill(m,1,16,14,96,2)+(glaze?f.repeat(5,i=>f.gem(f.c.b,24+i*20,8,.61)):
   key.includes('concrete')?'':f.path(m,4,'M14 5H85L29 8Z')))
 }
}
