'use strict';
const islands=require('./islands.cjs');
const cream='fff4e3',icing='fffafa',fruit='b51c26',cinnamon='9f6135';
function sponge(k,color,count,seed) {
  const random=k.random(seed);
  return k.fill(color)+k.repeat(count,()=>{
    const x=1+14*random(),y=1+14*random(),size=0.12+0.38*random();
    return k.disk(x,y,size,k.shade(color,-19),5)+k.disk(x-0.08,y-0.1,size*0.6,k.shade(color,12),5);
  });
}
function dripping(k) {
  const d='M0 8H16V9L15.44 9.18Q14.58 13.71 13.43 10.86L12.84 9.29Q11.38 10.68 10.07 9.45'+
    'Q8.8 14.92 7.37 9.68L6.29 10.14 4.18 9.09Q2.95 14.53 1.38 10.77L0.71 9.03 0 9Z';
  return k.move(0,0.53,k.path(d,'592d1b'))+k.move(0,0.29,k.path(d,'cfcdd5'))+k.path(d,icing);
}
function frosting(k) {
  return k.fill('dfdde2')+k.repeat(3,i=>k.repeat(4,j=>k.disk(2.53+i*5.1,2.52+j*3.75,3.13,
    (i+j)%3?'f7f6fa':'e9edf4',9,14)))+k.disk(8,8,5.81,icing,10);
}
function glass(k,x,y,w,h) {
  return k.r(x,y,w,h,'675450')+k.r(x+0.34,y+0.36,w-0.68,h-0.74,'adc6d5')+
    k.gleam(x+0.42,y+0.49,w-0.86,h-1,0.55);
}
function house(k) {
  return sponge(k,cinnamon,18,32)+
    k.pen('M3.42 7.77L7.86 3.4 12.47 7.63','2d7428',0.87)+
    k.repeat(4,i=>k.bauble(4.5+2.31*i,i===1||i===2?4.88:6.71,0.54,fruit))+
    k.bauble(7.55,6.05,0.82,cream)+k.bauble(8.64,6.13,0.78,fruit)+
    glass(k,4,8,2,3)+glass(k,9,8,2,3)+
    k.panel(6,10,4,6,cream,0.42)+k.panel(7,11,2,5,'2a7223',0.32)+k.bauble(7.25,13.52,0.31,'ffcc55')+
    k.pen('M2.5 15.27V12.57H4.58V13.61',cream,0.88)+k.pen('M2.5 14V15M3.2 12.52H4.5',fruit,0.91)+
    k.p([[10.85,16],[13,9.88],[16.53,16]],'335819')+k.leaf(13.14,10.5,1.85,5.33,1.38,'439422');
}
function drink(k,nog) {
  const color=nog?'e8d298':'553526';
  const ripple='M0.25 2L1.2 0.67 2.53 0.64 3.67 1.45 3.13 2.93 1.98 3.3 1.17 2.4 1.97 1.95';
  return k.fill(color)+k.repeat(16,i=>k.move(4*(i%4),4*Math.floor(i/4),
    k.pen(ripple,k.shade(color,26),0.4)+k.disk(3.03,2.17,0.34,k.shade(color,-21),6)));
}
module.exports=(add,cut)=>{
  add('cake/fruitcake_bottom',k=>k.fill('472010')+k.panel(0,0,16,16,'5b2b16',0.72,16));
  add('cake/fruitcake_side',k=>sponge(k,'623119',17,11)+dripping(k));
  add('cake/fruitcake_top',frosting);
  add('cake/cake_inside',k=>sponge(k,'663116',27,29)+k.r(0,8,16,1,icing)+
    k.path('M0 12L5.82 11.77 10.68 12.01 16 12V13L12 13.27 5 12.79 0 13Z',cream)+
    k.repeat(7,i=>k.bauble(1.44+i*2.1,10.41+i%2*3.61,0.46,i%2?'f2ae39':fruit)));
  add('cake/pudding_top',k=>sponge(k,'9d642d',26,54));
  add('cake/pudding_side',k=>sponge(k,'72411a',11,53)+
    k.path('M0 10L3.19 11.57 8 10.21 12.23 10.64 16 10V16H0Z','582b11')+
    k.path('M0 8H16V9.08L10.66 9.37 8.26 10.12 5.31 9.13 0 9Z','a6672b'));
  cut('cake/holly_leaves',k=>k.crop(k.fill('285421')+k.leaf(4.43,5.63,-3.71,-3.63,1.64,'429a46')+
    k.leaf(4.38,5.7,3.68,-3.78,1.49,'439a3e')+k.leaf(10,6,3.52,-4.88,1.74,'458f42')+
    k.bauble(4.23,5.39,1.45,fruit)+k.bauble(5.69,6.77,1.23,fruit),...islands['cake/holly_leaves']));
  cut('cake/holly_full',k=>k.repeat(6,i=>k.spin(i*60,8,7,k.sprig(8,7,5,1,2,'34602c',i)))+
    k.bauble(6.46,8.45,1.63,fruit)+k.bauble(8.36,7.08,1.85,fruit));
  add('pie/pie_bottom',k=>sponge(k,'d0924b',21,82));
  cut('pie/pie_side',k=>k.crop(k.fill('c68034')+k.r(0,0,16,1,'ffdf92')+
    k.path('M0 11H16V12.46L13 11.91 8 12.72 4 12.39 0 12.46Z','f9c472')+
    k.r(0,14.67,16,1.33,'ac6624'),[0,0,16,1],[0,1,1,10],[15,1,1,10],[0,11,16,5]));
  for(const sweet of [true,false])add('pie/'+(sweet?'sweet_potato':'pumpkin')+'_top',k=>{
    const c=sweet?'ac5c28':'e38135';
    return sponge(k,c,11,56)+k.pen('M5 4.31L8.21 3.81 11.71 4.73 12.49 7.39 11.72 10.12 7.21 11.43 '+
      '4.79 9.81 5.12 7.31 8.21 6.69 9.87 7.31',k.shade(c,21),0.74)+k.gleam(3.7,4,4.52,3.52,0.21);
  });
  add('deco/cocoa',k=>drink(k,false));
  add('deco/eggnog',k=>drink(k,true));
  add('deco/gingerbread',house);
  add('deco/gingerbread1',k=>sponge(k,cinnamon,34,72));
  add('deco/gingerbread2',k=>sponge(k,cinnamon,8,37)+glass(k,4,10,5,4)+
    k.repeat(7,i=>k.bauble(3.5+i,8.5,0.55,i%2?fruit:'397c24')));
  cut('deco/poinsettia_2',k=>k.crop(k.fill('2f6b2b')+k.repeat(7,i=>k.spin(360*i/7,6.82,10.55,
    k.leaf(6.82,10.55,2.57,0,0.86,i%3?fruit:'f8e7dd')))+k.bauble(6.82,10.55,0.81,'edc43c'),
    ...islands['deco/poinsettia_2']));
  cut('deco/5x5photo',k=>glass(k,5,4,5,5));
  cut('deco/photo5x7',k=>glass(k,5,5,5,7));
  cut('deco/8x7photo',k=>glass(k,4,3,8,7)+k.r(0,10,13,6,cream)+
    k.pen('M1.16 11.46H3.47M2.89 11.46V14.11L2.51 14.74H1.51L1.04 13.98 '+
      'M5.49 11.55L7.15 11.42 7.66 12.01 7.57 14.2 6.98 14.65 5.56 14.57 5.21 13.98 5.25 12.03Z '+
      'M9.18 11.17L10.55 13.01 11.9 11.17M10.55 13.01V14.95',fruit,0.79));
};
