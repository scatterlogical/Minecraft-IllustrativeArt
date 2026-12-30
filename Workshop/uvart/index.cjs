const {scale}=require('../surface.cjs')
const {bee,wyrm}=require('./fauna.cjs')
const {decorate}=require('./materials.cjs')
const {pot,monitor,terminal,hues}=require('./devices.cjs')
const details=require('./features.cjs')
const heraldry=require('./heraldry.cjs')
const spell=require('./spells.cjs')
const signs=new Set(['sigil','rune','noise','screen','palette','globe','portal'])
module.exports=(kit,ns,key,[kind,width,height,recipe,mcmeta])=>{
 const state=kind==='bee'?key.split('/')[2]:key.replace(/_(?:angry|sleeping|blink|blinking|sleep|nectar|injured)\b/g,'')
 const seed=Array.from(state).reduce((n,c)=>(n*31+c.charCodeAt(0))%65521,42)
 let body
 if(kind==='bee')body=bee(key,recipe,seed)
 else if(kind==='pot')body=pot(key)
 else if(kind==='monitor')body=monitor(key)
 else if(kind==='wyrm')body=wyrm(key,recipe)
 else if(kind==='herald')body=heraldry(key,recipe)
 else if(signs.has(kind))body=spell(key,kind,width,height,recipe,seed)
 else body=decorate(kind,width,height,recipe,seed,details(ns,key,width,height))
 if(ns==='powah'){
  body+=terminal(key)
  if(key.includes('reactor_')){
   const c=hues[key.split('_').pop()]
   body=body.replace(/#[0-9a-f]{6}/i,c)
  }
 }
 // Keep oversized equipment, tiny UV landmarks and palette indices on their actual lattice.
 const fixedResolution=kind==='palette'||(width>64&&width%2===0&&height%2===0)
 const factor=fixedResolution?1:2*Math.max(1,Math.floor(64/width))
 return {body:factor===1?body:scale(factor,factor,body),w:width*factor,h:height*factor,mcmeta,fixedResolution}
}
