'use strict';
// Isolate the bed under the external crossed campfire sprites.
const {resolve}=require('./model-check.cjs');
const {strip}=require('./pose-strip.cjs');
const [stage,output]=process.argv.slice(2);
const roots=['stock','128','64'].map(name=>stage+'/'+name);
const poses=[];
for(const soul of ['','soul_'])for(const kind of ['fire_pit','standing_torch'])for(const size of ['s','l']) {
  const model='additional_lights:block/fire/'+soul+'fire_for_'+kind+'_'+size+'_set';
  const definition=resolve(roots[0],model);
  definition.elements=definition.elements.filter(e=>e.faces.up?.texture==='#texture2');
  if(definition.elements.length!==1)throw Error(model);
  poses.push([{definition,step:size==='l'?2:0}]);
}
strip(roots,poses,output,116);
