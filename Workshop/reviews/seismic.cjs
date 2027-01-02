'use strict';
const {strip}=require('./pose-strip.cjs');
const ns='creategeoresonance',roots=['stock','128','64'].map(s=>require('path').join(process.argv[2],s));
// Vanilla lever PNG is absent in the reference pack. Use Create's handle only in this proof.
const lever=name=>{
  const data=require(roots[0]+'/'+ns+'/models/block/seismic_station_start_lever_'+name+'.json');
  for(const key in data.textures)if(data.textures[key]==='block/lever')data.textures[key]='create:block/analog_lever';
  return {definition:data};
};
const m=(name,offset=[0,0,0])=>({model:ns+':block/'+name,offset});
const s=(name,x=0,y=0)=>m('seismic_station_'+name,[x,y,0]);
function rot(name,origin,axis,angle) {
 const data=require(roots[0]+'/'+ns+'/models/block/seismic_station_'+name+'.json');
 const elements=data.elements.map(e=>({...e,rotation:[e.rotation,{origin,axis,angle}].filter(Boolean)}));
 return {definition:{...data,elements}};
}
const station=(on,y)=>[s('lower_right'),s('lower_left',-16),s('upper_right',0,16),s('upper_left',-16,16),
 rot('top_shaft',[8,24,8],'z',on?45:0),rot('drum',[-8,11,7.915],'x',on?90:0),
 rot('swinging_part',[-8,29.75,8],'z',on?12:0),s('hammer_piston',0,on?-2:0),
 lever((on?'down':'up')),...(on?[s('input_ink'),s('input_paper'),s('output_seismogram')]:[])]
 .map(t=>{const [x,h,z]=t.offset||[0,0,0],a=y*Math.PI/180;
   return {...t,y,offset:[x*Math.cos(a)-z*Math.sin(a),h,z*Math.cos(a)+x*Math.sin(a)]}});
const hammer=[m('placed_seismic_hammer'),m('placed_seismic_hammer_rotor')];
(async()=>{
 await strip(roots,[station(false,0),station(true,0),station(true,180),station(true,90)],'station.png',290);
 await strip(roots,[hammer,hammer.map(t=>({...t,y:180})),[s('output_seismogram')],[s('hammer_piston')],
 [m('seismic_projector'),m('seismic_projector_shaft')]],'hammer.png',174);
})();
