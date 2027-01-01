'use strict';
const slate='424555',gilt='da9636',blood='811d25';
function rod(t,lit) {
  const {rectangle,tube,strap,bevel,polygon}=t;
  const color=lit?'ed4942':'952325';
  let body=rectangle(280,104,48,24,color);
  for(const x of [280,304])body+=bevel(x,104,24,24,4,3,color,31)+t.jewel(x+12,116,6,color);
  for(let x=256;x<352;x+=24) {
    body+=tube(x,128,24,104,color,29)+polygon([[x+4,136],[x+9,129],[x+8,206],[x+4,223]],lit?'ffe4ae':'c75a52')+
      strap(x,173,24,12,lit?'cf3434':'641722',29);
  }
  return body;
}
function altar(t) {
  const {rectangle,bevel,strap,tube,disk,place,atlas}=t;
  let body=rectangle(8,0,64,8,gilt)+rectangle(0,8,80,48,gilt);
  for(const x of [8,48])body+=bevel(x,8,32,48,5,4,gilt,35)+
    t.move(x,9,t.ink('M21 37L9 32 16 22 10 17 22 8','834417',5)+t.star(22,9,4,'fff9ce'));
  body+=tube(112,0,16,112,slate,18)+tube(128,0,16,112,slate,18);
  for(const x of [160,240])body+=t.strapFace(x,0,80,16,slate,21);
  for(const x of [144,240])body+=tube(x,16,16,88,slate,23);
  const facade=(x,y,w)=>rectangle(x,y,w,88,slate)+bevel(x,y,w,88,7,5,slate,22)+
    bevel(x+11,y+20,w-22,56,8,6,'2b2b36',-18)+strap(x+10,y+7,w-20,10,'343744',20);
  body+=facade(160,16,80)+facade(256,16,80)+facade(0,112,112)+facade(128,112,112)+
    tube(112,112,16,88,slate,22)+tube(240,112,16,88,slate,22);
  for(const x of [80,160])body+=place(x,200,80,80,t.use('cut')({color:slate,finish:'coffer',width:6}));
  for(const x of [0,80,160,240])body+=t.strapFace(x,280,80,56,'515462',21);
  body+=t.strapFace(8,336,96,8,blood,14)+t.strapFace(104,336,96,8,blood,14)+rectangle(0,344,208,24,blood);
  for(const x of [8,112])body+=strap(x,344,96,24,blood,22)+disk(x+48,356,8,'bc2d27',5,23);
  return atlas(64,body+rod(t,false));
}
function anchor(t,lit=false,frame=0) {
  const {disk,bevel,strap,tube,rectangle,atlas,move,group,ink,jewel}=t;
  const base=rectangle(0,0,112,128,'544f50')+strap(0,0,112,16,'635b58',23)+
    t.place(0,16,112,112,t.use('cut')({color:'605953',depth:20,width:10}))+
    rectangle(112,0,80,96,'271e23')+strap(112,0,80,16,'494443',22)+bevel(112,16,80,80,6,5,'3a3030',27)+
    tube(192,0,16,24,blood,22)+bevel(208,0,16,16,4,4,blood)+rectangle(208,0,16,16,blood,.74)+
    rectangle(0,128,32,40,'bb2631')+bevel(0,128,32,40,6,5,'b92c39',31)+
    rectangle(32,128,32,32,'ef6966')+rectangle(64,128,32,32,'8f1e27')+
    tube(96,128,8,8,'f57c68',12)+tube(96,144,8,16,'f34446',17)+rectangle(104,144,8,8,'bd3945');
  const tone=lit?t.shade('ffffff',[-164,-146,-101,-57,-38,-57,-101,-146][frame]):'942129';
  const mark=ink('M152 24L183 55 153 87 121 57Z',tone,7)+disk(152,56,8,tone,7,19)+
    jewel(16,147,11,lit?tone:'ff6c55',6,0,'ffffff')+
    jewel(72,136,6,tone,5,0,'ffffff')+jewel(72,152,6,tone,5,0,'ffffff');
  return lit?group('scale(.5)',mark):atlas(32,base+mark);
}
function pillar(t,cap,accent) {
  const {rectangle,bevel,disk,atlas,place,jewel}=t;
  const color='546f70';
  const glow=accent?'eeeeee':'87e3da';
  let body='';
  if(!accent)body+=place(128,128,128,128,t.use('cut')({color,depth:24,width:11}));
  if(cap) {
    if(!accent)body+=place(0,0,128,128,t.use('cut')({color,depth:22,width:8}))+
      rectangle(136,0,16,24,color)+rectangle(160,0,16,16,color)+rectangle(184,0,16,16,color)+
      disk(192,192,54,color,9,-29);
    body+=rectangle(0,136,120,8,glow)+bevel(152,152,80,80,10,7,glow,25)+
      jewel(192,192,27,glow,7,0,'ffffff')+rectangle(136,0,16,8,glow)+
      rectangle(136,8,8,8,glow)+rectangle(160,0,16,16,glow);
  } else {
    if(!accent) {
      body+=t.strapFace(0,0,96,32,color,27)+t.strapFace(0,104,96,32,color,27)+t.strapFace(104,0,24,32,color,20)+
        t.strapFace(80,40,48,24,color,21)+t.strapFace(24,32,48,32,color,24)+t.strapFace(24,72,48,32,color,24)+
        rectangle(0,144,16,24,color)+rectangle(24,144,16,16,color)+rectangle(48,144,16,16,color);
    }
    for(const y of [0,40,80]) {
      if(!accent)body+=t.strapFace(136,y,48,32,color,23);
      body+=t.move(136,y,t.ink('M31 6L22 12 27 19 18 27',glow,6));
    }
    body+=rectangle(192,32,40,8,glow)+rectangle(0,144,16,8,glow)+rectangle(24,144,16,16,glow);
  }
  return atlas(32,body);
}
module.exports=add=>{
  add('altar',altar,'cutout');
  add('altar_glow',t=>t.atlas(64,rod(t,true)),'cutout');
  add('altar_corner',t=>t.rectangle(0,0,96,96,'595452')+t.bevel(0,0,96,96,6,6,blood)+
    t.bevel(8,8,80,80,6,6,'625957',-19),'cutout');
  add('altar_corner_decoration',t=>t.use('rock')({color:'932627',depth:18,openPlanes:true})+
    [0,1,2,3].map(i=>t.turn(90*i,t.jewel(32,32,21,'b23a32'))).join(''));
  add('altar_edge',t=>t.rectangle(0,0,32,32,blood)+t.bevel(0,0,32,32,5,4,'8c2125',29)+
    t.jewel(16,16,8,'b94039'),'cutout');
  add('altar_inside',t=>t.strapFace(0,0,128,32,'817a78',20)+t.strapFace(0,48,80,80,'928a87',19)+
    t.tube(96,48,32,80,'88817e',19),'cutout');
  add('altar_side',t=>t.use('cut')({color:'615957',depth:17,width:6}));
  add('orb_link_center',t=>t.use('cut')({color:'5c5351',depth:17,width:6})+
    t.disk(40,40,23,'372531',9,-26)+t.jewel(40,40,11,'75121d'));
  add('blankrune',t=>t.use('rock')({color:'675f5e',depth:15,openPlanes:true}));
  add('copper_trim',t=>t.rectangle(0,0,32,32,'ae634d')+t.bevel(0,0,32,32,3,4,'ba7358',27)+
    t.strapFace(48,0,32,16,'ba7358',26)+
    t.rectangle(0,48,32,32,'ae634d')+t.bevel(0,48,32,32,4,5,'ba7358',29),'cutout');
  add('largebloodstonebrick',t=>t.use('cut')({color:'7f211c',depth:16,width:6}));
  add('ritual_anchor',t=>anchor(t),'cutout');
  add('ritual_anchor_glow',t=>t.sequence(8,{frametime:10,interpolate:true},i=>anchor(t,true,i),2),'cutout');
  for(const cap of [true,false])for(const accent of [true,false]) {
    add('pillar_'+(cap?'base':'mid')+(accent?'_accent':''),t=>pillar(t,cap,accent),'cutout');
  }
};
