'use strict';
const {strip}=require('./pose-strip.cjs');
const {resolve}=require('./model-check.cjs');
const [stage,output]=process.argv.slice(2);
const roots=['stock','128','64'].map(name=>stage+'/'+name);
const base='sophisticatedbackpacks:block/';
const rgb=color=>[16,8,0].map(shift=>(color>>shift)&255);
const defaults={0:rgb(-3382982),1:rgb(-10342886)};
const dyed={0:[65,188,168],1:[61,50,94]};
function assemble(grade,mask,y,tints,full=false) {
  const parts=['base','straps',mask&1?'left_tank':'left_pouch',mask&2?'right_tank':'right_pouch',
    mask&4?'battery':'front_pouch'];
  if(full) {
    if(mask&4)parts.push('battery_charge');
    if(mask&1)parts.push('left_tank_fluid');
    if(mask&2)parts.push('right_tank_fluid');
  }
  const clips=resolveGrade(grade);
  return parts.map(key=>{
    const definition=resolve(roots[0],base+'backpack_'+key);
    if(definition.textures.clips)definition.textures.clips=clips;
    return {definition,y,tints};
  });
}
function resolveGrade(grade) {
  const id=grade?grade+'_backpack':'backpack';
  const json=require(roots[0]+'/sophisticatedbackpacks/models/block/'+id+'.json');
  return json.textures.clips;
}
async function review() {
  for(const [id,tints] of Object.entries({defaults,dyed})) {
    const poses=Array.from({length:8},(_,i)=>assemble('gold',i,0,tints,id==='dyed'));
    await strip(roots,poses,output+id+'.png',144);
  }
  const tiers=['','copper','iron','gold','diamond','netherite'].map(grade=>assemble(grade,0,0,defaults));
  await strip(roots,tiers,output+'tiers.png',174);
  await strip(roots,[0,90,180,270].map(y=>assemble('diamond',7,y,dyed,true)),output+'sides.png',170);
}
review();
