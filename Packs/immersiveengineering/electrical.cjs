'use strict';

const levels={lv:'b0a99f',mv:'cf734b',hv:'dfa948',creative:'ac50b7'};
function capacitor(t,level,side,state) {
  const {wood,plate,rail,stud,shade,ribs,socket,iron,steel,polished,oak,blue,amber}=t;
  const tier=levels[level],mark=state==='in'?blue:amber;
  let body=wood(0,0,16,16,oak,0)+t.rim(0,0,16,16,t.dark,10);
  if(side==='side')body+=ribs(0,4,16,8,8,steel)+rail(0,3,16,1.4,polished)+rail(0,11.6,16,1.4,polished);
  for(const x of [1.2,14.8])for(const y of [1.2,14.8])body+=stud(x,y,0.89,tier);
  if(side==='up')for(let i=0;i<4;i++)body+=t.turn(90*i,rail(5,2.8,6,1.1,tier)+
    t.facet([[5,3.9],[5.9,3.1],[4.1,1.8],[3.2,2.3]],shade(tier,-15)));
  if(state!=='none')body+=plate(5,5,6,6,iron)+rail(6.7,4,2.6,8,mark)+socket(8,8,2.4,polished,false);
  return body;
}

function device(t,key) {
  const {rail,lamp,fill,plate,panel,stud,ribs,drum,socket,iron,navy,steel,polished,black,blue,amber,red,brass,copper}=t;
  if(key.startsWith('dynamo')) {
    const chassis=panel(0,0,16,16);
    if(key.endsWith('bottom'))return chassis;
    if(key.endsWith('top'))return chassis+socket(8,8,2,iron,false);
    if(key.endsWith('front'))return chassis+plate(2,2,12,12,copper)+socket(8,8,7,steel);
    return chassis+ribs(1,3,14,10,7,copper)+lamp(8,15,1.1,red);
  }
  if(key.startsWith('thermoelectric')) {
    if(key.endsWith('side'))return ribs(0,0,16,16,8,iron)+rail(0,0,16,2,black)+rail(0,14,16,2,black);
    const top=key.endsWith('top');
    return panel(0,0,16,16)+plate(3,3,10,10,top?copper:steel)+plate(4,4,8,8,iron)+
      (top?lamp(8,8,2.2):stud(8,8,1.25));
  }
  if(key.startsWith('electromagnet')) {
    if(key.endsWith('bottom'))return panel(0,0,16,16)+lamp(8,8,1.8);
    if(key.endsWith('top'))return panel(0,0,16,16)+ribs(2,2,12,12,6,copper,false);
    return panel(0,0,16,16)+ribs(2,3,12,4,6,copper)+socket(8,8,2,polished,false)+
      rail(1,7,2,9,iron)+rail(13,7,2,9,iron);
  }
  if(key.startsWith('furnace_heater')) {
    let body=key.endsWith('overlay')?'':panel(0,0,16,16,navy,steel);
    if(key.endsWith('socket'))return body+socket(8,8,2.6,steel,false);
    const color=key.includes('active')?'f76618':'0e101c';
    for(const y of [4,7,10]) {
      if(!key.endsWith('overlay'))body+=plate(4,y-0.4,8,1.8,black,-43);
      body+=fill(5,y,6,1,color)+rail(5,y,6,1,color);
    }
    return body;
  }
  if(key.startsWith('pipe_valve')) {
    if(key.endsWith('connector'))return plate(0,0,16,16,polished)+plate(5,5,6,6,iron)+lamp(8,8,2,red);
    if(key.endsWith('side'))return drum(0,0,16,16,polished)+rail(0,5,16,6,'84534a')+stud(8,8,1.6,brass);
    return panel(0,0,16,16,steel,polished)+socket(8,8,5.9,polished);
  }
  if(key==='hatch_front')return plate(3,3,10,10,iron)+rail(4,10,8,1.2,polished)+stud(8,7,1);
  if(key.startsWith('fluid_')) {
    const pump=key.startsWith('fluid_pump'),out=key.endsWith('out'),plain=key.endsWith('none');
    if(!pump&&(plain||out)) {
      let body=panel(0,0,16,16,iron,polished);
      if(out)body+=plate(6,0,4,2,amber);
      for(let x=1;x<16;x+=2)body+=rail(x,2,1,12,polished);
      return body+rail(1,5,14,1,polished)+rail(1,9,14,1,polished)+rail(1,13,14,1,polished);
    }
    const side=pump&&key.includes('side');
    const body=panel(0,0,16,16,side?navy:steel,polished);
    if(plain)return body+(side?rail(0,13,16,3,steel):plate(4,4,8,8,iron)+plate(6,6,4,4,steel));
    return body+socket(8,8,6,side?navy:steel)+lamp(8,1.7,1.57,out?amber:blue);
  }
}

