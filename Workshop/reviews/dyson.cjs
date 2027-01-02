'use strict';
// Apply the two block entity PoseStacks from Dyson Cube Project 1.0.5 in vertex order.
const {resolve}=require('./model-check.cjs');
const {strip}=require('./pose-strip.cjs');
const [folder,file]=process.argv.slice(2);
const roots=['stock','128','64'].map(s=>folder+'/'+s);
const turn=(axis,angle,origin=[0,0,0])=>({axis,angle,origin});
function part(name,offset,turns=[]) {
  const definition=resolve(roots[0],'dysoncubeproject:block/'+name);
  for(const element of definition.elements)element.rotation=[element.rotation,...turns].filter(Boolean);
  return {definition,offset};
}
function ejector(pitch,yaw) {
  const pivot=[0,8,8];
  return [part('em_railejector_base'),part('em_railejector_gun',[0,40,16],[
    turn('z',-pitch,pivot),turn('x',-yaw,pivot),turn('z',90),turn('y',-180)])];
}
function receiver(pitch) {
  const anchor=[0,64,16],spin=turn('y',90);
  return [part('ray_receiver_base'),part('ray_receiver_plate',[0,32,0]),
    part('ray_receiver_lens_stands',anchor,[spin]),
    part('ray_receiver_lens',anchor,[turn('x',90-pitch,[0,8.8,8]),spin])];
}
strip(roots,[ejector(15,20),ejector(65,160),receiver(15),receiver(90)],file,272);
