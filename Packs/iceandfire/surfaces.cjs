const previous=require('../../Workshop/carpentry.cjs')
const travel=require('../../Workshop/voyage.cjs')
module.exports=(key,recipe)=>/^(glider|skiff|cargo|open) /.test(recipe)?travel(recipe):previous(key,recipe)
