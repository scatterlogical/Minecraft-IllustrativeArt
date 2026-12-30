module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {j,d,v,b}=f.c
 return key=>{
  const has=x=>key.includes(x)
  if(has('stain'))return f.rot(75*Number(key.at(-1)),f.path(j,2,'M5 77L34 52 61 63 82 37 115 58 77 88 41 97Z'))
  if(has('door'))return has('item')?f.draw('item/iron_door',d,d):f.boards(d)+f.frame(b)+
   (has('middle')?f.eye(j):has('upper')?f.gem(j,64,45,1.7):f.plate(b,0,91,128,14))
  if(has('portal'))return f.rune(v,'portal')
  if(has('border'))return f.plate(has('gem')?j:d,0,0,128,15)
  if(has('corner'))return f.rot(has('inner')?180:0,f.plate(has('gem')?j:d,0,0,24,24))
  if(has('gem'))return has('block')?f.slab(d)+f.jewel(j):f.jewel(j)
  return f.slab(d)
 }
}
