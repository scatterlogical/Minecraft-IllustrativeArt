// AdvancedAE 1.6.12. Placed structure and internals use AE2 Addon Lib connected quadrants.
'use strict';
const entries=[];
const add=(key,draw,alpha='opaque',checks={})=>entries.push({key:'block/'+key,draw,alpha,...checks});
function motion(key,frameCount,animation,draw,alpha='opaque',checks={}) {
  add(key,c=>{
    const frames=Array.from({length:frameCount},(_,i)=>[draw(c,i)]);
    return {...c.sheet(frames),mcmeta:{animation}};
  },alpha,{animation,frameCount,...checks});
}
const flux=c=>c.use('pilot/flux');
const plum='522879',violet='8d54c5',dark='301444',casework='46425b',crystal='bb81ef';
const craft='crafting/',internal=craft+'quantum_internal_',chassis=craft+'quantum_structure';
const fast={frametime:2},pulse={frametime:50,interpolate:true};
for(const small of [false,true]) {
  for(const [suffix,face] of Object.entries({'':'all',_alt:'arrow',_back:'back',_front:'front'})) {
    add((small?'small_':'')+'adv_pattern_provider'+suffix,c=>
      c.use('pilot/drivebay').provider(face,small?'8462be':violet,'eee8f8',small));
  }
}

function carrier(c) {
  return flux(c).lid(plum,casework)+c.use('core').bevel(29,29,70,70,8,5,'38364d',-25);
}
add(craft+'quantum_unit',c=>carrier(c)+flux(c).socket(64,64,18,'706389',casework));
add(craft+'quantum_accelerator',c=>{
  const {polygon,move}=c.use('core');
  const arrow=polygon([[35,39],[59,64],[35,89],[35,76],[45,64],[35,52]],'66219c')+
    polygon([[35,39],[59,64],[48,61],[35,48]],crystal);
  return carrier(c)+arrow+move(17,0,arrow)+move(34,0,arrow);
});
add(craft+'data_entangler',c=>{
  const {circuit}=flux(c),{turn}=c.use('core');
  const path=[[68,72],[56,58],[56,38],[89,38],[89,69]];
  const arm=circuit(path,'882841',13)+circuit(path,'ef594a',8);
  return carrier(c)+arm+turn(180,arm);
});
add(craft+'quantum_multi_threader',c=>{
  const {radial,prism,circuit}=flux(c);
  return carrier(c)+radial(circuit([[47,63],[47,43],[53,37],[64,37],[64,60]],'b9232e',10)+
    prism(61,39,8,'ed4743',5))+prism(64,64,17,'dd2733');
});
for(const [tier,color] of [[128,'9364c1'],[256,'e24f4f']]) {
  add(craft+'quantum_storage_'+tier,c=>carrier(c)+c.use('pilot/drivebay').leads(color)+
    flux(c).socket(64,64,13,color,casework));
}

// A one-unit swatch at U=15 V=13 covers all six faces of the dormant core. The powered
// version takes the first 15 by 15 units of the nucleus, with thin strips for the poles.
add(craft+'quantum_core',c=>{
  const {rectangle,turn,bevel}=c.use('core');
  const rail=rectangle(0,0,128,16,plum)+bevel(1,0,126,8,2,2,dark)+bevel(2,8,124,8,2,2,'642294');
  return rectangle(0,0,128,128,'8427bc')+rail+turn(180,rail)+bevel(120,104,8,8,1,1,'922ac8');
});
add(craft+'quantum_core_out',c=>flux(c).lid('e5dcf2','f5f0fa')+flux(c).socket(64,64,29,violet,dark));

function lattice(c,phase,nucleus) {
  const width=nucleus?120:128,step=width/6;
  const {rectangle,shade}=c.use('core');
  let body=rectangle(0,0,width,width,'140d22');
  for(let y=0;y<6;y++)for(let x=0;x<6;x++) {
    const wave=0.5+0.5*Math.sin(Math.PI*2*(phase+2*x-3*y+x*y)/7);
    const tone=shade(violet,wave*65-25);
    body+=flux(c).prism((x+0.5)*step,(y+0.5)*step,4+wave*6,tone,(x+y)%2?5:6);
  }
  return body;
}
motion(craft+'quantum_core_nucleus',7,fast,(c,i)=>lattice(c,i,true),'cutout');
motion(internal+'powered_animation',7,fast,(c,i)=>lattice(c,i,false));
function winding(c,tone) {
  const {prism,circuit}=flux(c);
  const {turn}=c.use('core');
  const run=circuit([[30,0],[30,31],[22,39],[0,39]],tone,7)+
    circuit([[98,0],[98,15],[54,15],[54,32],[77,32],[98,53],[113,53],[113,72],[105,72]],tone,7)+
    circuit([[0,89],[28,89],[28,81],[42,81]],tone,7);
  const diamond=circuit([[37,64],[64,41],[91,64],[64,87],[37,64],[37,60]],tone,7);
  return c.use('surface').fill('100f18')+run+turn(180,run)+diamond+prism(64,64,11,tone);
}
add(internal+'formed_face',c=>winding(c,'252331'));
add(internal+'formed_sides',c=>c.use('pilot/quadrants')('373346'),'cutout');
motion(internal+'powered_animation_tb',2,pulse,(c,i)=>winding(c,i?crystal:'282338'));
motion(internal+'powered_sides',2,pulse,(c,i)=>c.use('pilot/quadrants')(i?'563065':'201d2b',8),'cutout');

