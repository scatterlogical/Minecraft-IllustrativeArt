'use strict';
const {strip}=require('./pose-strip.cjs');
const [stage,file]=process.argv.slice(2);
const roots=['stock','128','64'].map(key=>stage+'/'+key);
const block=(name,y=0,drop=0)=>({model:'sliceanddice:block/'+name,y,offset:[0,-drop,0]});
const poses=[0,37].map(y=>[block('sprinkler/floor/base'),block('sprinkler/floor/head',y)]);
poses.push([block('sprinkler/ceiling')],[{...block('sprinkler/ceiling'),x:180}]);
for(const [drop,y] of [[6.4,0],[12.8,39]]) {
  poses.push([block('slicer/block'),{model:'create:block/mechanical_mixer/pole',offset:[0,-drop,0]},
    block('slicer/head',y,drop)]);
}
poses.push([{...block('slicer/head'),x:180}]);
strip(roots,poses,file,183);
