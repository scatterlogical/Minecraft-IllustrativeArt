module.exports=Object.assign({},...Array.from({length:9},(_,i)=>require('./zones'+i+'.json')))
