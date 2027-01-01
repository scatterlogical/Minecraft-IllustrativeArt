'use strict';
const apertures=require('./apertures.cjs');
// The rune selected by the blockstate is a readable character. The separately broken upright
// strokes of I and J and the diagonal pairs of C and S are significant.
const runes=[
  'M5.7 11.3L6.8 5.8 9.3 5.1 10.8 7.8','M7.6 4.7L7.9 7.7 10.4 10.5H5.2',
  'M6.1 4.5L7.1 7.1M8.5 8.8L9.3 11.1','M5 5H11M5 8L8 8.2 10.6 10',
  'M5.9 5.2L5.7 10.4H10.8M10.4 5.1V7.1','M4 6H12M4.7 6V9.8M8 6V10M11.4 6V9.8',
  'M9.4 4.8L9.1 11M6.3 8H9','M5.1 5H11M5.3 8.4H10.7M8 8.4V11.5',
  'M8 5L8.1 7.6M8.1 9.3L8 11.7','M8 4V5.8M8 7V8.8M8 10.1V12',
  'M8 5V11M5.5 7V9M10.5 7V9','M6.7 5.2V10.9M10.2 5.2V7M10.2 9V10.9',
  'M5.8 5.3V7.2M10.4 4.9L10.5 10.6 5 10.5','M5.8 4.8V7M10.4 4.8L10.1 8.7 6.3 11.3',
  'M6.4 5.5L10.3 5.6 10 8.7 6.9 11.1','M5.8 5V6.3M10.4 5V8.7M5.8 7.4V11M10.3 10V11.3',
  'M8 4.1V5.4M5.2 7.1H10.4L10.8 10.8 5.4 10.9','M5.9 5V6.9M10.2 5V6.9M5.9 9.4V11M10.2 9.4V11',
  'M6.3 5.1L6.8 8.1 9.2 8.5 9.7 11','M5 5.7L10.3 5.9 10.5 11.1',
  'M5.8 5.3V7.2M10.3 5.3V7.2M5 10.5H11','M8 4.8V7.3M5.6 7.3H10.7M5 10.5H11',
  'M8 5V7M5.9 9.2V11M10.3 9.2V11','M5.5 5V7M10.7 5L7.7 11.3',
  'M5.8 5.1V11.1M10.3 5V11.1','M8 4.8V6.5M5.8 7.3V11M10.3 7.3V11'
];
function flame({p,shade,tau,spin,regular},x,y,w,h,c,phase) {
  const sway=Math.sin(phase*tau),wave=Math.cos(phase*tau);
  const flame=(points,color)=>p(points.map(([a,b])=>[x+w*a,y+h*b]),color);
  return flame([[0.03,1],[0.1,0.69],[0.28,0.76],[0.17,0.35],[0.43,0.52],
    [0.45+0.21*sway,0.19+0.1*wave],[0.68+0.19*sway,0.46],[0.74,0.72],[0.94,0.48],[0.89,0.84],[0.98,1]],
    shade(c,-38))+flame([[0.14,1],[0.29,0.63],[0.42,0.73],[0.5+0.1*sway,0.32],[0.65,0.7],[0.83,0.74],[0.8,1]],c)+
    flame([[0.28,1],[0.43,0.66],[0.5,0.83],[0.61+0.12*wave,0.6],[0.73,1]],'fff5c3')+
    p(regular(x+w*(0.23+0.13*sway),y+h*(0.22+0.1*wave),Math.min(w,h)*0.052,4,phase*3),c);
}
function sconce(k,brass,c) {
  const metal=brass?'b88c52':'454452',wood=brass?'715238':'835526';
  // Wall mounts sample the stem at U7. Standing and lever models use the adjacent strip at U10.
  const stem=x=>k.tube(x,5,2,8,wood,28)+k.band(x,5,2,1,metal)+k.band(x,11.9,2,1.1,metal);
  return k.crop(k.fill(metal)+k.panel(0,0,4,4,metal)+k.disk(2,2,1.09,c,6)+k.bolt(2,2,0.48,'fff5b7')+
    k.panel(0,12,4,4,metal)+k.disk(2,14,0.93,k.shade(metal,-28),6)+
    stem(7)+stem(10)+k.disk(8,14,0.87,k.shade(metal,-21),7)+
    k.band(2,7,8,2,metal)+k.bolt(3,8,0.49,metal)+k.bolt(8,8,0.49,k.shade(metal,23))+
    k.band(6,2,4,2,k.shade(metal,23))+k.band(6,4,4,1,metal)+
    k.panel(12,6,4,6,metal)+k.disk(14,9,1.49,k.shade(metal,-24),6)+k.bolt(14,9,0.82,metal)+
    k.panel(12,0,4,5,k.shade(metal,-17))+k.bolt(14,2,0.78,metal)+k.tube(0,6,2,6,metal,30),
    ...apertures.sconce);
}
function lantern(k,gold,frame) {
  const {fill,crop,disk,panel,band,tube,regular,p,shade}=k;
  const c=gold?'de9733':'ad674c',on=frame>=0,light=shade('ffdd68',frame*14);
  if(gold)return crop(fill(c)+panel(0,0,6,7,c)+panel(1,3,4,3,'ffac35')+disk(3,4.5,1.2,'fff8c2',6)+
    panel(6,4,4,4,c)+disk(8,6,1.52,'ffdb69')+band(0,7,6,2,c)+band(0,10,8,1,c)+
    panel(8,8,8,8,'ee9827')+disk(12,12,2.83,'ffcc51',8)+disk(12,12,1.6,'fff4c0',6)+
    tube(11,1,3,4,c,33),...apertures.gold_lantern);
  return crop(fill(c)+panel(0,1,6,3,c)+panel(1,4,4,4,on?light:'573622')+
    (on?p(regular(3,5.93,1.19+frame*0.19,5,frame*0.53),'fffdd0'):'')+
    tube(7,5,1,10,c,27)+panel(0,8,6,2,c)+panel(0,10,6,6,c)+disk(3,13,2.14,'904732',8)+
    disk(3,13,1.63,'cc7750',6)+tube(12,0,3,12,'404152',25)+
    band(7,15,7,1,c),...apertures[on?'copper_lantern1':'copper_lantern_off1']);
}
function shadeLamp(k,top,kind,emissive) {
  const rock=kind==='stone'?'978f8c':kind==='blackstone'?'2c232f':'524b4e';
  const c=kind==='stone'?'fff2b4':kind==='blackstone'?'4ae9f0':'ffbb71';
  const light=(x,y,w,h)=>k.r(x,y,w,h,c)+k.panel(x,y,w,h,c,0.54,0.48,-37)+k.gleam(x+0.4,y+0.43,w-1,h-0.87);
  const body=k.stone(rock)+k.edge(rock,1.18);
  if(kind==='stone') {
    const lights=top?light(6,6,4,4):k.repeat(4,i=>light(3+i%2*6,4+Math.floor(i/2)*5,4,3));
    return (emissive?'':body+k.panel(2,3,12,10,'837876',1,0.52,-29))+lights;
  }
  if(kind==='deepslate')return body+k.disk(8,8,6.34,'83554a')+k.disk(8,8,5.49,c)+k.disk(8,8,4.25,'ffe5a4')+
    k.repeat(4,i=>k.spin(90*i,8,8,k.line(top?'M4 2L8 5 12 2':'M2 7L3 3 7 2',rock,0.81)));
  return body+light(2.2,2.2,11.6,11.6)+(top?k.panel(4.23,4.23,7.54,7.54,rock,0.59,0.56):
    k.repeat(4,i=>k.spin(90*i,8,8,k.band(1.6,4.24,12.8,0.91,rock))));
}
module.exports=(add,cut,dyes)=>{
  runes.forEach((rune,index)=>add('end_lamps/end_stone_lamp_'+String.fromCharCode(97+index),k=>
    k.stone('ede7ae',11,9)+k.edge('e8e1aa',1.1,20)+k.disk(8,8,6.4,'dcd499',10,-21,0.68)+
    k.disk(8,8,5.74,'eee7b3',10,17,0.38)+k.line(rune,'fb66a9',2.1,0.47)+
    k.line(rune,'f332be',1.42)+k.line(rune,'ff91dd',0.47)));
  for(const [color,c] of Object.entries(dyes))add('salt/salt_lamp_'+color,k=>
    k.tile('rock',{color:k.shade(c,29),count:29,depth:15,openPlanes:false,variation:23,roughness:0.44}));
  for(const top of [false,true])for(const kind of ['stone','blackstone','deepslate']) {
    const name=kind+'_lamp'+(top?'_top':'');
    add(name,k=>shadeLamp(k,top,kind,false));
    if(kind==='stone')cut(name+'_e',k=>shadeLamp(k,top,kind,true));
  }
  cut('copper_lantern1',k=>k.animate(3,6,i=>lantern(k,false,i),true));
  cut('copper_lantern_off1',k=>lantern(k,false,-1));
  cut('gold_lantern',k=>lantern(k,true,0));
  const fires={'':'ffb10c',_glow:'ffcb74',_ender:'bb7bee',_green:'6cdd64',_nether_brass:'d9fa35',_soul:'34ebea'};
  for(const [suffix,c] of Object.entries(fires)) {
    cut('sconce'+suffix,k=>sconce(k,suffix==='_nether_brass',c));
    cut('sconce_fire'+suffix,k=>{
      const sprite=k.animate(5,2,i=>flame(k,6,12,4,4,c,i/5));
      delete sprite.mcmeta.animation.frames;
      return sprite;
    });
  }
  for(const old of [true,false])for(const ceiling of [false,true]) {
    const name='candle_holder'+(ceiling?'_ceiling':'');
    cut(name+(old?'_old':''),k=>{
      const metal=old?'454355':'3e4252';
      const lamp=ceiling?k.panel(0,0,12,3,metal)+k.panel(6,6,6,10,metal,0.6,0.59)+k.tube(13,0,3,13,metal,32):
        k.band(0,0,4,1,metal)+k.panel(0,6,4,4,metal)+k.panel(6,10,4,4,metal)+
        k.repeat(3,i=>k.line('M4 '+(5*i)+'l5 3h2l5 -3','666a7a',0.5));
      return k.crop(k.fill(metal)+lamp+k.panel(0,10,6,6,metal)+k.disk(3,13,1.83,'252331',8),...apertures[name]);
    });
  }
  for(const lit of [false,true]) {
    const laser=(k,i)=>k.stone('262737')+k.edge('353445')+k.disk(8,8,6.25,'171729',10,-33)+
      k.disk(8,8,4.65,lit?'75125d':'0a0811',10,24)+(lit?k.disk(8,8,3.89,'d61798',8,32)+
        k.spin(i*24,8,8,k.repeat(5,j=>k.spin(72*j,8,8,k.p([[7,8],[8.4,4],[9,8]],'ffcfec'))))+
        k.disk(8,8,1.54,'ffffff',5):'');
    add('laser_top_'+(lit?'on':'off'),k=>lit?k.animate(3,2,i=>laser(k,i)):laser(k,0));
    add('laser_side_'+(lit?'on':'off'),k=>k.stone('eae0a7')+k.band(0,0,16,3,'39384a')+
      (lit?k.disk(8,8,3.44,'e967b7',5)+k.disk(8,8,2.47,'f520b3',5)+k.disk(8,8,1,'fff3ee',5):''));
  }
  add('laser_bottom',k=>k.stone('eae0a7'));
  for(const nested of [true,false])for(let n=0;n<(nested?5:2);n++) {
    const h=nested?([2.7,5.3,9,12.7,16][n]):16;
    cut((nested?'lumisene/':'')+'lumisene_fire_'+n,k=>k.animate(15,1,i=>
      flame(k,0,16-h,16,h,'ffa570',i/15+n/5)+flame(k,3,16-0.72*h,12,0.72*h,'ff8440',(i+4)/15)));
  }
  add('fire_pit_bottom',k=>k.stone('743e31')+k.edge('955743',1.3));
  const pit=(k,frame)=>k.stone('6b3c2f')+k.edge('955743',1.24)+k.disk(8,8,6.51,'8d5341',10,-27)+
    k.disk(8,8,4.56,'4c2a29',8,-24)+(frame<0?'':k.repeat(6,i=>k.disk(8+3.44*Math.cos(i*k.tau/6),
      8+3.44*Math.sin(i*k.tau/6),2.38,k.shade('ed9044',Math.sin(i+frame)*36),6,26))+
      k.disk(8,8,3.29,'ffe2aa')+k.disk(8,8,1.97+0.32*frame,'fff5d4'));
  add('fire_pit_top',k=>k.animate(3,60,i=>pit(k,i),true));
  add('fire_pit_top_off',k=>pit(k,-1));
  cut('fire_pit_fire',k=>k.animate(8,2,i=>flame(k,2,0,12,11,'ffae56',i/8)));
  cut('fire_pit_side',k=>k.band(1,1,14,1,'895037')+k.tube(1,2,1,9,'8b4634',18)+
    k.tube(14,2,1,9,'8b4634',18)+k.band(0,11,16,3,'904735')+k.band(2,14,12,2,'60322a')+
    k.r(2,2,1,1,'874433')+k.r(13,2,1,1,'874433'));
};
