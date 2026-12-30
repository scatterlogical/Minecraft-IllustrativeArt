const draw=require('../details/index.cjs')
const table=require('./tables.cjs')
module.exports=(kit,ns,key,recipe)=>draw(kit,ns,key,recipe,table)
