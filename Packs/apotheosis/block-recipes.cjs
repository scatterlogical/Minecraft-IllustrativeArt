'use strict';
const entries=[],masks=require('./masks.json'),cutting=require('./cutting-uv.json');
function add(key,draw,n=16,alpha='opaque') {
  entries.push({key:'blocks/'+key,composition:true,alpha,draw(ctx) {
    const k=ctx.use('seasonal')(ctx),art=draw(k);
    return k.atlas(masks[key]?k.crop(art,...masks[key]):art,n);
  }});
}
const iron='504e51',ebony='302836',oak='64391f',gold='cf9451';
const plank=(k,color=oak)=>k.tile('timber',{color,seed:68,depth:14});
const quarters=(k,art)=>k.repeat(4,i=>k.spin(i*90,8,8,art));
function rays(k,fire,lit) {
  const path=fire?'M4.62 7.9L5.4 5.6 8 4.6':'M1 5.6L4.9 5 5.7 1M4.9 5L2.6 2.6';
  return quarters(k,lit?k.pen(path,fire?'ffdf67':'9679ef',1.06)+k.pen(path,fire?'ffffbe':'e4caff',0.46):
    k.pen(path,'231d2b',2)+k.pen(path,fire?'f37524':'6656a7',1.37));
}
function crown(k,fire,simple) {
  const base=fire?'575253':simple?'888688':'403849';
  return k.stone(base)+quarters(k,k.p([[0,0],[6,0],[5.3,1.2],[1,1.5],[0.6,5.4],[0,6]],k.shade(base,27))+
    k.p([[6,0],[10,0],[9.45,5.6],[8,8],[6.38,5.4]],ebony))+
    k.disk(8,8,4.1,ebony,8,22)+k.disk(8,8,3.37,'211724',8,22)+rays(k,fire,false)+
    (fire?quarters(k,k.pen('M5.3 5.5L4.3 3.6 4.3 0M5.3 5.5L3.6 4.3 0 4.3','cb5423',0.81)):'');
}
function legs(k,fire,simple) {
  const trim=simple?'918e90':iron;
  return plank(k)+k.panel(0,4,16,2,trim)+k.p([[0,4],[16,4],[10,12],[10,16],[6,16],[6,12]],trim)+
    k.p([[0,4],[16,4],[13,5],[9,11],[9,16],[7,16],[7,10],[4,5]],ebony)+
    k.panel(6.67,4,2.66,12,'393045')+(fire?k.pen('M4.3 4L5 10 8 15 11 10 11.7 4','f47a21',0.91)+
      k.bauble(8,14.41,1.55,'ffce37',true):k.bolt(8,10,1.14,simple?'c4c1ca':'82709f'));
}
add('augmenting/bottom',k=>k.stone('261d26'));
add('augmenting/side',k=>legs(k,true,false));
add('augmenting/top',k=>crown(k,true,false));
add('augmenting/top_lit',k=>rays(k,true,true),16,'cutout');
for(const simple of [true,false]) {
  const stem='reforging/'+(simple?'simple_':'')+'table_';
  add(stem+'side',k=>legs(k,false,simple));
  add(stem+'top',k=>crown(k,false,simple));
  add(stem+'lit',k=>rays(k,false,true),16,'cutout');
}
add('boss_spawner',k=>k.stone('423952')+k.pen('M1 16L1 6 5 2H11L15 6V16','272135',2)+
  k.pen('M1 16L1 6 5 2H11L15 6V16','76688c',0.73)+k.disk(8,8,4.5,'30263e',7)+
  k.p([[5,5],[10,4],[12,7],[10,10],[10,12],[6,12],[6,10],[4,8]],'867797')+
  k.disk(6,7.5,1.24,ebony,5)+k.disk(10,7.5,1.24,ebony,5)+k.pen('M8 10V12',ebony,0.77));
add('boss_spawner_top',k=>k.fill('292235')+quarters(k,k.panel(0,0,16,2,'504667')+
  k.panel(3.5,1,1.6,14,'45505e')+k.bolt(4.3,4.3,0.75,'76728a')));
add('salvaging_table_bottom',k=>plank(k)+k.panel(0,0,16,16,oak,1.1));
add('salvaging_table_top',k=>k.stone(iron)+quarters(k,k.panel(0,0,16,1.4,'383436')+
  k.bolt(1.24,1.24,0.81,'888080'))+k.pen('M3 11L9 6M6 11L11 7M10 10L13 8','393537',0.32));
for(const front of [true,false])add('salvaging_table_'+(front?'front':'side'),k=>
  plank(k)+k.panel(0,0,16,4,iron)+k.panel(0,4,1.6,12,'332f2f')+k.panel(14.4,4,1.6,12,'332f2f')+
  (front?k.pen('M3 9H13','321d18',1.7)+k.repeat(2,i=>k.spin(i?18:-16,5+i*6,9,
    k.panel(4.25+i*6,7,1.5,6,'883b49')+k.panel(3.15+i*6,6,3.7,2,'96908c')+k.bolt(5+i*6,9,0.56,gold))):''));
function showcase(k,name) {
  const end=name.startsWith('ender'),c=end?gold:'9381c1',felt=end?'ba5a1c':'57355b';
  const glass=(x,y,h)=>k.r(x,y,16,h,'90bee0',0.21)+k.r(x,y,16,0.42,'b4ccd9',0.54)+
    k.gleam(x+2,y+0.32,4,h*0.55,0.26);
  const timber=k.r(0,0,64,64,'50301e')+k.place(0,0,32,48,plank(k))+
    k.panel(0,0,16,16,'48271c')+k.panel(0.7,0.7,14.6,14.6,felt)+
    k.repeat(3,i=>k.panel(16,1+i*4.3,16,4.28,'563221')+k.panel(16.6,1.36+i*4.3,14.8,0.64,c))+
    k.repeat(2,i=>k.panel(18*i,49+i*4,5,4,'95847a'))+k.r(32,0,32,32,'746967')+
    k.repeat(5,i=>k.bauble(2+i*3,62,1.4,c,true));
  return k.crop(timber,[0,0,32,64],[32,0,32,22],[48,22,16,10],[32,34,16,30])+
    k.repeat(4,i=>glass(32,23+3*i,2))+glass(48,32,16)+glass(48,48,16)+
    (end?k.r(48,60,16,4,ebony)+k.panel(48,60,16,4,c):'');
}
for(const name of ['basic_gem_case','ender_gem_case','gem_case'])
  add(name,k=>showcase(k,name),64,'translucent');
add('gem_cutting_table',k=>k.r(0,0,64,64,oak)+cutting.map((faces,i)=>faces.map(([x,y,w,h])=>{
  const color=i===1?iron:i===13?'baada1':i===14?'92cbe2':i>=15?'197962':oak;
  if(w===16&&h===16)
    return k.crop(k.place(x,y,w,h,k.stone(color)+k.panel(0,0,16,1,color)),[x,y,w,h]);
  return k.r(x,y,w,h,color)+k.panel(x,y,w,h,color,Math.min(w,h)*0.15);
}).join('')).join(''),64,'cutout');
module.exports=entries;
