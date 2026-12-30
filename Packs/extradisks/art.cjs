module.exports=kit=>{
 const f=require('../../Workshop/network.cjs')(kit)
 return key=>{
  const name=key.split('/').pop()
  const kind=name.includes('chemical')?'chemical':name.includes('fluid')?'fluid':'item'
  const value=parseInt(name,10)
  const tier=name.startsWith('infinite')?9:value?[256,1024,4096,16384,65536,262144,1048576,8388608].indexOf(value)+1:0
  if(value&&tier===0)throw Error(key)
  return f.drive(kind,tier,key.startsWith('block/')?'block':name.endsWith('part')?'part':'disk')
 }
}
