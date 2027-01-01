// Mekanism Generators 10.7.19.85. All hardware and fluids are drawn in placement-model UV coordinates.
'use strict';
const ns='mekanismgenerators';
const entries=[];
const parts=c=>c.use('pilot/multiblock');
const add=(key,draw,alpha='opaque',checks={})=>entries.push({key:'block/'+key,draw,alpha,...checks});
const core=c=>c.use('core');
function linked(key,neighbors,render,translucent=false,checks={}) {
  const alpha=translucent?'translucent':'opaque';
  add(key,c=>({body:render(c,0),mcmeta:parts(c).metadata(ns,key,neighbors,false,
    translucent?'TRANSLUCENT':'SOLID')}),alpha,checks);
  entries.push({key:'ctm/'+key,draw:c=>parts(c).bank(c,render),alpha});
}
const fusion=['fusion_reactor_frame','fusion_reactor_controller','fusion_reactor_logic_adapter','fusion_reactor_port'];
const fission=['fission_reactor_casing','fission_reactor_port','fission_reactor_logic_adapter'];
const glass=['reactor_glass','laser_focus_matrix'];
const turbine=['turbine_casing','turbine_valve','turbine_vent'];
const graphite='4e423c',alloy='aaa5a4',zinc='77848e';
const casing=(c,mask,color)=>parts(c).plate(color,mask);
add('bottom',c=>parts(c).plate('3c3941',0));
linked('electromagnetic_coil',[],(c,mask)=>{
  const {tube}=c.use('hardware');
  const {carbon,copper}=parts(c);
  const {bevel,turn}=core(c);
  let body=casing(c,mask,carbon);
  for(let i=0;i<4;i++)if(mask&(1<<i))body+=turn(i*90,tube(55,0,18,64,copper,33));
  body+=bevel(34,34,60,60,8,6,carbon,-26);
  for(let x=43;x<=81;x+=11)body+=tube(x,43,10,42,'da904b',41);
  return body;
});
for(const [prefix,color,neighbors] of [['fission_reactor_',alloy,fission],['reactor_',graphite,fusion]]) {
  linked(prefix+(neighbors===fission?'casing':'frame'),neighbors,(c,mask)=>casing(c,mask,color));
  linked(prefix+'logic_adapter',neighbors,(c,mask)=>{
    const {frame,vents}=parts(c);
    return casing(c,mask,color)+frame(40,38,48,51,'55413e')+
      c.use('pilot/flux').prism(64,64,16,'8d2b2e')+
      vents(14,42,24,44,3,color)+vents(90,42,24,44,3,color);
  });
}
for(const [name,color] of [['input','35ecae'],['output_coolant','36c8de'],['output_waste','ecc42a']]) {
  linked('fission_reactor_port_'+name,fission,(c,mask)=>{
    const {bevel}=core(c);
    const {connector}=parts(c);
    return casing(c,mask,alloy)+bevel(24,24,80,80,12,5,'746e71',-30)+
      bevel(30,30,68,68,9,5,color,35)+connector(64,64,29,'363540',color,name==='output_coolant');
  });
}
for(const on of [false,true]) {
  linked('reactor_controller'+(on?'_on':''),fusion,(c,mask)=>{
    const {bevel,polygon}=core(c);
    let body=casing(c,mask,graphite);
    for(const y of [24,68]) {
      body+=bevel(18,y,92,35,5,5,'1e1c23',-23);
      if(on)body+=bevel(24,y+5,80,24,4,3,y===24?'e29938':'db4b1d',42)+
        polygon([[28,y+8],[94,y+8],[78,y+13],[35,y+21]],'fff8a1',0.94);
    }
    return body;
  },false,on?{state:{other:'block/reactor_controller',regions:[[2,3,14,13]]}}:{});
  linked('reactor_port'+(on?'_output':''),fusion,(c,mask)=>{
    const {connector,teal,red}=parts(c);
    return casing(c,mask,graphite)+connector(64,64,34,'635349',on?red:teal,on);
  });
}
linked('reactor_glass',glass,(c,mask)=>parts(c).glazing(mask,'3a3435'),true);
linked('laser_focus_matrix',glass,(c,mask)=>{
  const {disk}=c.use('hardware');
  const {within}=c.use('pilot/flux');
  const {compose}=c.use('surface');
  const aperture=parts(c).glazing(mask,'3a3435')+compose({body:disk(64,64,32,'3b3239',8,-28,7),opacity:0.3})+
    within(disk(64,64,32,'664f62',8,-31,8),[[48,40,32,8],[40,48,48,32],[48,80,32,8]]);
  return within(aperture,[[48,48,32,32]],true);
},true);

