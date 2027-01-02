'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {geometry}=require('./geo-check.cjs');
const {resolve}=require('./model-check.cjs');
const {strip}=require('./pose-strip.cjs');
const [assets,folder,file]=process.argv.slice(2),ns='theurgy:block/';
const load=id=>JSON.parse(fs.readFileSync(assets+'/theurgy/'+id+'.json'));
const model=name=>resolve(assets,ns+name);
const slots={};
function collect(key,definition,width){
  const groups=definition.elements.map(e=>Object.values(e.faces).flatMap(f=>{
    if(f.texture==='#fire'||!f.uv)return [];
    const [x,y,u,v]=f.uv.map(t=>t*width/16);
    if(u===x||v===y)return [];
    return [[Math.min(x,u),Math.min(y,v),Math.abs(u-x),Math.abs(v-y)]];
  }));
  slots[key]=groups;
}
const rows=[[],[],[],[],[],[]];
for(const key of ['calcination_oven','distiller','incubator_vessel','sal_ammoniac_tank','sal_ammoniac_accumulator']){
  const source=load('geo/'+key+'.geo'),geo=source['minecraft:geometry'][0];
  collect(key,geometry(source,ns+key),geo.description.texture_width);
  if(key==='distiller'){
    const animation=load('animations/distiller.animation').animations['animation.distiller.start'];
    for(const t of ['0.0','1.5']){
      const copy=structuredClone(source);
      const dy=animation.bones.top.position[t].vector[1];
      for(const c of copy['minecraft:geometry'][0].bones.find(b=>b.name==='top').cubes)c.origin[1]+=dy;
      rows[0].push([{definition:geometry(copy,ns+key)}]);
    }
  }else if(key==='incubator_vessel'){
    for(const metal of ['bronze','iron','gold'])rows[1].push([{definition:geometry(source,ns+key+'_'+metal)}]);
  }else rows[0].push([{definition:geometry(source,ns+key)}]);
}
for(const key of ['incubator','liquefaction_cauldron','pyromantic_brazier','pyromantic_brazier_lit',
  'mercury_catalyst','reformation_source_pedestal','reformation_target_pedestal','reformation_result_pedestal']){
  const name=['incubator','liquefaction_cauldron'].includes(key)?key+'_lower':key;
  const d=model(name);
  collect(key,d,d.texture_size[0]);
  d.elements=d.elements.filter(e=>Object.values(e.faces).some(f=>f.texture!=='#fire'));
  rows[key==='incubator'?1:rows[2].length<3?2:3].push([{definition:d,missing:'qa:missing'}]);
}
for(const name of ['caloric_flux_emitter','sulfuric_flux_emitter','incubator_pipe','logistics_connection_node']){
  rows[4].push([{definition:model(name),missing:'qa:missing'}]);
}
for(const name of ['item_extractor','item_inserter','fluid_extractor','fluid_inserter']){
  const filter=model('logistics_connector_filter');
  assert(Object.values(filter.elements[0].faces).every(f=>f.texture==='#missing'));
  filter.elements.shift();
  const base={definition:model('logistics_'+name)};
  rows[5].push([base],[base,{definition:filter}]);
}
if(!folder){
  const parts=Object.entries(slots).map(([key,groups])=>'  "'+key+'": [\n    '+
    groups.map(g=>JSON.stringify(g).replace(/(\],\[)/g,'],\n      [')).join(',\n    ')+'\n  ]');
  process.stdout.write('{\n'+parts.join(',\n')+'\n}\n');
}else{
  assert.deepEqual(slots,require('../../Packs/theurgy/slots.json'));
  const roots=folder==='stock'?[assets]:['stock','128','64'].map(s=>folder+'/'+s);
  rows.forEach((poses,i)=>strip(roots,poses,file+i+'.png',i===5?124:190));
}
