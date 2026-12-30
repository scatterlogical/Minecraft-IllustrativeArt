const draw=require('../details/index.cjs')
const table=require('./tables.cjs')
const variants=require('./variants.cjs')
const inlays=require('./inlays.cjs')
module.exports=(kit,ns,key,recipe)=>{
 if(ns==='crafting_on_a_stick'&&/^item\/(chipped_|damaged_)?anvil$/.test(key)){
  const art=require('../arcana.cjs')(kit)
  const wear=key.includes('damaged')?2:key.includes('chipped')?1:0
  return {body:inlays.anvil(art,wear),w:128,h:128}
 }
 if(ns==='actuallyadditions'&&/^item\/drill_upgrade_(three_by_three|five_by_five)$/.test(key)){
  const art=require('../arcana.cjs')(kit)
  return {body:inlays.drill(art,key.includes('five')?5:3),w:128,h:128}
 }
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
