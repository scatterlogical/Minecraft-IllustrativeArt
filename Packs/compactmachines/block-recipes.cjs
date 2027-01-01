'use strict';

const entries=[];
function add(name,units,paint,alpha='opaque') {
  entries.push({key:'block/'+name,composition:true,alpha,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(k.scale(units/16,units/16,paint(k)),units);
  }});
}

// The three coplanar layers use complementary square footprints. Only index zero receives colour.
function frame(k) {
  return k.compose({body:k.tile('panel',{color:'36343c',rim:12,corner:4,studs:1,depth:22,shine:0.025}),
    mask:k.box(1.5,1.5,13,13),reverse:true});
}
function chamber(k,c) {
  const {bevel,r,spin,p,repeat,shade}=k;
  const dark=shade(c,-81);
  return r(1.5,1.5,13,13,dark)+bevel(1.5,1.5,13,13,1.55,0.74,c,28)+
    repeat(4,i=>spin(90*i,8,8,
      p([[2.1,3.25],[3.29,2.08],[6.35,6.21],[5.97,6.56]],shade(c,-36))+
      p([[2.1,3.25],[5.97,6.56],[4.6,5.94]],shade(c,-61))+
      p([[3.29,2.08],[4.55,2.19],[5.56,3.19]],shade(c,29))))+
    p([[3.4,10.3],[9.82,2.28],[12.3,2.28],[4.6,11.8]],'ffffff',0.14)+
    bevel(4.92,4.92,6.16,6.16,1.3,0.63,shade(c,-47),-45)+
    bevel(5.48,5.48,5.04,5.04,0.83,0.57,dark,33);
}
function aperture(k) {
  return k.r(6,6,4,4,'124328')+k.bevel(6,6,4,4,0.61,0.47,'3ab451',35)+
    k.bevel(6.65,6.65,2.7,2.7,0.34,0.36,'0f1e20',-24)+
    k.p([[6.16,7.59],[6.66,6.2],[8.44,6.15],[7.27,6.57]],'cbff9e',0.84);
}
add('machine/border',32,frame,'cutout');
add('machine/tint',32,k=>chamber(k,'dedede'),'cutout');
add('machine/overlay',32,aperture,'cutout');

const grades={tiny:'a58051',small:'babdbb',normal:'dfbd4e',large:'322744',giant:'54c8bd',maximum:'a6ace2'};
for(const [grade,c] of Object.entries(grades)) {
  add('upgrades/upgrade_'+grade,16,k=>frame(k)+chamber(k,c)+aperture(k));
}

// Preserve the three-by-three wall relief and its directional tile positions.
function wall(k,active=-1) {
  const {repeat,spin,bevel,p,pen,bolt}=k;
  const shell=bevel(0,0,16,16,0,0.46,'30373f',16)+bevel(0.67,0.67,14.66,14.66,1.42,0.57,'434952',-18);
  const divisions=repeat(4,i=>spin(90*i,8,8,
    pen('M5.72 1.08V14.87','282e38',0.21)+pen('M5.93 1.38V14.6','59616b',0.13)+
    p([[1.25,3.82],[1.25,2.26],[2.31,1.24],[4.19,1.24],[2.73,1.85]],'69707a',0.48)+
    bolt(1.09,1.09,0.48,'60656d')));
  const mark=active<0?'':k.move(1.3+active%3*4.57,1.3+Math.floor(active/3)*4.57,
    k.panel(0.14,0.14,4,4,'286d99',0.4)+k.gleam(0.71,0.81,2.27,1.85,0.23));
  return shell+p([[1.29,9.92],[9.13,1.26],[13.27,1.26],[1.31,12.55]],'959da3',0.11)+
    p([[2.63,14.73],[14.68,3.01],[14.68,4.22],[4.39,14.73]],'acb5bc',0.07)+
    divisions+mark+bevel(5.57,5.57,4.86,4.86,0.62,0.47,'323943',-20)+
    p([[6.11,7.82],[6.14,6.18],[8.75,6.18],[7.03,6.49]],'4a5361');
}
add('wall',16,k=>wall(k));
const indicator='M12 2h0.5v1h1V2h0.5v2h-2Z';
for(const [name,index] of Object.entries({up:0,down:6,west:3,east:5,north:1,south:7,none:-1})) {
  add('tunnels/'+name,32,k=>k.compose({body:wall(k,index),mask:k.box(6,6,4,4)+indicator,reverse:true}),'cutout');
}
add('tunnels/indicator',32,k=>k.crop(k.r(12,2,2,2,'ffffff')+k.r(12,3.6,2,0.4,'cccccc'),indicator),'cutout');
add('tunnels/tunnel',32,k=>k.r(6,6,4,4,'57595d')+k.bevel(6,6,4,4,0.37,0.51,'acb2b6',27)+
  k.bevel(7,7,2,2,0.28,0.25,'25232b',-21),'cutout');
add('workbench/sides',32,k=>k.tile('panel',{color:'53535b',rim:13,studs:1,depth:24,corner:7}));
add('workbench/top',32,k=>k.tile('panel',{color:'d6d5d1',rim:6,studs:0,depth:18,corner:4})+
  k.repeat(4,i=>k.spin(90*i,8,8,k.p([[2.3,5.2],[2.3,2.3],[5.2,2.3],[2.7,2.7]],'95969b'))));
module.exports=entries;
