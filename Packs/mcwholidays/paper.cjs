'use strict';
const ink='171320',red='b42731',gold='f4be37',white='f2eef5';
function balloon(k,name,c,top) {
  const {panel,tube,shade,gleam,p,disk,r,repeat,pen}=k;
  const stripe=(x,y)=>p([[x,y+2],[x+4,y],[x+8,y+2],[x+8,y+3.68],[x+4,y+1.57],[x,y+3.68]],white);
  if(top)return repeat(2,i=>r(i*8,8,8,8,c)+panel(i*8,8,8,8,shade(c,i?-19:15),0.75)+
    (name==='candy_cane'?r(i*8+2.36,8,3.28,8,white):''));
  let body=k.fill('8b704d')+repeat(7,i=>r(0,i,16,0.37,i%2?'765838':'b19469'))+
    tube(8,0,0.55,7,'977652',20)+tube(9,0,0.55,7,'af8450',18)+
    repeat(2,i=>tube(8*i,7,8,9,c,14)+gleam(8*i+0.58,7.17,2.72,1.65,0.17));
  if(name==='candy_cane')body+=repeat(2,i=>stripe(i*8,7)+stripe(i*8,11.5));
  if(['ghost','skeleton','pumpkin'].includes(name)) {
    const tint=name==='pumpkin'?'772413':ink;
    body+=disk(10.41,10.16,0.89,tint,6)+disk(13.79,10.22,0.91,tint,6);
    if(name==='skeleton')body+=pen('M9.3 13H14.56M11 12V14M13 12V14',tint,0.56);
    else if(name==='ghost')body+=disk(12,13.14,1.11,tint,7);
    else body+=p([[9,12.54],[11.81,13.2],[14.62,11.81],[13.71,14],[10.68,14.54]],tint);
  }
  if(name==='spider')body+=k.place(8.54,7.78,7.22,7.22,spider(k,'ae1b26'));
  if(name==='santa')body+=k.place(8.53,7.13,7.4,8.62,hat(k,true,false));
  if(name==='tree')body+=k.place(8.33,7.23,7.63,8.68,tree(k));
  return body;
}
function tree(k) {
  return k.r(7,11,2,5,'724123')+k.repeat(3,i=>k.sprig(8,2+i*3,-3.2-i*1.36,4.61,1.68,'2c6529',i)+
    k.sprig(8,2+i*3,3.2+i*1.36,4.61,1.68,'418635',i+8))+k.star(8,2.5,2.55,gold);
}
function hat(k,santa,straight) {
  const brim=santa?white:ink;
  const cone=santa?'M2 11L6 2 10 1 13 4 15 10 12 9 9 6 10 12Z':
    straight?'M1 13L5 9 8 2 12 10 15 13Z':'M1 13L5 10 8 4 13 2 15 5 11 4 10 8 12 12Z';
  return k.path(cone,santa?red:ink)+k.path('M4 11L7 4 8 4 6 11Z',santa?'ef4439':'423250')+
    k.panel(santa?1:0,11,santa?10:15.65,santa?3.76:1.76,brim,0.55)+
    (santa?k.disk(14,10.47,1.91,white,8):k.panel(5,9,6,2,'60413d')+k.panel(7,9,2,2,gold));
}
function spider(k,c) {
  const legs=k.repeat(4,i=>k.pen('M8 8L3.12 '+(3.74+i*2.45)+' 0.3 '+(1.19+i*4.37),c,0.84));
  return legs+k.move(16,0,k.scale(-1,1,legs))+k.disk(8,6.32,3.42,c,8)+k.disk(8,10.31,2.13,c,7)+
    k.disk(7.19,10.94,0.5,'ff9354',5)+k.disk(8.97,10.94,0.5,'ff7949',5);
}
function stocking(k,cane) {
  return k.path('M7 6H12L12.32 12 10.48 14.23 4.71 15.89 2.92 14.16 3.72 11 6.78 10Z',red)+
    k.p([[4,11],[5.78,11.8],[6.11,15.46],[4.32,15.77],[2.91,14]],white)+
    (cane?k.pen('M10 6V1.38L8.32 0.63 7.58 2',red,1.43)+k.pen('M9 3L11 2M9 5L11 4',white,0.53):'')+
    k.panel(5.17,4.82,8.21,3.47,white,0.65)+k.star(9.37,11,1.41,gold);
}
function gift(k) {
  return k.panel(1.43,4,8.04,9.93,'216da1')+k.panel(5.02,2,9.12,12,red)+k.r(8.59,2,1.66,12,gold)+
    k.r(5.02,5,9.12,1.7,gold)+k.place(6.55,0.14,6.18,3.21,k.bow(gold));
}
function bell(k) {
  return k.disk(8,12.37,2.08,'d38d1c',7)+k.p([[2.04,11],[4.03,8.31],[4.67,4.49],[8,2],
    [11.63,4.56],[12.13,9.12],[14.18,11]],gold)+k.gleam(4.21,4.23,3.2,5.16,0.72)+
    k.panel(1.54,10.32,13.11,2.38,'ffda42',0.55);
}
function bat(k,i) {
  const wing=['M8 7L3 6 0 3 1 9 3 8 5 11 8 10Z','M8 7L5 5 1 6 0 11 2 9 3 12 4 9 7 11Z',
    'M8 7L5 4 3 3 2 6 0 4 0 12 3 8 4 10 6 8 8 11Z'][i];
  const side=k.path(wing,ink)+k.path('M7 8L2 6 4 7.8 5 9Z','41344c');
  return side+k.move(16,0,k.scale(-1,1,side))+k.path('M6 5L8 7 10 5 9 11 8 13 6.5 11Z',ink)+
    k.r(7,7.33,0.54,0.52,'ffa547')+k.r(8.5,7.33,0.54,0.52,'ffa547');
}
function ghost(k,i) {
  return k.spin(i?-20:0,8,8,k.path('M0 12L3 7 5 2 9 0 12 3 13 8 16 11 12 10 11 15 8 13 5 16 3 10Z',ink)+
    k.path('M1 11L4 7 5 3 9 0.64 11.4 3.4 12 8 14 10 11 9 10.71 14 8 12.33 5.3 15 3.66 9Z',white)+
    k.disk(6,5,1,ink,6)+k.disk(9.65,5,1.17,ink,6)+k.disk(8,8.24,1.26,ink,7));
}
function face(k,evil) {
  const grin=evil?'M4 11L8 9 12 11':'M4 9L7 11 11 10 12 9';
  return k.pen('M2 5L6 4 8 5 11 4 14 6 14 10 11 13 5 13 2 10Z M8 4L7 1 6 1',ink,1.35)+
    k.pen(grin,ink,0.92)+k.disk(5,7,1,ink,4)+k.disk(10,7,1,ink,4);
}
module.exports=(add,cut)=>{
  const colors={black:'292531',white:'e8e3eb',pumpkin:'dc6216',green:'3d8545',red:'be352b',golden:'e5aa19',
    candy_cane:'b92328',skeleton:'dccfc8',spider:'292531',tree:'e8e3eb',santa:'3d8545',ghost:'e8e3eb',orange:'dc6216'};
  for(const [name,c] of Object.entries(colors)) {
    add(name+'_balloon',k=>balloon(k,name,c,false));
    if(!['spider','tree','santa','ghost','orange'].includes(name))cut(name+'_balloon_top',k=>balloon(k,name,c,true));
  }
  const decorations={
    bat:[0,1,2].map(i=>k=>bat(k,i)),ghost:[0,1].map(i=>k=>ghost(k,i)),witch_hat:[0,1].map(i=>k=>hat(k,false,i)),
    pumpkin:[0,1].map(i=>k=>face(k,i)),stocking:[0,1].map(i=>k=>stocking(k,i)),
    spider:[k=>spider(k,ink),k=>k.place(2,3,10,10,spider(k,ink))],
    cat:[k=>k.path('M2 14L4 9 5 2 8 4 10 2 11 8 13 7 13 3 15 0 14 7 12 10 13 14 11 11 6 11Z',ink)+
      k.disk(6.44,5.58,0.65,'d6ef35',6)+k.disk(8.96,5.63,0.65,'d6ef35',6)]
  };
  for(const [name,array] of Object.entries(decorations))array.forEach((make,i)=>cut(name+'_wall_deco_'+(i+1),make));
  const holly=k=>k.sprig(8,5,-6.78,-4.33,2.38,'375418')+k.sprig(8,5,7.46,-3.26,2.36,'50752a',7)+
    k.place(3.56,0.6,9.44,9.12,k.bow(red));
  for(let i=0;i<4;i++)cut('bell_wall_deco_'+(i+1),k=>k.place(i%2?2:4,4,i%2?12:8,12,bell(k))+(i>=2?holly(k):''));
  for(let i=0;i<2;i++)cut('bells_wall_deco_'+(i+1),k=>k.repeat(2,j=>
    k.spin((j?1:-1)*(i?21:9),8,6,k.place(1+j*6,4,8,11,bell(k))))+holly(k));
  cut('present_wall_deco',gift);
  cut('santa_hat_wall_deco',k=>hat(k,true));
  cut('star_wall_deco',k=>k.star(8.06,7.91,4.42,gold,4,0.05));
  cut('stars_wall_deco',k=>k.star(3.64,7.92,3.36,gold,4)+k.star(11,4,3.78,gold,4)+k.star(12,12,3.47,gold,4));
  const mats={bat:k=>bat(k,0),ghost:k=>ghost(k,0),sock:k=>stocking(k,false),tree,present:gift,
    pumpkin:k=>k.disk(8,8.74,5.33,'fa8122',9)+face(k,false),
    reindeer:k=>k.pen('M8 10L3 6 2 2M3 6L0 4M8 10L13 6 14 2M13 6L16 4','422819',1.47)+
      k.disk(8,9.48,3.76,'854726',8)+k.bauble(8,12,1.74,red)};
  for(const [name,make] of Object.entries(mats))cut(name+'_doormat',k=>k.r(0,2,16,12,'8a592c')+
    k.panel(0,2,16,12,'b37b3d',0.79)+k.repeat(14,i=>k.r(0.87,3.1+i*0.74,14.26,0.16,'743f22',0.38))+
    k.place(2,2.44,12,10.99,make(k)));
};
