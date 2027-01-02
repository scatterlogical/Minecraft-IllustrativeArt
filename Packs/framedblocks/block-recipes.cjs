'use strict';
const entries=[];
function add(name,draw) {
  entries.push({key:'block/'+name,composition:true,alpha:'cutout',draw(ctx) {
    const k=ctx.use('seasonal')(ctx),body=draw(k);
    return typeof body==='string'?k.atlas(body):body;
  }});
}
const dark='442c1d',steel='9d9caa',ash='be965d';
function frame(k,c,saw='') {
  const {r,spin,panel,gleam,repeat,shade,pen,bauble}=k;
  const rail=panel(0,0,16,2,c,.24)+k.p([[3,1.81],[4.2,1.3],[6.2,1.54],[9,1.46],[9.7,1.81]],shade(c,-27))+
    gleam(10.3,.19,2.82,.19,.29);
  let body='';
  if(!saw) {
    for(const angle of [45,-45])body+=spin(angle,8,8,panel(-1,7,18,2,shade(c,-11),.26)+
      pen('M2 7.6l1.86 .21 2.74 -.34',shade(c,18),.2));
    body+=bauble(8,8,.78,shade(c,14));
  }
  if(saw==='top')body+=r(0,7,16,2,'343038')+panel(1,7.18,14,1.64,steel,.25)+r(2,7.65,12,.7,'241c1d');
  body+=repeat(4,i=>spin(i*90,8,8,r(0,0,16,2,dark)+rail))+
    repeat(4,i=>spin(i*90,8,8,bauble(1,1,.55,saw?steel:shade(c,-18))));
  return saw==='side'?k.crop(body,[0,7,16,9]):body;
}
add('framed_block',k=>frame(k,'906338'));
add('framed_block_alt',k=>frame(k,ash));
for(const face of ['top','side','bottom'])add('framing_saw_'+face,k=>frame(k,ash,face));

add('framed_chest_lock',k=>k.r(2,0,2,1,steel)+k.r(0,2,1,4,steel)+k.r(2,2,2,4,steel)+
  k.panel(2,0,2,1,'dedde1',.13)+k.panel(0,2,1,4,steel,.15)+
  k.panel(2,2,2,4,'c9c9c3',.25)+k.disk(3,3.25,.39,'423e45',7)+k.r(2.8,3.25,.4,.89,'423e45'));
add('framed_hanging_sign',k=>{
  const metal='454454',light='88869c';
  const loop=(x,y)=>k.panel(x,y,3,1,metal,.17)+k.panel(x,y,1,2,metal,.16)+
    k.panel(x+2,y,1,2,metal,.16)+k.gleam(x+.26,y+.13,1.7,.19,.5);
  const tips=k.repeat(2,i=>loop(16+i*6,4)+k.spin(180,17.5+i*6,1,loop(16+i*6,0)));
  const chain=k.repeat(2,i=>k.move(2+i*10,0,k.repeat(2,j=>k.move(0,j*8,
    k.panel(0,0,2,4,metal,.34)+k.panel(.65,0,.7,2,light,.13)+k.panel(0,5,2,2,metal,.32)))));
  const bow=k.pen('M16.5 13.6L16.6 12.6 20.6 8.6H23.4L27.4 12.6V13.6',metal,.98)+
    k.pen('M18.5 13.6V12.5L21.7 9.45H22.3L25.5 12.5V13.6',metal,1.1)+
    k.panel(20,8,4,1,light,.23)+loop(16,12)+loop(25,12)+loop(18,10)+loop(23,10);
  const links=chain+k.repeat(2,i=>k.panel(17.13+i*6,1,.74,4,light,.18))+tips+
    k.panel(22,1,1,4,metal,.21)+k.panel(24,1,1,4,metal,.21)+bow;
  return {body:k.scale(8,8,links),w:256,h:128};
});
add('framed_reinforcement',k=>k.panel(5,5,6,6,'281b3b',.86)+k.bauble(8,8,1.9,'44315d')+
  k.repeat(4,i=>k.spin(90*i,8,8,k.p([[0,0],[4,0],[3,1],[3,3],[1,3],[0,4]],'251934')+
    k.bauble(1.45,1.45,1.17,'4f3469'))));
for(const [name,c] of Object.entries({torch:'ffae23',soul_torch:'35e6fe',redstone_torch:'f3150f',
  redstone_torch_off:'67141a'}))add('framed_'+name,k=>{
  const on=!name.endsWith('off'),lit=name==='redstone_torch';
  return k.panel(7,7,2,9,'704823',.28)+k.p([[7.3,12],[7.89,10],[7.63,13.2],[7.3,15]],'422b1e')+
    k.panel(7,8,2,1.4,'775f40',.19)+k.bauble(8,7,lit?2:1,c,on);
});
function marker(k,x,y,c,arms=false) {
  return k.repeat(4,i=>k.spin(i*90,8,8,k.panel(x,y,arms?2:1,1,c,.14)+
    (arms?k.panel(x,y,1,2,c,.14):'')+k.bauble(x+.5,y+.5,.43,c)));
}
for(const [kind,c] of Object.entries({gold:'ffce3d',iron:'dbdcdd',stone:'868283',obsidian:'35254a'}))
  add(kind+'_plate_frame',k=>marker(k,1,1,c,true));
add('slime_frame',k=>marker(k,0,0,'76c65c',true));
add('redstone_frame',k=>marker(k,0,0,'ed331c',true));
const stone='939190';
add('large_stone_button_frame_front',k=>marker(k,1,1,stone));
for(const [name,x,y] of [['stone_button_frame_front',6,5],['stone_button_frame_narrow',6,0],
  ['stone_button_frame_wide',5,0],['large_stone_button_frame_side',1,0]])
  add(name,k=>marker(k,x,y,stone)+marker(k,y,x,stone));
add('target_overlay',k=>k.repeat(4,i=>k.spin(i*90,8,8,
  k.panel(1,1,14,1,'c2c2c2',.16)+k.panel(4,4,8,1,'dfdfdf',.15)))+k.bauble(8,8,1,'dedede'));
module.exports=entries;
