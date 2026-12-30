const furniture=require('../../Workshop/carpentry.cjs')
module.exports=(key,recipe)=>key.startsWith('models/armor/')?
 require('../../Workshop/fieldkit.cjs')(key,recipe):furniture(key,recipe)
