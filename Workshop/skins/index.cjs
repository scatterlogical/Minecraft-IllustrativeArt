const {scale,path}=require('../surface.cjs')
const {decorate,cut,outline,runs,fade}=require('../uvart/materials.cjs')
const {chest,robit,apiary}=require('./objects.cjs')
const tables=require('./tables.cjs')
const heraldry=require('./heraldry.cjs')
const details=require('./features.cjs')

// Clip the finished drawing before applying each surface's opacity. This keeps glazes, stitching
// and face details inside the original UV islands and avoids stacking translucent coats.
function fit(groups,art){
 const layers=new Map()
 for(const [,alpha,code] of groups){
  const islands=outline(runs(tables[code]))
  layers.set(alpha,(layers.get(alpha)||'')+islands)
 }
 if(layers.size===1&&layers.has(255))return cut('sheet',layers.get(255),art)
 const mask=Array.from(layers,([alpha,d])=>fade(alpha/255,path('#ffffff',d))).join('')
 return '<defs><mask id="opacity">'+mask+'</mask></defs><g mask="url(#opacity)">'+art+'</g>'
}
module.exports=(kit,ns,key,[kind,w,h,recipe,mcmeta])=>{
 const id=kind==='bee'?key.slice(0,key.lastIndexOf('/')):key
 const seed=Array.from(id).reduce((n,c)=>(n*31+c.charCodeAt(0))%65521,42)
 let body
 if(kind==='herald')body=heraldry(key,recipe)
 else if(kind==='bee')body=fit(recipe[2],apiary(ns,key,recipe,seed))
 else if(kind==='chest')body=fit(recipe,chest(key))
 else if(kind==='robit')body=fit(recipe,robit(key))
 else{
  const groups=recipe.map(([color,alpha,code])=>[color,100,tables[code]])
  const drawing=decorate(kind,w,h,groups,seed)+details(ns,key,w,h,seed)
  body=fit(recipe,drawing)
 }
 const fixedResolution=w>64&&!(w%2||h%2)
 const factor=fixedResolution?1:2*Math.max(1,Math.floor(64/w))
 return {body:factor===1?body:scale(factor,factor,body),w:w*factor,h:h*factor,fixedResolution,mcmeta}
}