add('rotational_complex_side',c=>casing(c,0,'77747a')+parts(c).bands(0,40,128,48,'ebd67f'));
add('rotational_complex_top',c=>casing(c,0,'77747a')+parts(c).connector(64,64,27,'65626a'));
add('turbine_rotor',c=>c.use('hardware').tube(0,0,128,128,'56545b',24));
linked('turbine_casing',turbine,(c,mask)=>casing(c,mask,zinc));
linked('turbine_valve',turbine,(c,mask)=>casing(c,mask,zinc)+parts(c).connector(64,64,26,'596675'));
linked('turbine_vent',turbine,(c,mask)=>casing(c,mask,zinc)+parts(c).vents(16,16,96,96,5,'68676c'));
linked('saturating_condenser',[],(c,mask)=>{
  const {rectangle}=core(c);
  let body=rectangle(0,0,128,128,'747179');
  for(let y=0;y<128;y+=16)body+=rectangle(0,y+1,128,11,'a9a6aa')+rectangle(0,y+1,128,3,'c6c4c6');
  const sides=[1,2,4,8];
  return body+c.use('connected')({surface:'window',width:14,trim:zinc,accent:'adb4bc',
    joins:sides.map(bit=>!!(mask&bit)),diagonals:sides.map(bit=>!!(mask&(bit<<4)))});
});

// Fission rods use four two-unit vertical bands across the side and one two-unit actuator at the left.
// The white translucent glow is injected by FuelAssemblyBakedModel and must stay separate.
const rods='model/fuel_assembly/';
add(rods+'control_rod_assembly',c=>{
  const {strap,tube}=c.use('hardware');
  let body=core(c).rectangle(0,0,128,128,'68636a');
  for(const x of [0,104])body+=tube(x,0,24,128,'c3bebe',27);
  for(const y of [0,24,80,104])body+=strap(0,y,128,y===24||y===80?16:24,'bbb7b6',28);
  return body;
});
add(rods+'control_rod_assembly_components',c=>{
  const {tube,bolt}=c.use('hardware');
  return core(c).rectangle(0,0,128,128,'cac9c9')+tube(0,0,16,88,'97969f',26)+bolt(8,96,7,'69676c');
});
add(rods+'fuel_rod_assembly_base',c=>parts(c).plate('434148')+parts(c).vents(25,25,78,78,4,'4c474b'));
add(rods+'fuel_rod_assembly_rods_top',c=>{
  const {disk}=c.use('hardware');
  let body=parts(c).plate('66636b');
  for(const x of [23,50,78,105])for(const y of [23,50,78,105])body+=disk(x,y,9,'959199',7,23);
  return body;
});
add(rods+'fuel_rod_assembly_side',c=>{
  const {tube,strap}=c.use('hardware');
  let body=core(c).rectangle(0,0,128,128,'434149');
  for(const x of [8,40,72,104])body+=tube(x,24,16,80,'828089',27);
  for(const y of [0,104])body+=strap(0,y,128,24,'99979d',26);
  return body;
});

