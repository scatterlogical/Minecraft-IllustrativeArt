// Inventory art only. Placed faces are composed in block-recipes.cjs.
module.exports=kit=>{
 const f=require('../../Workshop/fabric.cjs')(kit)
 const joinery=require('./joinery.cjs')(f)
 const details=require('./details.cjs')(f)
 const garden=require('./garden.cjs')(f)
 const plants=new Set(require('./garden.json'))
 const craft=require('./craft.cjs')(f)
 const fixtures=new Set(require('./craft.json'))
 return key=>{
  if(!key.startsWith('item/'))throw Error('Unexpected Chipped item '+key)
  const [,material,part]=key.split('/')
  const name=part||material
  if(plants.has(key))return garden(material,name)
  const shape=material.endsWith('_door')?joinery:details
  const item=shape(material,name.replace(material,'X'),-1,true,name)
  return fixtures.has(key)?craft(material,name,true,item):item
 }
}
