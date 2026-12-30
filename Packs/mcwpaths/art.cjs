module.exports=kit=>{
 const f=require('../../Workshop/finishes.cjs')(kit)
 const {planks,match,timber,color,rock,pave,fill,boards,repeat,ashlar,rot,gem,plate}=f
 return key=>{
  const file=key.slice(6)
  if(file.endsWith('_planks_path')){
   const name=match(timber,file),m=color(timber,file)
   return planks(name)+repeat(4,i=>plate(m,5,7+32*i,4,7,1)+plate(m,119,7+32*i,4,7,1))
  }
  const m=color(rock,file)
  if(file.endsWith('_path'))return fill(m,3)+repeat(48,i=>{
   const x=(i*47+i*i*3)%128,y=(i*89+i*i*13)%128
   return gem(m,x,y,.14+.06*(i%3))
  })+repeat(5,i=>ashlar(m,8+i*22,13+i*37%83,18,10,i))
  return pave(m,file.slice(match(rock,file).length+1))
 }
}
