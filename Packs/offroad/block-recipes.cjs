'use strict';
const steel='787477',rim='939081',iron='4a4b51',black='212226',rubber='3a322a';
function bearing(k,style) {
  const {fill,r,panel,bolt,repeat,disk,gleam}=k;
  const slats=(y,count)=>repeat(count,i=>panel(2,y+2*i,12,2,steel,0.29));
  const rail=x=>panel(x,0,2,16,iron)+bolt(x+1,1,0.87,rim)+bolt(x+1,15,0.84,rim);
  const body=fill(black)+panel(0,0,16,16,rim)+panel(1.28,1.28,13.44,13.44,iron);
  if(style==='bottom')return body+slats(2,6)+gleam(3,2.3,9,11.4,0.12);
  const frame=body+rail(0)+rail(14)+panel(2,0,12,4,iron)+panel(6,0,4,4,steel)+bolt(8,2,1.48,rim);
  if(style==='gearbox')return frame+disk(8,8,5.62,'39373c',10)+disk(8,8,4.92,steel,10)+
    disk(8,8,4.24,black,10)+disk(8,8,3.41,'100f14',10);
  return frame+slats(9,3)+panel(2,4,12,5,'39383e')+repeat(3,i=>panel(3+i*3.5,4,2.74,2.82,iron));
}
function plank(k) {
  return k.r(0,0,16,16,black)+k.panel(0,0,16,16,iron)+
    k.crop(k.place(1.74,2,12.48,9,k.tile('timber',{seed:16,color:'805538',boards:4})),[1.74,2,12.48,9])+
    k.panel(2,11,12,2.7,'28282a')+k.bolt(4.48,12.33,0.88,rim)+k.bolt(11.52,12.33,0.88,rim);
}
function cutterBase(k) {
  const {r,panel,bolt,repeat,disk,move}=k;
  return r(0,0,32,32,black)+move(0,16,plank(k))+repeat(5,i=>panel(1,1+2.8*i,14,2.79,steel))+
    panel(0,0,2,16,iron)+panel(14,0,2,16,iron)+panel(16,0,8,4,steel)+panel(24,0,8,4,iron)+
    panel(20,4,12,6,'425268')+panel(20,10,8,8,iron)+bolt(24,14,2.8,rim)+
    panel(16,16,16,16,iron)+disk(24,24,7,rim,10)+disk(24,24,5.7,iron,10)+disk(24,24,4,'17191c',10);
}
function cutter({r,panel,stone,place,gleam,bolt}) {
  return r(0,0,32,32,iron)+panel(0,0,10,12,'a9a6af')+panel(1,1,8,10,'767880')+
    gleam(1.3,1.6,7,9,0.21)+bolt(5,6,2.17,'9b98a6')+panel(10,0,2,10,'c0bcca')+
    place(16,0,16,16,stone('929098',27,8))+panel(4,16,2,5,'636067')+
    panel(6,16,26,5,'636268')+r(6,16,26,1.53,'9d99a4')+gleam(12,16.32,7,4.11,0.19);
}
function suspension(k,inside) {
  const {r,move,panel,bolt,repeat,gleam}=k;
  const body=r(0,0,32,32,'17191e');
  if(inside)return body+plank(k)+panel(16,0,16,2,steel)+panel(16,2,16,14,'2e3035')+
    panel(16,3,16,2,'595850')+panel(16,12,16,2,'595850')+
    repeat(2,i=>bolt(18.5+11*i,4,0.83,rim)+bolt(18.5+11*i,13,0.83,rim));
  return body+panel(0,0,16,16,'333a3d')+panel(1,2,13,12,black)+
    repeat(2,i=>panel(0,0.5+i*11.5,14,3,iron)+bolt(2,2+i*11.5,1,rim)+bolt(12,2+i*11.5,1,rim))+
    panel(16,0,16,16,iron)+panel(17.6,2,13,12,'694830')+panel(18,6,5,5,black)+
    panel(24,5,5,6,steel)+bolt(26.5,8,1.72,iron)+panel(16,0,16,2,steel)+panel(16,14,16,2,steel)+
    repeat(2,i=>panel(i*4,16,4,4,iron)+panel(i*6,20,i?6:4,12,steel))+
    repeat(6,i=>panel(0,20+i*2,4,1.58,'a1a99d',0.28))+panel(6.7,20,4.6,12,'3e3e47')+
    r(7.4,20,0.58,12,'77727a')+repeat(2,i=>panel(12,16+i*8,8,8,iron)+
    bolt(16,20+i*8,2.81,'555c60'))+panel(20,18,8,8,'38343b')+gleam(21,18,6,8,0.22)+
    repeat(2,i=>r(20,16+i*10,4,2,'a0212a')+r(24,16+i*10,4,2,'f7efef'));
}
function tyre({r,panel,bolt,repeat,disk,p},large) {
  const width=large?26:16;
  const ridge=y=>repeat(4,i=>panel(i*width/4,y,width/4-0.17,2.97,i%2?'41382f':'443a31',0.24))+
    p([[0,y],[width/2,y+1],[width,y],[width,y+0.6],
    [width/2,y+1.76],[0,y+0.6]],'594d3d');
  const tread=r(0,0,32,32,'1a1819')+repeat(large?8:6,i=>ridge(3*i));
  if(large)return tread+panel(26,0,6,7,iron)+bolt(29,3.5,2.14,steel)+panel(3,24,19,8,iron)+
    panel(5,25,15,7,'333236');
  return tread+panel(0,20,14,12,rubber)+repeat(4,i=>ridge(20+3*i))+
    panel(14,20,4,12,'574639')+panel(18,20,2,12,steel)+panel(20,17,12,15,iron)+
    disk(26,25,5.7,black,10)+bolt(26,25,4.46,steel)+panel(20.5,0,11,2,iron)+
    panel(21.5,2,9,11,'323237')+panel(22.6,3,6.8,7.9,'434046')+bolt(26,5,1.78,steel);
}
const entries=[];
function add(name,draw,size=32) {
  entries.push({key:'block/'+name,alpha:require('./masks.json')[name]?'cutout':'opaque',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx),mask=require('./masks.json')[name],body=draw(k);
    return k.atlas(mask?k.crop(body,...mask):body,size);
  }});
}
for(const part of ['bottom','side','gearbox'])add('borehead_bearing_'+part,k=>bearing(k,part),16);
add('custom_break_particles/suspension_mount',plank,16);
add('custom_break_particles/wheel',k=>k.fill(black)+k.repeat(2,i=>k.panel(0,i*8,16,8,rubber)),16);
add('rockcutting_wheel',cutter);
add('rockcutting_base',cutterBase);
for(const index of [0,1]) {
  add('suspension_'+index,k=>suspension(k,index));
  add('tire/tire_'+index,k=>tyre(k,index));
}
module.exports=entries;
