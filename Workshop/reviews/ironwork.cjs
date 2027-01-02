'use strict';
const fs=require('node:fs');
const {strip}=require('./pose-strip.cjs');
const [dir,file]=process.argv.slice(2);
const roots=['stock','128','64'].map(key=>dir+'/'+key);
const state=name=>JSON.parse(fs.readFileSync(roots[0]+'/mcwfences/blockstates/'+name+'.json'));
const types=fs.readdirSync(roots[0]+'/mcwfences/blockstates').filter(f=>f.endsWith('_metal_fence.json'));
function fence(file,reverse) {
  const {multipart}=state(file.slice(0,-5));
  const sections=['bottom','middle','top'].filter(key=>multipart.some(p=>p.when?.fencepart===key));
  return sections.flatMap((part,i)=>multipart.filter(p=>!p.when||
    (p.when.fencepart===part&&(p.when.north||p.when.south))).map(p=>({
      ...p.apply,y:(p.apply.y||0)+(reverse?270:90),offset:[0,i*16,0]
    })));
}
function gate(type,reverse) {
  return ['bot','top'].map((part,i)=>({
    model:'mcwfences:block/double_gate/'+type+'_metal_fence_gate_'+part,y:reverse?270:90,offset:[0,i*16,0]
  }));
}
async function check() {
  const gates=['bastion','curved','majestic','mesh','panelled'];
  for(const side of [0,1]) {
    const poses=[...types.map(f=>fence(f,side)),...gates.map(g=>gate(g,side))];
    for(let i=0;i<poses.length;i+=6)await strip(roots,poses.slice(i,i+6),file+side+'-'+i+'.png',186);
  }
}
check();