function smoked(c) {
  const {compose,ripples}=c.use('surface');
  return compose({body:ripples('252532',5,2,0,0,1),opacity:214/255});
}
add(chassis,c=>smoked(c)+flux(c).frame(15,16,'39364a'),'translucent');
add(chassis+'_formed_face',smoked,'translucent');
add(chassis+'_formed_sides',c=>c.use('pilot/quadrants')('343140'),'cutout');
function rainbow(c,i) {
  return c.use('pilot/quadrants')(c.use('pilot/drivebay').spectrum((10-i*0.5+6)%6));
}
motion(chassis+'_powered_sides',12,{frametime:25,interpolate:true},rainbow,'cutout');
add(chassis+'_powered_sides_glowmask',c=>rainbow(c,0),'cutout');

// Polished grain runs continuously across the plate, including the unbound side variants.
const flash={interpolate:true,frames:[{index:0,time:32},{index:1,time:4}]};
for(const [suffix,edges] of Object.entries({'':15,_center:0,_empty:0,_h:5,_v:10})) {
  motion('quantum_alloy_block'+suffix,2,flash,(c,i)=>{
    const {polygon,wrap,shade}=c.use('core');
    const metal=i?'49356d':'7863c1',edge=shade(metal,-37);
    const bed=c.use('surface').ripples(metal,25,2,0,0,1);
    const sheen=wrap(0,0,polygon([[19,90],[79,31],[107,7],[95,24],[34,81]],i?'d084db':'edbdff',0.66));
    return bed+sheen+(suffix==='_center'?flux(c).radial(c.use('hardware').bolt(9,9,4,edge)):'')+
      flux(c).frame(edges,8,edge);
  });
}

const crafter='quantum_crafter_';
add(crafter+'bottom',c=>flux(c).lid(dark,violet));
add(crafter+'side',c=>{
  const {fill}=c.use('surface');
  const {bevel}=c.use('core');
  const {bolt}=c.use('hardware');
  return fill(dark)+bevel(6,5,116,60,7,5,'966bca')+bevel(6,68,116,55,7,5,'7844ac')+
    bolt(18,84,6,plum)+bolt(110,84,6,plum);
});
function grid(c,progress=-1) {
  const {bevel}=c.use('core');
  let body=flux(c).lid(plum,dark);
  for(let i=0;i<9;i++)body+=bevel(27+i%3*26,27+Math.floor(i/3)*26,22,22,3,3,'8052b5');
  if(progress<0)return body;
  const angle=progress*2*Math.PI/17;
  const x=64+32*Math.cos(angle),y=64+32*Math.sin(angle);
  return body+flux(c).prism(x,y,7,'f0dcff',5)+flux(c).prism(128-x,128-y,5,'bd90ed',5);
}
add(crafter+'grid',c=>grid(c));
motion(crafter+'grid_on',17,fast,grid,'opaque',
  {state:{other:'block/'+crafter+'grid',regions:[[2,2,14,14]],eachFrame:true}});

// Four copies of the recess and the glass share one UV on each face of the reaction chamber.
// The TESR provides its own liquid, colour and hovering items.
const chamber='reaction_chamber_';
add(chamber+'bottom',c=>flux(c).lid(violet,'e9e6f2')+flux(c).socket(64,64,34,crystal,plum));
add(chamber+'top',c=>{
  const {rectangle,bevel}=c.use('core'),{radial,frame,socket}=flux(c);
  const spoke=rectangle(48,16,32,32,dark)+bevel(49,17,30,30,3,3,'e8dff6');
  return frame(15,16,plum)+radial(spoke)+rectangle(48,48,32,32,dark)+socket(64,64,15,violet);
},'cutout');
add(chamber+'sides',c=>{
  const {rectangle,bevel}=c.use('core'),{duct,socket}=flux(c);
  let body=rectangle(0,0,128,16,dark)+bevel(16,0,96,16,3,3,violet)+rectangle(0,120,128,8,plum);
  for(const x of [0,112])body+=duct(x,0,16,128,'d4cce9');
  for(const x of [16,96])body+=duct(x,48,16,72,plum);
  body+=rectangle(32,96,64,24,dark)+bevel(33,97,62,22,4,3,'6f3aa0');
  body+=rectangle(48,88,32,32,'dbcee9')+rectangle(40,48,48,40,plum)+
    bevel(49,89,30,30,3,3,'ebe3f4')+bevel(40,48,48,40,5,4,'7e43ad')+socket(64,68,17,crystal,dark);
  return body;
},'cutout');
add(chamber+'details',c=>{
  const {rectangle,bevel}=c.use('core');
  let body=rectangle(0,0,24,72,plum)+bevel(0,0,16,72,3,2,dark)+bevel(16,0,8,72,2,2,plum)+
    rectangle(120,0,8,128,'d4cce9');
  for(const [x,y] of [[13,12],[3,13],[12,13],[4,14]])body+=rectangle(x*8,y*8,8,8,'f0ecff',177/255);
  return body;
},'translucent');
motion(chamber+'rod',7,{frametime:2,interpolate:true},(c,i)=>{
  const {rectangle,shade}=c.use('core');
  const color=shade('a6edf6',Math.cos(i*Math.PI*2/7)*21);
  const shine=c.use('surface').ripples(color,12,1,0.1,2*Math.PI*i/7,0);
  return flux(c).within(shine,[[0,0,32,128]])+rectangle(8,0,8,128,'ffffff',0.51);
},'cutout');
module.exports=entries;
