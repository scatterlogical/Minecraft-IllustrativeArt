// Use the same authored face geometry in the early independent generators and the master build.
const kit=require('../fittings.cjs')(require('../base.cjs'))
const draw=require('./index.cjs')
module.exports=(namespace,recipes,drawings)=>{
  for(const [key,recipe] of Object.entries(recipes)){
    if(!drawings[key]?.body)throw Error('Unknown alignment target '+namespace+':'+key)
    const art=draw(kit,namespace,key,recipe)
    if(art.mcmeta||drawings[key].mcmeta)throw Error('Animated alignment needs explicit handling '+key)
    drawings[key]=art
  }
}
