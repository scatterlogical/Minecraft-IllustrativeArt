'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {strip}=require('./pose-strip.cjs');
const [folder,file]=process.argv.slice(2);
const roots=['stock','128','64'].map(s=>folder+'/'+s);
const part=(name,offset,y=0)=>({model:'let_it_walk:block/'+name,offset,y});
const parts=str=>str.split(' ').map(s=>part(s));
const run=(id,sets)=>strip(roots,sets,file+id+'.png',174);
const state=JSON.parse(fs.readFileSync(roots[0]+'/let_it_walk/blockstates/connector_block.json'));
function connector(bits,facing='west'){
  const props={facing};
  ['north','east','south','west','down'].forEach((dir,i)=>props['lit_'+dir]=String(!!(bits&(1<<i))));
  const pose=state.multipart.filter(p=>Object.entries(p.when).every(([key,val])=>props[key]===val)).map(p=>p.apply);
  assert.equal(pose.length,6);
  return pose;
}
for(const facing of ['east','west','south','north']){
  assert.equal(new Set(Array.from({length:32},(_,i)=>JSON.stringify(connector(i,facing)))).size,32);
}
const under=bits=>connector(bits).map(p=>({...p,x:180}));
run('a',[connector(0),connector(1),connector(2),under(0),under(16),parts('allay_vessel allay_vessel_lid'),
  parts('cord_anchor'),parts('signal_lever signal_lever_handle')]);
run('b',[parts('pilot_controls_base pilot_controls_lever_left pilot_controls_lever_right'),
  parts('walker_core_body walker_core_handles walker_core_shaft'),
  ['left','middle','right'].map((s,i)=>part('control_desk_'+s,[16*i,0,0])),
  parts('leg_joint_base leg_joint_yaw leg_joint_pitch'),parts('leg_hinge_base leg_hinge_knuckle leg_hinge_tip'),
  parts('leg_swivel_base leg_swivel_knuckle leg_swivel_tip'),parts('leg_foot_static leg_foot_pad')]);
const claw=three=>{
  const key='claw_foot_multi'+(three?'3':'')+'_';
  const base=three?[part(key+'top')]:['nw','ne','sw','se'].map((s,i)=>part(key+s,[16*(i%2),0,i>=2?16:0]));
  const shifts=[[16,0,0],[-16,0,0],[0,0,16],[0,0,-16]];
  return [...base,part(key+'sole',three?[0,0,0]:[8,0,8]),
    ...['e','w','s','n'].map((s,i)=>part(key+'claw_'+s,three?shifts[i]:[8,0,8]))];
};
const jet=open=>[...parts('jet_foot_static jet_foot_pad'),...['left','right'].map((s,i)=>{
  const sign=i?-1:1,theta=open*sign*Math.PI/8;
  return {...part('jet_foot_'+s),z:-22.5*open*sign,
    offset:[8*sign*(Math.cos(theta)-1)-8*Math.sin(theta),8*sign*Math.sin(theta)+8*(Math.cos(theta)-1)+3*open,0]};
})];
run('c',[
  parts('claw_foot_static claw_foot_sole claw_foot_finger_z claw_foot_finger_z2 claw_foot_finger_x claw_foot_finger_x2'),
  claw(false),claw(true),jet(0),jet(1),parts('jet_mount_single'),
  [...parts('spiked_foot_static spiked_foot_pad'),...Array.from({length:16},(_,i)=>
    part('spiked_foot_spike'+(i%4),undefined,90*(i>>2)))]]);
