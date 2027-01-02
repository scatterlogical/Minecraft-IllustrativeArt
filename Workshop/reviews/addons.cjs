'use strict';
const {strip}=require('./pose-strip.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const [stage,out]=process.argv.slice(2);
const roots=['stock','128','64'].map(key=>stage+'/'+key);
const ns='/oritechthings/';
const load=(root,file)=>JSON.parse(fs.readFileSync(root+ns+file+'.json','utf8'));
const groups=['speed','efficient_speed','efficiency','processing','capacitor','acceptor','cross_dimensional'];
let fixed=0,states=0;
function inspect(name,tier) {
  const key='addon_block_'+name+(tier?'_tier_'+tier:'');
  const path='models/block/'+key;
  const model=load(roots[0],path);
  for(const variant of Object.values(load(roots[0],'blockstates/'+key).variants)) {
    assert.equal(variant.model,'oritechthings:block/'+key);
    states++;
  }
  const expected={textures:{...model.textures},elements:model.elements.map(({from,to,faces,rotation})=>{
    assert(!rotation?.angle);
    return {from,to,faces};
  })};
  if(model.elements.some(e=>e.faces.down.texture==='#1')) {
    fixed++;
    expected.textures[1]=model.textures[0];
    for(const root of roots.slice(1))assert.deepEqual(load(root,path),expected);
  }
  return {definition:expected};
}
async function main() {
  const rows=groups.map(key=>Array.from({length:key==='cross_dimensional'?1:8},(_,i)=>
    inspect(key,key==='cross_dimensional'?0:i+2)));
  assert.equal(fixed,17);
  console.log({fixed,states});
  for(const [i,row] of rows.entries()) {
    if(row.length>1)await strip(roots,row.map(p=>[p]),out+i+'.png',145);
  }
  for(const [label,x,y] of [['back',0,180],['wall',90,90],['ceiling',180,0]]) {
    await strip(roots,rows.map(row=>[{...row.at(-1),x,y}]),out+label+'.png',164);
  }
}
main();
