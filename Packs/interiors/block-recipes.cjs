'use strict';
const masks=require('./masks.json'),entries=[];
function add(name,paint){
  const mask=masks[name.split('/').pop()];
  entries.push({key:'block/'+name,composition:true,alpha:mask?'cutout':'opaque',draw(ctx){
    const k=ctx.use('seasonal')(ctx),body=paint(k);
    return k.atlas(mask?k.crop(body,...mask):body);
  }});
}
const wood=(k,boards=4)=>k.tile('timber',{boards,color:'a7814f',depth:19,grain:2,seed:23,groove:4});
add('seatwood_planks',k=>wood(k,2));
add('wall_table/top',k=>wood(k)+k.r(0,11.54,16,.46,'654930'));
add('wall_table/side',k=>wood(k));
add('chair/foot',k=>k.fill('6b4b30')+k.panel(0,0,8,8,'b18f56',.72)+k.panel(0,6,8,2,'736758',.36));
const wool='black blue brown cyan gray green light_blue light_gray lime magenta orange pink purple red white yellow';
for(const dye of wool.split(' '))add('chair/side_top_'+dye,k=>
  k.tile('textile',{color:k.use('seat-dyes')[dye],depth:11,density:3})+k.repeat(2,i=>k.move(0,i*8,
    k.p([[0,0],[16,0],[16,1.6],[13,.68],[8,.47],[2,.81],[0,1.4]],'190c17',.18)+
    k.p([[0,6],[3,6.89],[12,7.18],[16,6.2],[16,8],[0,8]],'190c17',.23)+
    k.pen('M0 1.58L3 .87 11 .83 16 1.58','fff5dd',.25,.18))));
function kelp(k){
  return k.fill('30291f')+k.repeat(6,i=>k.spin(18*(i%3)-12,8,8,k.panel(i*3.5-2,-3,3.9,22,
    i%2?'343127':'26251c',.23)));
}
add('chair/side_top_kelp',k=>kelp(k)+k.repeat(2,i=>k.panel(1+i*13,8,1,8,'514736',.21)));
for(const face of ['front','side'])add('chair/side_kelp_'+face,k=>kelp(k)+
  k.crop(wood(k),[0,12,16,4])+k.repeat(2,i=>k.panel(i*14,12,2,4,'908883',.31)+
    k.bauble(1+i*14,13.8,.56,'c0b7a9'))+(face==='front'?k.r(0,11,16,1,'191613'):''));
module.exports=entries;
