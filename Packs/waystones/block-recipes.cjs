'use strict';
const entries=[];
function add(name,draw,w=16,h=16,alpha='cutout',scale=8) {
  entries.push({key:'block/'+name,composition:true,alpha,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return {w:w*scale,h:h*scale,body:k.scale(scale,scale,draw(k))};
  }});
}
const stones={
  andesite:['837e71'],blackstone:['362e3f'],deepslate:['45444c',2],end_stone:['e2df9f'],
  chiseled_sandstone:['e8cf94'],mud_bricks:['7a5343',2],red_nether_bricks:['701628',4],
  purpur:['b67caa',2],prismarine:['4e9e95'],mossy_andesite:['837e71']
};
const footprints=[[0,0,16,19],[16,0,14,20],[30,0,12,14],[42,0,10,27],[52,0,8,10]];
function plinth(k,name,c,rows) {
  const {panel,shade,place,repeat,move}=k;
  const skin=seed=>rows?k.tile('masonry',{color:c,mortar:shade(c,-37),rows,columns:2,seed,
    depth:16,edge:4,corner:5,stagger:name==='purpur'?0:0.5}):k.tile('rock',{color:c,depth:16,seed,count:11});
  let body=k.r(0,0,64,32,k.shade(c,-22));
  for(const [x,y,w,h] of footprints) {
    body+=k.crop(place(x,y,w,w,skin(20+x)),[x,y,w,w])+panel(x,w,w,h-w,shade(c,-7),0.28);
    if(x===42)body+=k.crop(place(x,12,10,15,skin(33)),[x,12,10,15])+k.r(x,12,0.68,15,'ffffff',0.08)+
      k.r(x+9.33,12,0.67,15,'201921',0.18);
    else if(rows)body+=k.crop(place(x,w-0.4,w,w,skin(26+x)),[x,w,w,h-w]);
    if(x!==42)body+=k.r(x,w,w,0.44,'ffffff',0.18)+k.r(x,h-0.5,w,0.5,'1e1722',0.31);
    if(name==='chiseled_sandstone')body+=move(x+w/2,w/2,k.pen('M-2 -3L2 -2L1 2L-1 1L0 0',shade(c,-23),0.61));
  }
  if(name==='mossy_andesite'||name==='moss_template') {
    const moss=footprints.map(([x,y,w,h])=>k.crop(repeat(7,i=>{
      const a=x+((7*i+3*x)%13)*w/13,b=(i<3?0.7:h-2.6)+(i%3)*0.41;
      const c=i%3?'576732':'495b29';
      return k.p([[a-1,b],[a-0.5,b-1.2],[a+2.3,b-1.85],[a+3.6,b],[a+1,b+1.5]],c)+
        k.leaf(a,b,i%2?-1.41:1.67,1.93+i%4,1.28,c);
    }),[x,y,w,h])).join('');
    body=name==='moss_template'?moss:body+moss;
  }
  return k.crop(body,...footprints);
}
for(const [name,[c,rows]] of Object.entries(stones))add(name+'_waystone',k=>plinth(k,name,c,rows),64,32);
add('moss_template',k=>plinth(k,'moss_template',stones.andesite[0]),64,32);
const signs=[
  'M2 13L4 2L13 6L4 9L11 14','M3 3L13 7L5 13L6 5','M2 7L8 2L13 6L8 13L7 6',
  'M2 11L9 5L5 2M9 5L12 14','M2 4L6 12L13 3M6 12L11 14','M3 2L12 5L4 9L11 13'
];
function script(k,count,width,height,index) {
  return k.repeat(count,i=>k.place(i*width,0,width,height,k.pen(signs[(index+i)%signs.length],'ffffff',2.6)));
}
add('waystone_runes',k=>k.repeat(4,i=>k.move(i*20+1,8,script(k,2,9,8,2*i)+
  k.move(0,8.35,script(k,2,9,8,i+3)))),128,32,'cutout',4);
add('portstone_runes',k=>k.repeat(4,i=>k.move(3,1+7.85*i,script(k,4,6.5,6.55,i))),32,32,'cutout',4);
add('sharestone_runes',k=>k.repeat(8,i=>k.move(i%4*28+2,0.52+Math.floor(i/4)*7,
  script(k,4,6,5.89,i))),128,16,'cutout',4);
const granite='7c7976',basalt='41414a';
add('fleeting_memorial',k=>k.crop(k.stone(basalt)+k.panel(0.5,1,9,10,'514f57')+
  k.panel(1,1.5,8,9,'34333c'),[0,0,10,12]));
add('warp_plate',k=>k.crop(k.stone(granite)+k.panel(0,0,10,10,granite)+k.panel(1.71,1.71,6.58,6.58,basalt)+
  k.repeat(4,i=>k.spin(90*i,5,5,k.bolt(1,1,0.69,'a6998b'))),[0,0,10,10]));
add('warp_plate_base',k=>k.stone(granite)+k.disk(8,8,7.25,'5d595e',8)+k.disk(8,8,6.5,granite,8),16,16,'opaque');
add('warp_plate_inner',k=>k.crop(k.stone('9b4998')+k.bauble(8,8,5.31,'c351c4'),[2,2,12,12]));
add('warp_plate_lock',k=>k.crop(k.stone('383641')+k.panel(4,6,8,6,'766982')+
  k.pen('M5.6 6.2L6 4L8.3 3L10 4L10.5 6.2','ad9cb3',1.21)+k.disk(8,8.51,1,'181620',6)+
  k.r(7.54,9,0.92,1.71,'181620'),[2,2,12,12]));
add('warp_plate_runes',k=>k.repeat(4,i=>k.spin(90*i,8,8,k.pen('M3 8L4 4L7 3L8 6L6 6','ffffff',1.26))));
add('warp_stone',k=>k.bauble(8.5,8.5,6.71,'973cef',true));
entries.push({key:'block/warp_portal',alpha:'translucent',composition:true,draw(ctx) {
  const k=ctx.use('seasonal')(ctx);
  const body=k.repeat(8,i=>{
    const phase=i*Math.PI/4;
    const field=k.scale(1,2,k.disk(8,8,6.24,'7052db',12)+k.disk(8,8,5.64,'3d2b8e',12)+
      k.spin(i*45,8,8,k.repeat(3,j=>k.spin(120*j,8,8,k.p([[8,8],[8.54,5.41],[11,4.9],[12.5,7.3],
        [11,6.02],[9.53,6.5]],'583bb8'))))+k.disk(8,8,1.41+Math.cos(phase)*0.5,'8557ee',7));
    return k.move(0,i*32,'<g opacity="0.79">'+field+'</g>');
  });
  return {w:128,h:2048,body:k.scale(8,8,body),mcmeta:{animation:{frametime:3,width:128,height:256}}};
}});
module.exports=entries;