// The panel and underside share a sheet with the mast and bracket islands. Masks only bound UV coverage.
function mapped(c,areas,art,scale=4) {
  return c.use('pilot/flux').within(core(c).rectangle(0,0,128,128,'45434c')+art,
    areas.map(area=>area.map(v=>v*scale)));
}
add('model/advanced_solar_generator',c=>{
  const {frame,panel,vents}=parts(c);
  const {tube,strap}=c.use('hardware');
  return mapped(c,[[0,0,34,52],[0,52,22,8],[30,52,4,8],[0,60,34,4],[34,0,2,48],[36,0,12,29],[36,36,10,12],[48,0,14,42],
    [62,12,2,8],[62,24,2,18],[48,42,6,6]],
    panel(0,0,36,96,3,12)+vents(36,0,36,96,12,'424049')+frame(0,96,32,32)+
    frame(36,96,32,32)+tube(72,0,24,58,'394a62',20)+frame(96,0,28,24)+
    strap(96,40,30,8,'cdc6c4',27)+tube(96,48,20,36,'5e5c66',21),2);
},'cutout');
add('model/solar_generator',c=>{
  const {frame,panel,vents}=parts(c);
  return mapped(c,[[0,0,32,16],[0,16,24,8],[0,24,16,3],[0,27,14,5],[24,26,4,4],[29,24,3,6]],
    panel(0,0,64,64,5,5)+vents(64,0,64,64,7,'424049')+frame(0,72,56,56,'514e52')+
    frame(64,64,32,32,'393841')+c.use('hardware').bolt(104,112,7,'828087'));
},'cutout');
add('model/bio_generator1',c=>{
  const {frame,vents}=parts(c);
  const {rectangle,polygon}=core(c);
  const {compose}=c.use('surface');
  return rectangle(0,0,128,64,'68646b')+vents(0,0,64,32,3)+frame(0,32,64,32)+
    vents(64,0,64,36,3)+frame(64,36,64,28,'484651')+
    compose({opacity:89/255,body:rectangle(0,64,48,60,'a2c1ce')+
      polygon([[4,103],[34,69],[40,71],[9,115]],'e9fffe')});
},'translucent');
add('model/bio_generator2',c=>{
  const {vents,frame}=parts(c);
  return mapped(c,[[0,0,20,25],[20,0,8,4],[20,12,8,20],[28,0,4,32],[16,25,4,7],[0,29,10,3]],
    frame(0,0,64,64,'504c55')+frame(64,0,64,64,'75747d')+
    vents(0,64,32,36,3)+vents(64,64,32,64,6)+vents(96,64,32,64,6));
},'cutout');
add('model/gas_burning_generator',c=>{
  const {frame,vents}=parts(c);
  const {tube}=c.use('hardware');
  return mapped(c,[[0,0,32,16],[3,16,10,10],[16,16,6,12],[23,16,8,12],[2,27,12,1],[0,28,16,4]],
    frame(0,0,64,64,'292736')+frame(64,0,64,64,'4a4652')+frame(12,64,40,40,'7c7b80')+
    tube(64,64,24,48,'898890',26)+vents(92,64,32,48,4,'34435a'));
},'cutout');
add('model/heat_generator',c=>{
  const {frame,vents}=parts(c);
  const {strap}=c.use('hardware');
  return mapped(c,[[0,0,32,10],[0,10,4,2],[12,10,20,2],[0,12,32,20]],
    vents(0,0,64,40,4)+frame(64,0,64,64,'544f54')+strap(0,48,64,16,'737079',26)+
    vents(0,64,64,40,4)+vents(64,64,64,36,3)+strap(0,104,128,24,'44414a',25));
},'cutout');
add('model/heat_generator_led',c=>{
  const {tube}=c.use('hardware');
  let body=parts(c).frame(0,0,64,64,'795342')+parts(c).frame(28,92,36,36,'ffa172');
  for(const x of [64,86,108])body+=tube(x,20,22,108,'ffa767',55);
  return mapped(c,[[0,0,16,16],[16,5,16,27],[0,23,1,8],[3,23,1,8],[0,31,4,1],[7,23,9,9]],body);
},'cutout');
module.exports=entries;
