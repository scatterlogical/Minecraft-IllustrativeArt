'use strict';

const copper='bb6245',iron='aaa9a7',slate='504c53';
function band(k,y,h,c) {
  return k.r(0,y,16,h,c)+k.r(0,y,16,h*0.21,k.shade(c,34))+k.r(0,y+0.73*h,16,h*0.27,k.shade(c,-35))+
    k.p([[1.7,y],[6.6,y],[5.3,y+h*0.63],[2.1,y+h*0.63]],'fff2df',0.17);
}

function rim(k,width,color) {
  const {r,repeat,spin,p,shade}=k;
  const edge=16-width;
  const lip=p([[0,0],[16,0],[edge,width],[width,width]],color)+
    p([[0,0],[16,0],[15.55,0.45],[0.45,0.45]],shade(color,32))+
    p([[width,width],[edge,width],[edge+0.32,width-0.32],[width-0.32,width-0.32]],shade(color,-38));
  const body=repeat(4,i=>spin(i*90,8,8,lip+(width>2?k.bolt(1.4,1.4,0.67,iron):'')));
  // Back the mitres only inside the stock ring.
  return r(0,0,16,width,color)+r(0,edge,16,width,color)+r(0,width,width,16-2*width,color)+
    r(edge,width,width,16-2*width,color)+body;
}

function magnet(k,top) {
  const {r,bevel,gleam,crop}=k;
  if(top)return r(1,1,14,14,iron)+bevel(1,1,14,14,1,0.73,'d8d8d5',32)+gleam(2,2,8.6,11.8,0.31);
  const shoe=band(k,0,3,'dedbda')+band(k,13,3,'dedbda')+r(0,3,16,10,iron);
  return crop(shoe,[1,0,14,16]);
}

function lamp(k,on) {
  const {p,repeat,spin,fill,disk,bolt}=k;
  const glass=on?'b7acff':'514479',light=on?'ffeed5':'79659c';
  const pane=p([[1.18,1.18],[7.52,1.18],[7.52,3.2],[3.2,7.52],[1.18,7.52]],glass)+
    p([[1.18,1.18],[7.52,1.18],[6.74,2.02],[2,2],[1.18,7.52]],light)+
    p([[7.52,3.2],[3.2,7.52],[1.18,7.52],[3.15,6.43]],on?'8e77cd':'392d5c')+
    k.gleam(2,2,3.16,3.14,0.22)+bolt(0.93,0.93,0.81,'a18159');
  return fill('472f2b')+repeat(4,i=>spin(i*90,8,8,pane))+disk(8,8,4.04,'866143',4)+
    disk(8,8,3.42,glass,4)+k.bauble(8,8,1.98,light,on);
}

function obsidian(k) {
  return k.tile('rock',{color:'282137',count:12,depth:17,openPlanes:false,gap:0.11,bevel:0.19,variation:8});
}
function angel(k) {
  const {p,spin,repeat,scale,move}=k;
  const wing=p([[7.65,12.46],[4.48,11.49],[2.16,9.04],[1.23,6.03],[4.2,6.42],[6.62,8.62]],'c77924')+
    repeat(3,i=>spin(-i*19,7.33,11.72,
      p([[7.33,11.72],[4.22,9.38],[2.17,6.54],[4.9,7.14],[6.18,8.22]],'ffda49')+
      p([[2.17,6.54],[4.9,7.14],[6.18,8.22],[4.62,7.64]],'fffab2')));
  const wings=move(0.97,0,scale(0.88,1,wing));
  return obsidian(k)+rim(k,0.69,'d09a37')+wings+move(16,0,scale(-1,1,wings))+
    move(8,4.13,scale(1,0.38,k.disk(0,0,3.45,'ffdd52',10)+k.disk(0,0,2.36,'241933',10,-21)))+
    k.star(8,11.69,1.74,'fff281',4);
}

function clock(k,on,i=0) {
  const {disk,repeat,spin,r,p}=k;
  return k.fill('4a4649')+k.bevel(0,0,16,16,1,0.7,'898483',28)+disk(8,8,6.92,slate,12,-32)+
    repeat(12,i=>spin(i*30,8,8,r(7.76,1.97,0.48,i%3?0.81:1.42,'cec2a8')))+
    (on?spin(-112.5+i*45,8,8,
      p([[7.54,8],[7.8,3.46],[8.27,3.46],[8.51,8]],'ffbd80')+
      p([[6.36,2.73],[8,2.18],[9.64,2.73],[9.1,4.03],[6.9,4.03]],'e5362b')+
      p([[6.36,2.73],[8,2.18],[9.64,2.73],[7.05,2.95]],'ff9f4b')):'')+
    disk(8,8,2.63,'351f28',8)+k.bauble(8,8,2.1,on?'ee2b24':'691918',on);
}

