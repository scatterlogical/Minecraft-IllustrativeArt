'use strict';
const {strip}=require('./pose-strip.cjs');
const [folder,ns,file,...ids]=process.argv.slice(2);
const roots=['stock','128','64'].map(s=>folder+'/'+s);
const poses=ids.map(spec=>spec.split('+').map(part=>{
  const [name,y,step]=part.split('@');
  return {model:ns+':block/'+name,missing:'qa:missing',y:Number(y||0),step:Number(step||0)};
}));
strip(roots,poses,file,188);
