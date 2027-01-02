module.exports=kit=>{
  const f=require('../../Workshop/flight.cjs')(kit)
  return key=>{
    if(key.startsWith('item/'))return f.dust(f.hueFor(key.split('/').pop()))
    throw Error(key)
  }
}
