'use strict';
const fs=require('node:fs');
const {geometry}=require('./geo-check.cjs');
const {strip}=require('./pose-strip.cjs');
const [root,file]=process.argv.slice(2),ns='ars_additions';
const roots=['stock','128','64'].map(part=>root+'/'+part);
const read=path=>JSON.parse(fs.readFileSync(roots[0]+'/'+ns+'/'+path+'.json'));
const geo=read('geo/warp_nexus.geo'),{animations}=read('animations/warp_nexus_animations');
const poses=[0,1,2,3,4].map(i=>{
  const clone=structuredClone(geo);
  const bones=clone['minecraft:geometry'][0].bones;
  const find=name=>bones.find(b=>b.name===name);
  const spin=animations.spin.bones,closed=animations.closed.bones;
  const dy=i===4?closed.top_half.position.vector[1]:spin.top_half.position[i+'.0'].vector[1];
  for(const name of ['top_half','top_decoration']){
    for(const cube of find(name).cubes)cube.origin[1]+=dy;
  }
  if(i===4){
    const cube=find('cube');
    cube.rotation=cube.rotation.map((v,j)=>v+closed.cube.rotation.vector[j]);
    cube.pivot[1]+=closed.cube.position.vector[1];
    cube.cubes[0].origin[1]+=closed.cube.position.vector[1];
  }else find('magic_cube').rotation=[0,i*spin.magic_cube.rotation['4.0'].vector[1]/4,0];
  return [{definition:geometry(clone,ns+':block/warp_nexus'),y:[0,45,180,270,0][i]}];
});
strip(roots,poses,file,202);
