'use strict';
const {strip}=require('./pose-strip.cjs');
const {resolve}=require('./model-check.cjs');
const [stage,output]=process.argv.slice(2);
const roots=['stock','128','64'].map(folder=>stage+'/'+folder);
const prefix='create_high_seas:block/';
function engine(y,step,angle) {
  const off=step<0;
  const list=off?['body_off','lever_off','leg_off']:['body','body_glow','lever','leg','prop',
    'exhaust_1','exhaust_1_glow','exhaust_2','exhaust_2_glow'];
  return list.map(part=>{
    const definition=resolve(roots[0],prefix+'boat_engine_'+part);
    for(const e of definition.elements) {
      const turns=e.rotation?[e.rotation]:[];
      if(part==='prop')turns.push({origin:[8,-10.5,14.5],angle:step*58,axis:'z'});
      if(part==='prop'||part.startsWith('leg'))turns.push({origin:[8,0,11],angle,axis:'y'});
      if(part.startsWith('lever'))turns.push({origin:[8,19,5.1],angle,axis:'y'});
      if(part.startsWith('exhaust')&&step) {
        const centre=[part.includes('1')?4:12,11,17];
        for(const key of ['from','to'])e[key]=e[key].map((v,i)=>centre[i]+1.1*(v-centre[i]));
      }
      e.rotation=turns;
    }
    return {definition,y,step:Math.max(0,step)};
  });
}
const poses=[0,180].flatMap(y=>[engine(y,-1,0),engine(y,0,20),engine(y,1,-20)]);
poses.push([{model:'create_high_seas:item/oar_of_boat'}]);
strip(roots,poses,output+'/engine.png',182);
const states=require('node:fs').readdirSync(roots[0]+'/create_high_seas/blockstates').filter(n=>n.endsWith('_sail.json'));
for(let i=0;i<2;i++) {
  const group=states.slice(i*8,i*8+8).map(n=>[require(roots[0]+'/create_high_seas/blockstates/'+n).variants['axis=y']]);
  strip(roots,group,output+'/canvas'+i+'.png',110);
}
