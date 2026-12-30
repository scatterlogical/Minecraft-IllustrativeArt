module.exports=Object.assign({},...Array.from({length:2},(_,i)=>require('./zones'+i+'.json')))
