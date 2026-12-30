const furniture=require('../../Workshop/carpentry.cjs')
const previous=(key,recipe)=>key.startsWith('models/armor/')?
 require('../../Workshop/fieldkit.cjs')(key,recipe):furniture(key,recipe)
const travel=require('../../Workshop/voyage.cjs')
module.exports=(key,recipe)=>/^(glider|skiff|cargo|open) /.test(recipe)?travel(recipe):previous(key,recipe)
