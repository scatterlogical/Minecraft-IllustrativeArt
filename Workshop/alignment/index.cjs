const draw=require('../details/index.cjs')
const table=require('./tables.cjs')
module.exports=(kit,ns,key,recipe)=>require("./fixtures.cjs")(ns,key)??draw(kit,ns,key,recipe,table)