function engine(t,key,frame=0) {
  const {ribs,panel,turn,iron,steel,black,polished,oak,copper,brass,lamp,socket,dial,rail,grille,shade,line}=t;
  const body=panel(0,0,16,16,black,steel);
  if(key==='generator')return body+ribs(3,3,10,10,5,copper,false);
  if(key==='radiator')return body+grille(2,2,12,12,5,'292834');
  if(key==='heavy_engineering')return body+rail(4,3,2,10,steel)+socket(6,9,3.6,brass)+
    line([[5,7],[7,5],[11,5],[11,3]],1.6,polished)+grille(9,9,5,5,2,iron);
  if(key==='light_engineering')return body+ribs(3,3,5,10,3,copper)+socket(6,9,3.2,brass,false)+
    dial(10,6,2.7)+rail(8,11,6,2,copper);
  if(key==='basic_engineering')return t.planked(0,0,16,16,oak,steel,0);
  const resonance=key==='resonanz_engineering';
  const color=resonance?shade('19606c',Math.round(Math.cos(frame*Math.PI/4)*31)):'a31820';
  let wires='';
  for(let i=0;i<4;i++)wires+=turn(i*90,line([[7,7],[7,4],[10,4],[10,2]],1.4,shade(color,-31))+
    line([[7,7],[7,4],[10,4],[10,2]],0.86,color));
  return body+wires+socket(8,8,3.1,color,false)+lamp(8,8,1.45,resonance?shade(color,64):'ee281f');
}

function barrel(t,material,state) {
  const {steel,iron,polished,blue,amber,oak,dark,rail,panel,planked,wood,ribs,plate,stud,lamp,socket}=t;
  const metal=material==='metal';
  if(state==='side') {
    if(metal)return ribs(0,0,16,16,4,polished,false)+rail(0,0,16,1,steel)+rail(0,15,16,1,steel);
    return wood(0,0,16,16,oak,90,6)+rail(0,3,16,1.3,iron)+rail(0,12,16,1.3,iron)+
      stud(3,3.7,0.46)+stud(13,12.6,0.46);
  }
  let body=metal?panel(0,0,16,16,polished,steel):planked(0,0,16,16,oak,dark);
  if(state!=='up_none')body+=socket(8,8,4.2,metal?steel:dark,!metal)+lamp(8,1.9,1.66,state==='up_in'?blue:amber);
  else body+=plate(4,4,8,8,metal?steel:oak)+stud(8,8,1.4,metal?polished:dark);
  return body;
}

module.exports=function electrical(add,atlas) {
  for(const level of Object.keys(levels))for(const side of ['up','down','side'])for(const mode of ['in','out','none']) {
    add('metal_device/capacitor_'+level+'_'+side+'_'+mode,t=>capacitor(t,level,side,mode));
  }
  for(const material of ['metal','wooden'])for(const state of ['side','up_none','up_in','up_out']) {
    add(material+'_device/barrel_'+state,t=>barrel(t,material,state));
  }
  for(const [tier,color] of Object.entries({hv:'48464c',mv:'dd994a',lv:'ac5538'})) {
    const key='metal_decoration/coil_'+tier;
    add(key+'_side',t=>t.ribs(0,0,16,16,7,color,false));
    add(key+'_top',t=>{
      let body=t.plate(0,0,16,16,t.iron);
      for(let i=0;i<6;i++)body+=t.rim(i,i,16-i*2,16-i*2,color,128/(16-i*2));
      return body+t.stud(8,8,1.8,t.steel);
    });
  }
  atlas('metal_device',device,{
    16:['dynamo_bottom','dynamo_front','dynamo_side','dynamo_top','thermoelectric_gen_top',
      'thermoelectric_gen_side','thermoelectric_gen_bottom','electromagnet','electromagnet_top','electromagnet_bottom',
      'pipe_valve_connector','pipe_valve_end','pipe_valve_side','hatch_front','furnace_heater',
      'furnace_heater_active','furnace_heater_socket','furnace_heater_overlay','furnace_heater_active_overlay',
      'fluid_pump_side_in','fluid_pump_side_none','fluid_pump_side_out','fluid_pump_up_in','fluid_pump_up_none',
      'fluid_pump_up_out','fluid_placer_side_in','fluid_placer_side_none','fluid_placer_side_out']
  });
  for(const key of ['heavy_engineering','light_engineering','generator','redstone_engineering','radiator']) {
    add('metal_decoration/'+key,t=>engine(t,key));
  }
  add('wooden_decoration/basic_engineering',t=>engine(t,'basic_engineering'));
  add('metal_decoration/resonanz_engineering',(t,{sheet})=>{
    const strip=sheet(Array.from({length:8},(_,i)=>[engine(t,'resonanz_engineering',i)]));
    return {...strip,mcmeta:{animation:{frametime:10,interpolate:true}}};
  });
};
