'use strict';
const strip=require('./pose-strip.cjs').strip;
const [stage,output]=process.argv.slice(2);
const roots=['stock','128','64'].map(name=>stage+'/'+name);
const poses=[];
for(const material of ['','ceramic_','wooden_'])for(const y of [0,90,180,270]) {
  poses.push([{model:'treetap:block/'+material+'sap_collector',y},{model:'treetap:block/tap',offset:[0,16,0],y}]);
}
strip(roots,poses,output,116);
