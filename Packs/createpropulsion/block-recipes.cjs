'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    if(name.endsWith('connected'))return ctx.use('connected-plates')(ctx,layout[0]===128?'omni':'rectangle',
      (k,edge)=>skin(name,k,edge));
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
function skin(name,k,edge){
  const wing=name.includes('wing'),top=name.includes('top'),inner=name.includes('inner');
  const c=wing?(name.startsWith('tempered')?'858c93':'b0b9c3'):inner?'658193':top?'bcd6eb':'a4c5d1';
  const rail=wing?'6f737c':inner?'496077':'e1f5ff';
  return k.fill(c)+(wing||top?k.pen('M0 16L16 0M0 8L8 0M8 16L16 8',k.shade(c,26),1.54):
    k.r(0,4,16,4,k.shade(c,21)))+edge(k.panel(0,0,16,1.6,rail,.26)+k.r(0,1.58,16,.32,k.shade(c,-35)),
      k.panel(14,0,2,2,rail));
}
function paint(name,k,i,n){
  const {r,fill,pen,panel,shade,iron,ink,ring,port,repeat,spin,brass,disk}=k;
  const copper='bf6b4c',dark='3c393e',steel='69696c',blue='98d9fc',violet='a459b0',platinum='cee7f1';
  const creative=name.startsWith('creative'),c=creative?violet:name.includes('liquid')?copper:name.startsWith('vector')?blue:brass;
  const nozzle=(x,y,s,metal)=>panel(x,y,s,s,metal)+ring(x+s/2,y+s/2,s*.45,dark);
  if(name.endsWith('wing')){
    const body=skin(name,k,band=>repeat(4,j=>spin(j*90,8,8,band)));
    return k.scale(.5,.5,body)+r(0,7.5,8,2,steel)+panel(0,7.5,8,2,name.startsWith('tempered')?steel:iron);
  }
  if(name.startsWith('fluid_')||name==='platinum_casing'){
    if(name.includes('window'))return fill(platinum)+panel(0,0,8,8,blue)+k.gleam(0,0,8,8);
    return skin(name,k,band=>repeat(4,j=>spin(j*90,8,8,band)));
  }
  if(name==='platinum_block')return fill(blue)+panel(0,0,16,16,platinum,1.6)+k.gleam(1,1,14,14,.8);
  if(name==='raw_platinum_block')return k.stone('b9b9a1',28,16);
  if(name.endsWith('_ore'))return k.tile('ore',{color:'e8e8c5',host:k.use('rock')({
    color:name.startsWith('deep')?'3a3842':'808085'})});
  if(name.endsWith('blade')){
    const mat=name.startsWith('copper')?copper:name.startsWith('wooden')?'906438':iron;
    return (name.startsWith('wooden')?k.wood(mat,90):fill(mat))+panel(0,0,6,14,mat)+
      panel(0,12,6,1.4,dark)+panel(6,0,1,14,shade(mat,24));
  }
  if(name==='propeller')return fill(dark)+panel(0,0,4,4,iron)+ring(2,2,1.74,ink)+
    panel(4,0,4,4,'826347')+repeat(4,j=>panel(0,4+j,8,1,j===2?brass:steel));
  if(name==='cogwheel')return fill('74543a')+panel(0,0,8,8,'916435')+panel(8,0,8,2,steel)+
    panel(0,8,8,2,dark)+ring(4,4,3,brass);
  if(name==='cable')return fill(dark)+panel(0,0,4,16,ink)+port(6,2,2,iron,platinum);
  if(name==='cable_block')return fill(ink)+repeat(4,j=>panel(0,j,4,1,dark)+panel(4,j,4,1,steel))+
    panel(8,0,4,4,iron)+panel(0,4,1,8,platinum);
  if(name.startsWith('cable_'))return fill(steel)+k.rim(dark)+repeat(4,j=>spin(j*90,8,8,
    panel(2,1,12,3,iron)+disk(3,2.55,1,platinum,6)))+port(8,8,5,ink,name.endsWith('hub')?blue:iron);
  if(name==='coral_generator')return fill(steel)+port(2,2,2,blue,dark)+panel(4,0,3.5,4,platinum)+
    panel(0,4.25,4,3.5,blue)+k.grate(4,4,4,4,3,steel);
  if(name.startsWith('coral_'))return k.liquid('bc3239','fc7670',i/n*k.tau,name.endsWith('flow'),
    name.endsWith('flow')?.895:.937);
  if(name==='lodestone_overlay')return fill('64646a')+k.grate(0,0,16,16,5,dark)+k.rim(platinum);
  if(name==='reaction_wheel')return fill(steel)+repeat(3,j=>nozzle(4*j,0,4,brass))+
    port(6,6,2,brass,ink)+panel(0,7,4,1.5,steel)+panel(0,4,4,1,brass)+panel(0,6,4,1,brass);
  if(name.startsWith('redstone_converter')){
    const live=name.endsWith('on');
    return fill(dark)+panel(0,0,3,2.75,iron)+repeat(2,j=>panel(4*j,2.75,4,4,steel)+
      pen('M'+(j*4+.45)+' 4.75h3.1',live?'ff3535':'6b1919',.71))+
      repeat(4,j=>panel(2*j,6.75,2,2,blue)+panel(2*j,7.34,2,.66,platinum))+
      port(7,1,1,platinum,blue);
  }
  if(name==='stirling')return fill(steel)+panel(0,1.5,8,8,copper)+port(4,5.5,3.44,brass,ink)+
    k.grate(8,5,7,4,4,iron)+panel(8,10,7,6,dark)+ring(11.5,13,2.88,brass);
  if(name.includes('tilt_adapter')){
    if(name.endsWith('screw_overlay'))return fill(iron)+repeat(4,j=>panel(j*4,0,3,3,platinum));
    if(name.endsWith('side_overlay'))return fill(iron)+panel(0,0,4,16,platinum);
    const advanced=name.startsWith('advanced'),mat=advanced?brass:iron;
    return fill(dark)+nozzle(advanced?3.5:4,advanced?3.5:4,4,mat)+nozzle(advanced?11:8,advanced?3.5:0,4,mat)+
      panel(0,3.5,advanced?3.5:2.25,4,steel)+repeat(3,j=>panel(0,8+j*1.5,6,1.5,mat));
  }
  if(name==='transmission_overlays')return fill(iron)+panel(0,2,7,1.5,'7e2415')+panel(0,4,5,2,'f73523');
  if(name==='transmission')return fill(dark)+nozzle(0,0,4,brass)+panel(0,4,4,4,'772e19')+
    panel(4,3.5,4,3.5,brass)+k.grate(4,0,4,3,3,'902217')+panel(8,0,5,2,'7cd270');
  if(name.startsWith('solid_burner')){
    if(name.endsWith('top'))return fill(copper)+panel(0,0,16,16,copper,1.1)+k.gleam(2,2,12,12);
    return k.stone(steel)+panel(0,0,16,4,copper)+(name.endsWith('side')?panel(0,5,16,3,dark):
      panel(2,5,12,9,iron)+panel(3,6,10,7,name.endsWith('on')?(i?'ffa738':'ef6619'):ink)+
      repeat(3,j=>panel(4+j*3,6,1.35,7,iron)));
  }
  if(name==='liquid_burner')return fill(dark)+nozzle(0,0,4,copper)+panel(8,0,4,4,copper)+
    repeat(4,j=>panel(3+j*2,4,2,4,j%2?copper:steel));
  if(name.startsWith('solid_fuel')){
    const open=name.endsWith('open');
    return fill(steel)+panel(0,0,4,4,copper)+ring(2,2,1.79,dark)+repeat(2,j=>
      open?nozzle(11.5,4.5*j,4.5,iron):panel(11.5,4.5*j,4.5,4.5,iron))+
      repeat(3,j=>panel(4+j*2,0,2,8,j===1&&open?ink:copper));
  }
  if(name.includes('multiblock')){
    const large=name.endsWith('3x3x3'),mat=creative?violet:copper;
    return fill(dark)+(large?nozzle(0,0,6,mat)+panel(6.125,0,6,2.25,mat)+nozzle(3.875,6.125,5.25,steel)+
      panel(0,6.125,3.75,5.25,steel):nozzle(0,4.125,4,mat)+nozzle(4.125,4.125,3.5,steel)+
      panel(1.875,0,2,4,mat)+panel(0,0,1.75,3.5,steel))+panel(0,12,5,1,mat);
  }
  if(name.startsWith('stuff/')){
    const s=name.includes('3x3x3')?6:4;
    return fill(dark)+nozzle(0,0,s,blue)+port(s*.5,2.0625*s,s*.5,platinum,blue)+
      nozzle(s,s*1.5625,s,steel)+port(10,6.875,2,blue,ink);
  }
  if(name.includes('vector_thruster'))return fill(dark)+nozzle(0,0,3,c)+panel(0,3.75,3,3,c)+
    repeat(2,j=>nozzle(2.25+j*3,11.25,2.5,c)+panel(2.25+j*3,8,2.5,1.75,c))+
    repeat(3,j=>panel(3+j*2,0,2,6,j===1?steel:c))+panel(6.25,4.25,2,1,'872432')+
    panel(6.25,5.5,2,1,'a83024');
  if(name==='ion_thruster')return fill(dark)+nozzle(0,0,4,platinum)+port(2,6,2,blue,ink)+
    panel(4,0,3,3,brass)+panel(4,3,3,3,brass)+ring(5.5,1.5,1.5,'ffe497')+
    panel(7,0,4,2,brass)+repeat(3,j=>panel(7,2+1.35*j,4,1.35,steel))+panel(4,6,2.5,1.5,brass);
  if(name==='creative_thruster')return fill(dark)+nozzle(0,0,5,c)+nozzle(0,5,5,c)+panel(5,10,7,4,violet)+
    panel(5,14,7,1.5,steel);
  if(name==='thruster')return fill(dark)+repeat(2,j=>nozzle(6,6+3.5*j,3.5,steel)+
    panel(3*j,0,3,3.5,copper))+panel(0,4,6,3,steel)+panel(6,0,3.5,3,steel)+panel(6,3,3.5,3,steel)+
    panel(0,0,3,3,copper,.26)+panel(.55,.55,1.9,1.9,'a05539',.14)+panel(2,12.5,3,3,copper);
  throw Error(name);
}
