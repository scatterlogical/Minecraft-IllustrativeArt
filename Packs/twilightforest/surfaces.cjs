const furniture=require('../../Workshop/carpentry.cjs')
const previous=(key,recipe)=>key.startsWith('models/armor/')?
 require('../../Workshop/fieldkit.cjs')(key,recipe):furniture(key,recipe)
const travel=require('../../Workshop/voyage.cjs')
module.exports=(key,recipe)=>{
 const art=/^(glider|skiff|cargo|open) /.test(recipe)?travel(recipe):previous(key,recipe)
 // The chest compositor in Twilight Forest 4.8.3345 divides by floor(sheet width / 128).
 return key.startsWith('entity/chest_boat/')?{...art,fixedResolution:true}:art
}