function meter(k) {
  const {pen,panel,p,bolt,spin,r,repeat}=k;
  return obsidian(k)+panel(1.41,2.74,13.18,10.52,'4b4348',0.61)+panel(2.05,3.39,11.9,9.24,'241e2d',0.53,-32)+
    repeat(9,i=>spin(-60+15*i,8,10.35,r(7.65,4.5,0.7,1.42,i<3?'bf3a36':i<6?'ffb64a':'a6d967')))+
    pen('M3 10.8h1.5l0.86-1.83 1.28 2.6 1-0.77h5','e04732',0.34)+
    p([[7.42,10.27],[11.23,6.34],[8.58,10.54]],'fff5cb')+bolt(8,10.36,0.94,'dcba72');
}

function warning(k,mute) {
  const {p,disk,pen,r}=k;
  const note=pen('M6 10.14V3.32L11.54 4.81V10.87',slate,0.9)+
    disk(4.96,10.04,1.62,slate,7)+disk(10.51,10.9,1.62,slate,7);
  const raider=p([[3.49,3.22],[12.51,3.22],[12,10.92],[9.41,12.51],[6.62,12.51],[4,10.92]],'858885')+
    p([[3.59,4.14],[7.93,5.61],[12.41,4.14],[12,6.88],[4,6.88]],'282635')+
    r(4.59,5.74,2.19,0.71,'9cd6bd')+r(9.22,5.74,2.19,0.71,'9cd6bd')+
    k.panel(6.77,6.53,2.46,4.81,'5c5a60',0.4);
  return k.fill(iron)+k.bevel(0,0,16,16,0.92,0.67,'dddeda',27)+(mute?note:raider)+
    pen('M1.83 2.23L13.84 14.24','772434',1.68)+pen('M1.83 1.83L13.84 13.84','ed2e2b',1.42);
}

function carpet(k) {
  const {p}=k;
  return k.bauble(5,14.36,4.75,'0bc959')+
    p([[10.97,2.78],[12.09,1.4],[14.03,1.34],[15,3.05],[14.36,4.88],[11,8],[7.3,4.45],
      [7.16,2.37],[8.45,1.21],[9.84,1.5]],'b71f31')+
    p([[10.97,2.78],[12.09,1.4],[14.03,1.34],[13.24,4.09],[10.89,6.44],[7.16,2.37],
      [8.45,1.21],[9.84,1.5]],'f24a43')+k.gleam(8.3,1.9,1.3,1.4,0.8);
}

function grass(k,side) {
  const turf=k.fill('3a1014')+k.tile('foliage',{form:'spear',size:0.76,density:9,color:'651a1a',variation:21});
  if(!side)return turf;
  const line='M0 0H16V4L14 3.42L13.15 5.87L12.37 3.82L10 4.6L9.7 3.34L6.34 4L5 5.12L4.6 3.7L2 3.09L0 4Z';
  return k.tile('soil',{seed:51,count:8,color:'7b533b',depth:13})+
    k.move(0,0.62,'<path fill="#351d19" d="'+line+'"/>')+k.crop(turf,line);
}

const designs={angel_block:angel,cursed_grrass_side:k=>grass(k,true),cursed_grrass_top:k=>grass(k,false),
  fluid_hopper_inside:k=>k.fill('434147')+k.panel(2,2,12,12,'24232a',1,-24)+k.disk(8,8,3,slate,8,-26),
  fluid_hopper_top:k=>rim(k,3,'6d696b'),fluid_hopper_outside:k=>band(k,0,5,'716e74')+
    band(k,5,1,'413e46')+band(k,6,6,'56545a')+band(k,12,4,'716e74'),
  magnet_coil_side:k=>k.repeat(5,i=>band(k,i*2,2,copper)),magnet_coil_top:k=>rim(k,1,copper),
  magnet_top:k=>magnet(k,true),magnet_side:k=>magnet(k,false),
  lapis_lamp:k=>lamp(k,false),lapis_lamp_on:k=>lamp(k,true),redstone_clock:(k,i)=>clock(k,true,i),
  redstone_clock_inactive:k=>clock(k,false),no_raider_block:k=>warning(k,false),sound_muffler:k=>warning(k,true),
  soliciting_carpet:carpet,tps_meter:meter,
  well_behaved_dropper_side:k=>k.tile('rock',{count:9,color:'827c7c',depth:15})+band(k,1,1.64,'e0ba6a')
};
module.exports=Object.entries(designs).map(([name,draw])=>({
  key:'block/'+name,composition:true,alpha:/^magnet|carpet|hopper_top/.test(name)?'cutout':'opaque',
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(name==='redstone_clock')return k.animate(8,{frametime:1},i=>draw(k,i));
    return k.atlas(draw(k));
  }
}));
