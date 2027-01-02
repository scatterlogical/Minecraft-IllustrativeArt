'use strict';
const entries=[],masks=require('./masks.json');
const station='block/seismic_station/',brass='dda656',iron='454555',graphite='343a40',copper='b85d38';
function add(key,draw,size=16,alpha) {
  const mask=key===station+'seismogram'?null:masks[key.split('/').pop()];
  entries.push({key,composition:true,alpha:alpha||(mask?'cutout':'opaque'),draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const art=draw(k);
    return k.atlas(mask?k.crop(art,...mask):art,size);
  }});
}
for(const [name,color] of Object.entries({'new_age/magnetite_block':'59555b','tfmg/bauxite':'703d36',
  'tfmg/galena':'393768','tfmg/lignite':'352c2a'}))
  add('block/compat/'+name,k=>k.stone(color,17,13));
const trim=k=>k.tile('panel',{color:brass,rim:16,studs:1,style:'square',depth:36});
const die=k=>k.panel(4,4,8,2,'bfbab2')+k.panel(6,6,4,4,'706d69')+k.panel(4,10,8,2,'ada7a2');
add('block/projector_top',k=>trim(k)+k.panel(2,2,12,12,'cd3947',1)+k.panel(3,3,10,10,'ff9185')+
  k.bauble(8,8,5,'ffb18c',true)+k.gleam(3.2,3.5,4.7,4.8));
add('block/projector_back',k=>trim(k)+k.panel(2,2,12,12,graphite,0.89)+k.disk(8,8,4.81,'20222a',9)+
  k.bolt(8,8,3.59,'4c5356'));
add('block/seismic_wave_clear',k=>k.r(0,0,16,16,'e9f5ff',130/255)+
  k.crop(k.r(0,0,16,16,'ffffff',0.76),...masks.rim),16,'translucent');
add(station+'brass_block',k=>k.fill(brass)+k.panel(2,0,12,16,brass,1)+k.gleam(3,1,10,10,0.22));
add(station+'brass_press_top',k=>trim(k)+die(k));
add(station+'railway_gearbox',k=>trim(k)+k.panel(2,2,12,12,graphite)+
  k.disk(8,8,4.92,'4a4d51',9)+k.disk(8,8,4.34,'14151c',9)+k.disk(8,8,3.1,'090b0e',8));
add(station+'seismic_hammer_body_inner',k=>k.fill(graphite)+k.panel(2,1,12,14,'20272d')+die(k));
add(station+'seismic_hammer_body_side',k=>trim(k)+k.panel(2,2,12,12,graphite,0.95));
add(station+'seismic_hammer_pole',k=>k.fill(graphite)+k.panel(0,0,10,16,graphite)+
  k.repeat(3,i=>k.panel(0,6*i,10,2,'868581'))+k.panel(10,0,6,12,'9e9995')+k.panel(10,5,6,2,'676567'));
add(station+'sturdy_block',k=>k.tile('panel',{color:iron,rim:12,studs:1,shine:0.13}));
add(station+'sturdy_hammer_head',k=>k.fill(iron)+k.panel(0,0,12,12,iron,1.1)+k.panel(0,12,12,4,'68667b')+
  k.gleam(1,1,9,8,0.12));
add(station+'seismic_station_additional',k=>k.r(0,0,32,32,'282731')+k.r(0,0,16,32,'995928')+
  k.panel(0,0,16,32,brass,1.4)+k.panel(1.8,2,12.4,28,graphite,1.2)+k.gleam(3,3,9,11,0.08)+
  k.panel(17,0,6,10,'767b76')+k.panel(17,26,6,6,'313143')+k.bauble(20,29,1.88,'222134')+
  k.panel(24,29,4,2,'edc873')+k.r(30,24,2,8,'fffae6'),32);
function chart(k) {
  const roll=k.random(250);
  return k.fill('fff1b5')+k.pen('M0 8H16','483127',0.18)+k.repeat(46,i=>{
    const x=i/3+0.5,h=0.1+roll()*4*Math.exp(-0.09*Math.abs(i-8));
    return k.p([[x-0.15,8],[x,8-h],[x+0.16,8],[x+0.08,8+h*0.81]],'422730');
  })+k.repeat(4,i=>k.spin(i*90,8,8,k.pen('M0.5 2V0.5H2','ac6145',0.31)));
}
add(station+'seismogram',k=>k.scale(4,4,chart(k)),64);
add('item/seismogram',k=>k.fill('daa861')+k.spin(-29,8,8,k.place(0.5,3,15,10,chart(k)))+
  k.bauble(9,5,0.85,'dc4d36')+k.bauble(8,10,0.85,'438ada'));
add('item/seismic_hammer',k=>k.r(0,0,32,32,'793822')+k.repeat(2,i=>k.move(i*8,0,
  k.panel(0,2,8,5,copper)+k.panel(0,4,8,2,brass)+k.panel(0,12,8,8,copper)+k.bolt(4,16,2.33,'e18a54')))+
  k.r(17,2,10,12,'9ea3a8')+k.panel(17,2,10,10,'b8bdbe')+k.panel(17,6,10,1,'faf4e8')+k.panel(28,0,4,18,'67686a')+
  k.panel(28,5,4,2,copper),32);
module.exports=entries;
