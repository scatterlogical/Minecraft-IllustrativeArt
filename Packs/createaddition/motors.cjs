'use strict';
const wiring=require('./winding.cjs');

function pump(ctx) {
  const {slot,box,mount,coil,stator,boardwalk,copper,iron,tube,black,bolt}=wiring(ctx);
  // The 10 by 4 strip belongs to the two pulsating bellows. Their end caps stay buried.
  let body=mount(0,0,12,12,copper)+mount(1,1,10,10,'743932',-30)+mount(2,2,8,8,'431f26',-22)+
    tube(104,0,24,96,copper,38)+slot(16,3,16,6,boardwalk('573125',2))+
    coil(16,3,4,6,4)+coil(28,3,4,6,4)+mount(20,3,1,6,copper)+mount(27,3,1,6,copper)+
    box(0,16,10,4,black)+slot(16,16,16,16,stator(2,copper))+slot(18,18,12,12,boardwalk('573125'));
  for(let i=0;i<4;i++)body+=tube(i*20,128,19,32,iron,20);
  for(const x of [22,26])body+=bolt(x*8,48,5,copper);
  return {w:256,body};
}

function motor(ctx,old=false) {
  const {stator,slot,mount,coil,facing,brass,shade,frame,bearing,bolt}=wiring(ctx);
  const trim=old?shade(brass,-26):brass;
  const body=stator(3,trim)+frame(3,3,10,10,trim)+bearing(64,64,26,trim)+
    mount(16,0,16,16,trim)+slot(19,3,10,10,facing(trim,'503025'))+mount(0,16,16,16,trim)+coil(5,16,6,16)+
    frame(19,16,10,14,trim)+mount(20,20,8,6,trim)+bolt(192,219,7,'e9c066');
  return {w:256,body};
}

function alternator(ctx,old) {
  const {slot,mount,coil,cover,iron,steel,bearing,bolt,shade,box}=wiring(ctx);
  const grey=old?iron:'59575c';
  let body=mount(18,0,12,16,grey)+mount(16,2,16,12,grey)+slot(18,2,12,12,cover(grey,iron))+
    slot(2,18,12,12,cover(grey,iron))+bearing(64,192,31,steel)+slot(16,16,16,16,cover(grey,iron))+
    box(3,0,10,16,iron)+mount(3,0,1,16,iron)+mount(12,0,1,16,iron)+coil(4,0,8,16,9);
  if(old)for(const x of [0,13])body+=mount(x,0,3,16,grey);
  for(const x of [32,96])for(const y of [160,224])body+=bolt(x,y,6,shade(steel,-10));
  return {w:256,body};
}

function servo(ctx) {
  const {slot,box,mount,coil,facing,brass,iron,steel,boardwalk,bolt,tube,strap,surround}=wiring(ctx);
  // Only the upper right square and two 16 by 12 sides are used on the placed body.
  // The lower left is the adhesive in the item atlas. The renderer mounts Create's bearing on the servo.
  const gel=ctx.use('rock')({color:'70ab53',count:8,depth:30,rounded:0.12,coreLight:17,openPlanes:false});
  const pad=gel+surround(0,steel,16)+strap(0,54,128,17,iron,18)+tube(55,0,17,128,iron,18);
  let body=slot(16,0,16,16,facing(brass,'513326'))+slot(0,16,16,16,pad);
  for(const [x,y]of [[0,0],[16,16]]) {
    body+=box(x,y,16,16,iron)+mount(x,y,16,4,steel)+slot(x,y+4,16,12,boardwalk('59402c',3))+
      mount(x,y+4,16,2,brass)+mount(x,y+14,16,2,brass)+coil(x,y+6,4,8,4)+coil(x+12,y+6,4,8,4);
    for(const u of [1,15])body+=bolt((x+u)*8,(y+5)*8,5,'efb765')+bolt((x+u)*8,(y+2)*8,7,steel);
    if(x)body+=mount(x+6,y+4,4,2,'6e1717');
  }
  return {w:256,body};
}

function energyInterface(ctx) {
  const {slot,mount,box,iron,steel,black,copper,coil,facing,brass,bolt,bevel}=wiring(ctx);
  let body=slot(0,20,16,12,facing(brass,'513326'))+mount(0,18,16,2,brass)+
    mount(17,16,14,14,iron)+mount(18,17,12,12,black,-26)+coil(21,19,6,8,5)+
    mount(17,30,14,2,iron)+mount(20,30,2,2,copper)+mount(26,30,2,2,copper);
  for(const [x,lit]of [[2,false],[18,true]]) {
    body+=mount(x+1,0,10,7,iron)+mount(x,7,12,9,steel)+mount(x+1,8,10,8,iron)+
      box(x+2,8,8,3,black)+bevel((x+2)*8+2,66,60,20,4,4,lit?'fb2818':'680d19',31);
    for(const u of [x+1,x+11])body+=bolt(8*u,67,5,steel);
    for(let i=0;i<4;i++)body+=mount(x+1+i*2.5,0,2.5,7,iron);
  }
  return {w:256,body};
}

function mill(ctx) {
  const {boardwalk,surround,mount,steel}=wiring(ctx);
  return boardwalk('835c38',3,90)+surround(0,steel,14,false)+mount(0,0,16,3,steel)+mount(0,3,16,2,'737774');
}

module.exports=add=>{
  add('electric_pump/block',pump,'cutout');
  add('servo_motor/block',servo);
  add('portable_energy_interface/block',energyInterface,'cutout');
  add('rolling_mill/andesite_casing_short',mill);
  for(const suffix of ['','_old']) {
    add('electric_motor/brass_electric_motor'+suffix,ctx=>motor(ctx,Boolean(suffix)),'cutout');
    add('alternator/alternator'+suffix,ctx=>alternator(ctx,Boolean(suffix)),'cutout');
  }
  add('alternator/coil',ctx=>{
    const {mount,coil,iron}=wiring(ctx);
    return mount(0,0,16,16,iron)+coil(5,0,6,16);
  });
  add('electric_motor/brass_motor_sides',ctx=>{
    const {mount,coil,brass}=wiring(ctx);
    return mount(0,0,16,16,brass)+mount(1,0,3,16,brass,-22)+mount(12,0,3,16,brass,-22)+coil(5,0,6,16);
  });
  add('electric_motor/brass_motor',ctx=>{
    const {stator,frame,brass,bearing}=wiring(ctx);
    return stator(3)+frame(3,3,10,10,brass)+bearing(64,64,25,brass);
  });
  add('electric_motor/brass_electric_motor_back',ctx=>{
    const {mount,cover,brass}=wiring(ctx);
    return cover(brass)+mount(3,3,10,10,brass,-25);
  });
};
