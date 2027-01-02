'use strict';
const {strip}=require('./pose-strip.cjs');
const fs=require('node:fs');
const [dir,file]=process.argv.slice(2);
const roots=['stock','128','64'].map(key=>dir+'/'+key);
const tints={1:[75,210,255]};
const poses=['laser_connector','laser_connector_advanced'].flatMap(key=>{
  const {variants}=JSON.parse(fs.readFileSync(roots[0]+'/laserio/blockstates/'+key+'.json'));
  return Object.values(variants).map(({model,x,y})=>[{model,x,y,missing:'qa:missing',tints}]);
});
poses.push(...[0,1].map(step=>[{model:'laserio:block/laser_node',step,tints}]));
strip(roots,poses,file,140);
