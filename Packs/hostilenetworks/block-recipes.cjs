'use strict';

const rhythm=require('./playback.json')['block/data_center_north'];
const ink='101322',steel='363847',mint='14ecbd',ice='62ddff',amber='ffb32d';
const modes={energy:mint,inputs:ice,models:'edeae3',outputs:'ef4853'};
function housing(k) {
  return k.fill(ink)+k.bevel(0,0,16,16,1.48,0.69,steel,24)+
    k.repeat(4,i=>k.spin(90*i,8,8,k.bolt(1.19,1.18,0.56,'73737d')));
}

function ribs(k,warm) {
  const {r,p,panel,repeat,move}=k;
  const [a,b]=warm?[amber,'ff7530']:[ice,mint];
  const louver=panel(0,0,11.9,1.62,'151724',0.26,-25)+
    p([[0.33,0.37],[11.6,0.37],[10.39,1],[1.1,1.18]],warm?'544040':'344959');
  // The model samples the light bars separately on three sides at y=3..4.
  return housing(k)+panel(1.6,1.65,12.8,3.64,'181b26',0.38,-36)+
    r(3,3,3,1,a)+r(9,3,4,1,b)+r(3.28,3.08,1.31,0.32,'fffbda')+r(9.22,3.1,2.25,0.3,'fffbda')+
    repeat(4,i=>move(2.05,5.87+i*2.04,louver+k.disk([8,6,10,4][i],0.87,0.37,warm?b:'b0ec40',5)));
}

function hatch(k) {
  const {disk,repeat,spin,p}=k;
  const vane=p([[8,8],[7.7,3.24],[9.21,3.41],[11.1,4.66],[10.13,5.76]],'515562')+
    p([[8,8],[10.13,5.76],[11.1,4.66],[9.23,5.02]],'323440')+
    p([[7.7,3.24],[9.21,3.41],[11.1,4.66],[9.47,3.98]],'737485');
  return housing(k)+disk(8,8,5.89,'202233',10,-27)+disk(8,8,4.94,ink,10)+
    repeat(6,i=>spin(i*60,8,8,vane))+disk(8,8,1.96,steel,6)+k.bolt(8,8,1,'66687c');
}

function skull(k,color) {
  const {p}=k;
  const socket=p([[0.14,-0.32],[1.24,-0.8],[1.08,0.19],[0.41,0.43]],ink);
  return p([[-1.67,-0.9],[-0.88,-1.76],[0.71,-1.84],[1.67,-1],[1.58,0.57],[1,0.91],
    [0.88,1.74],[0.26,1.74],[0,1.25],[-0.26,1.74],[-1,1.74],[-1.07,0.84],[-1.66,0.42]],color)+
    p([[-1.49,-0.93],[-0.82,-1.65],[0.55,-1.68],[-0.8,-1.31]],'ffffff',0.77)+
    socket+k.scale(-1,1,socket);
}

function port(k,mode) {
  const c=modes[mode];
  const {panel,move,p,spin,repeat,r}=k;
  const plug=panel(3.17,3.17,9.66,9.66,c,0.59)+panel(4.21,4.21,7.58,7.58,ink,0.37,-26);
  const arrow=p([[-2.7,-0.35],[-0.91,-0.35],[-0.91,-2.04],[0.91,-2.04],[0.91,-0.35],
    [2.7,-0.35],[0,2.04]],c);
  const symbol=mode==='models'?k.scale(1.39,1.39,skull(k,c)):mode==='energy'?
    p([[-0.42,-2.93],[2.06,-2.93],[0.39,-0.61],[2.31,-0.69],[-1.35,3.06],[-0.51,0.53],[-2.3,0.6]],c):
    spin(mode==='inputs'?0:180,0,0,arrow)+r(-2.42,2.21,4.84,0.48,c);
  return housing(k)+repeat(2,i=>spin(i*180,8,8,panel(1.32,3,1.2,10,'1b1b25',0.22,-18)+
    repeat(4,j=>r(1.55,4.17+j*2.22,0.74,1.18,'a47949'))))+plug+move(8,8,symbol);
}

function display(k,computer,i) {
  const {r,p,move,pen,panel,repeat,disk}=k;
  // The projecting display is a second crop of [3,3,13,11]. Its status rail uses two more crops.
  const bezel=panel(0.88,0.88,14.24,14.24,mint,0.47)+p([[15,1],[15,15],[1,15]],ice)+
    panel(1.93,1.93,12.14,12.14,ink,0.39,-25)+r(3,3,10,8,'10283c')+
    r(3,12,7,1,'36556a')+r(11,12,2,1,'426036')+r(12,12,1,1,'ceff3c');
  const links=['M4 5H6L7 6','M9 6L10 5H12','M4 7H6','M10 7H12','M4 9H6L7 8','M9 8L10 9H12'];
  const network=repeat(6,j=>{
    const on=j<i-1;
    return pen(links[j],on?ice:'255069',0.27)+disk(j%2?12:4,5+2*(j>>1),0.53,on?mint:'26516a',6);
  })+
    (i>=2?move(8,7,skull(k,i===7?'f5ffff':ice)):i===0?r(6.95,6.79,2.1,0.49,'e5ffff'):'');
  const scan=disk(8,7,3.58,'185267',10)+disk(8,7,3.07,'122238',10)+
    move(8,7,k.scale(1.22,1.22,skull(k,i?ice:mint)))+
    r(3.42,i?8.31:5.38,9.16,0.27,'d2fffa')+r(3.42,i?7.48:5.65,9.16,0.83,mint,0.26);
  return housing(k)+bezel+(computer?network:scan)+k.gleam(3.09,3.16,4.2,7.63,0.09);
}

function fabricator(k,i) {
  const c=i?'ff8f22':'ffda39';
  return housing(k)+k.disk(8,8,6.32,'171722',10,-36)+
    k.repeat(4,j=>k.spin(j*90,8,8,k.r(2,2,4,1,c)+k.r(2,3,1,3,c)))+
    k.disk(8,8,4.72,'283f59',9)+k.disk(8,8,3.96,'5881a0',9)+
    k.bauble(8,8,3.09,'ebdf8f',true)+k.star(7.7,7.85,i?2.32:1.91,'ffffdd',4,0.14);
}

function stripes(k) {
  // Keep the one-unit swatches intact, including the sampled cyan pair and the flipped corner posts.
  return [mint,ice,'191826','fffbec','da4544','373646','373646','373646','373646','373646',
    '292938','1a1c29','323543','1b1b25','17161e','100f18'].map((c,i)=>k.r(i,0,1,16,c)).join('')+
    k.r(10,0,0.24,16,'48495a')+k.r(10.77,0,0.23,16,'161827');
}

const designs={color_stripes:stripes,machine_base:k=>ribs(k,false),machine_base_v2:k=>ribs(k,true),
  machine_base_up:hatch};
for(const mode of Object.keys(modes))designs['data_center_io_port_'+mode]=k=>port(k,mode);
const animations={
  data_center_north:k=>k.animate(8,rhythm,i=>display(k,true,i)),
  simulation_chamber_north:k=>k.animate(2,{frametime:16},i=>display(k,false,i)),
  loot_fabricator_north:k=>k.animate(2,{frametime:32},i=>fabricator(k,i))
};
module.exports=Object.keys({...designs,...animations}).map(name=>({
  key:'block/'+name,alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return animations[name]?animations[name](k):k.atlas(designs[name](k));
  }
}));
