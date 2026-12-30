const draw=require('../details/index.cjs')
const table=require('./tables.cjs')
const variants=require('./variants.cjs')
module.exports=(kit,ns,key,recipe)=>{
 if(ns==='naturescompass'&&/^item\/naturescompass_\d{2}$/.test(key)){
  const art=require('../arcana.cjs')(kit)
  return {body:variants.compass(art,Number(key.slice(-2))),w:128,h:128}
 }
 if(ns==='railcraft'&&/^item\/[a-z_]+_rail$/.test(key)){
  const art=require('../arcana.cjs')(kit)
  return {body:variants.rail(art,key.slice(5,-5)),w:128,h:128}
 }
 return require('../alignment/fixtures.cjs')(ns,key)??draw(kit,ns,key,recipe,table)
}
