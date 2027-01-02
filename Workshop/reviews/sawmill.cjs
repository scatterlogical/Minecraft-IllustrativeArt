'use strict';
const fs=require('node:fs');
const strip=require('./pose-strip.cjs').strip;
const [stage,output]=process.argv.slice(2);
const roots=['stock','128','64'].map(name=>stage+'/'+name);
const path=roots[0]+'/sawmill/blockstates/sawmill.json';
const {model}=require('./inspect-cubes.cjs');
const bench=key=>model(roots[0],'sawmill',key);
const states=Object.values(JSON.parse(fs.readFileSync(path,'utf8')).variants);
if(states.length!==8)throw Error('Expected four facings with two mounting heights');
for(const step of [0,1]) {
  const poses=states.map(state=>[{...state,definition:bench(state.model.split('/').pop()),step}]);
  poses.push([{definition:bench('sawmill'),missing:'qa:missing',step}]);
  strip(roots,poses,output+step+'.png',142);
}
