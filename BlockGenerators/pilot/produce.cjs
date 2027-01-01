// Whole vegetables, vine growth and cut grain in 128-pixel coordinates.
'use strict';
const {polygon,shade,move,group,wrap,random}=require('../core.cjs');
const {fruit,leaf,branch}=require('../composition/grove.cjs');
const {floret}=require('../composition/fieldcrops.cjs');
const {path}=require('../surface.cjs');
const {disk}=require('../hardware.cjs');

function pose(x,y,angle,scale,body) {
  return move(x,y,group('rotate('+angle+') scale('+scale+')',body));
}

function vegetable(kind,x,y,angle=0,scale=1) {
  let body;
  if(kind==='cabbage') {
    body=disk(0,0,24,'367836',7,39,5,0.2)+disk(-2,-4,17,'91c95b',7,32,5,0.1);
    body+=leaf(-2,17,'5b9f43',-33,1.01)+leaf(-3,21,'53913c',36,0.96)+leaf(4,14,'91c15b',12,0.64);
  } else if(kind==='carrot') {
    body=polygon([[-12,-14],[-5,-23],[7,-21],[13,-13],[9,-2],[0,18],[-4,22],[-10,4]],'a33b13')+
      polygon([[-11,-13],[-5,-21],[6,-19],[10,-11],[6,0],[-4,19]],'e97415')+
      polygon([[-10,-13],[-4,-20],[1,-18],[-6,8]],'ffb425')+
      polygon([[-9,-5],[-2,-3],[-9,-1]],'be4610')+leaf(0,-17,'40712c',15,0.41);
  } else if(kind==='onion') {
    body=fruit(0,0,'cc8a3e',19)+polygon([[-12,-8],[-5,-15],[-3,-23],[5,-26],[6,-14],[13,-6],[4,13],[-7,10]],
      'eca957')+polygon([[-12,-8],[-4,-15],[-8,1],[-5,8],[-12,4]],'fbe295')+leaf(0,-19,'568039',-23,0.37);
  } else if(kind==='potato') {
    body=group('scale(1.16 0.84)',fruit(0,0,'c58a3a',18))+
      polygon([[4,0],[7,2],[4,4],[0,2]],'8a5020')+polygon([[-9,4],[-6,5],[-8,7]],'955f32');
  } else if(kind==='tomato'||kind==='beetroot') {
    const tomato=kind==='tomato';
    body=fruit(0,0,tomato?'cd2821':'923142',20);
    if(!tomato)body+=polygon([[-9,14],[5,13],[3,21],[10,27],[1,24]],'67232f');
    for(const a of [-88,12,101])body+=leaf(0,-12,tomato?'386629':'4a6b25',a,tomato?0.27:0.36);
  } else throw Error('Unknown produce '+kind);
  return pose(x,y,angle,scale,body);
}

function packed(kind) {
  const roll=random(71);
  let body='';
  const count=kind==='carrot'?4:3;
  for(let row=0;row<3;row++)for(let i=0;i<count;i++) {
    const x=10+(i+0.5)*108/count+roll()*7-3;
    const y=30+row*35+roll()*8-4;
    body+=vegetable(kind,x,y,roll()*110-55+(row%2?160:0),0.84+0.28*roll());
  }
  return body;
}

function cap(x,y,r,angle,red,young=false) {
  const stem=path('M-10 0Q-5 18 -13 40L-10 48L6 47Q12 30 6 10L10 0Z','594138')+
    path('M-7 3Q-2 18 -10 40L-7 46L5 44Q9 30 3 8Z','cbb08a')+
    path('M-6 8Q-2 18 -8 39L-4 40Q0 24 -3 8Z','f7e7be');
  const color=red?(young?'da651e':'bb221b'):'916145';
  const crown=path('M-34 1Q-30 -24 -5 -33Q14 -36 30 -16L35 -3Q30 8 3 11Q-31 12 -34 1Z','452921')+
    path('M-32 0Q-24 -27 -5 -31Q18 -34 30 -12L32 -2Q5 -15 -32 0Z',color)+
    path('M-28 1Q0 -13 29 0Q3 13 -28 1Z','a37452')+
    path('M-23 -10Q-16 -29 -5 -29Q4 -29 5 -23L-1 -15Z',shade(color,31));
  let spots='';
  if(red)for(const [a,b,w] of [[-19,-17,5],[9,-23,6],[24,-11,4]])spots+=fruit(a,b,'f6d39a',w);
  return pose(x,y,angle,r,crown+spots+stem);
}

function colony(stage,red) {
  const first=0.94+stage*0.16,second=0.49+stage*0.1;
  let body=cap(56,128-45*first,first,-8,red)+cap(89,128-43*second,second,14,red,true);
  if(stage>0)body+=cap(25,128-35*second,second*0.82,-18,red,true);
  if(stage>1)body+=cap(92,128-39*first,first*0.77,11,red);
  if(stage===3)body+=cap(68,108,0.47,5,red);
  return body;
}

function cabbage(stage) {
  const size=[0.71,0.91,1.02,1.18,1.34,1.48,1.55,1.71][stage];
  let head='';
  for(const a of [-63,12,61])head+=leaf(0,0,'3b7730',a,0.71+stage*0.09);
  if(stage>1)head+=vegetable('cabbage',0,-17,3,0.43+stage*0.1);
  if(stage>4)head+=leaf(1,-1,'448337',-58,1.1)+leaf(0,-2,'4a9532',51,1.26);
  return pose(64,128,0,size,group('scale(0.94 1.11)',head));
}

function onions(stage) {
  let body='';
  for(const x of [34,91]) {
    const h=[31,62,96,124][stage];
    for(const i of [-1,0,1]) {
      const dx=i*h*0.213;
      body+=branch(x+i,[[x,130,1],[x+dx*0.14+(x===34?4:-4),128-h*0.54,0.82],[x+dx,128-h*(i===0?1:0.8),0.31]],
        6.5+stage*0.74,shade('629534',i*16));
    }
    if(stage===3)body+=vegetable('onion',x,134,0,0.88);
  }
  return body;
}

// Stems and fruit sockets stay anchored through all four ripening states.
function tomatoes(stage,mode='bush',buds=false) {
  const old=mode==='old',climber=mode!=='bush',green=old?'66733a':'3d7828';
  const trunk=climber?[[65,133,1],[52,98,1],[74,66,0.86],[57,33,0.76],[63,-5,0.56]]:
    [[64,133,1],[58,100,1],[71,71,0.87],[56,41,0.7],[65,19,0.43]];
  let body=branch(117,trunk,7.1,green),bunch='';
  const tips=[[55,97,23,87],[62,92,102,95],[69,69,30,54],[64,51,90,31],[59,32,40,22]];
  for(const [i,[x,y,u,v]] of tips.entries()) {
    const sign=Math.sign(u-x);
    body+=branch(31+i,[[x,y,1],[(x+u)/2,v-2,0.75],[u,v,0.31]],4,green);
    body+=leaf(u,v,shade(green,13),sign*(i%2?50:31),0.87)+leaf(u,v,green,sign*113,0.69);
    body+=leaf((x+u)/2,v,green,sign*14,0.78);
    if(buds||i!==1&&i!==2&&i!==3)continue;
    const tx=u-sign*9,ty=v+14;
    bunch+=branch(i,[[u,v,1],[tx,v+2,0.6],[tx,ty,0.35]],2.5,green);
    if(stage===0)bunch+=floret(tx,ty,'f8d238','c78917',0.52);
    else {
      const tint=['','8ac843','ed9c12','c92722'][stage];
      bunch+=fruit(tx,ty,tint,5+2.9*stage)+leaf(tx,ty-6,'386531',69,0.29);
    }
  }
  return body+bunch;
}

const stalks=[35,52,66,78,95];
function rice(stage,upper=false,wild=false) {
  const gold=wild?'b8ac5a':'e8b946',green=wild?'68752c':'73962d';
  const seed=stage===4;
  let plants='';
  for(const [i,x] of stalks.entries()) {
    const stagger=[13,3,0,7,19][i];
    const h=seed?132:(upper?[68,92,112,118]:[37,68,109,126])[stage]-stagger;
    const dx=(i-2)*h*0.063;
    const base=upper||seed?x:64+0.55*(x-64);
    const tip=seed?x:base+dx;
    plants+=branch(i+4,[[base,132,1],[base,116,0.89],[base+dx*0.42,128-h*0.55,0.72],[tip,128-h,seed?1:0.45]],
      6.5,shade(green,12*i-17));
    for(const sign of [-1,1]) {
      const y=128-h*(0.28+0.16*((i+sign+2)%3));
      const u=base+dx*0.34;
      const w=h*0.17*sign*(i%2?1:0.88);
      plants+=polygon([[u,y+10],[u+w*0.89,y-h*0.12],[u+w,y-h*0.32],[u+w*0.49,y-h*0.12],[u,y-2]],
        shade(green,(i+sign)*9));
    }
    if(!upper||stage<2)continue;
    for(let j=0;j<stage*2-1;j++) {
      const u=tip+(i>1?1:-1)*j*3.8,v=128-h+0.95*j*j;
      plants+=pose(u,v,(i>1?-1:1)*(50-j*18),1,kernel(gold));
      if(j%2===0)plants+=pose(u-4,v+8,-18+j*14,0.94,kernel(shade(gold,-17)));
    }
  }
  return plants;
}

function kernel(color) {
  return polygon([[1,10],[-5,1],[-4,-8],[0,-10],[5,-3],[4,4]],shade(color,-28))+
    polygon([[0,7],[-4,-4],[0,-9],[3,-1]],color)+polygon([[0,2],[-3,-4],[0,-9]],shade(color,41));
}

function grain(color,seed=55) {
  const roll=random(seed);
  let body='';
  for(let i=0;i<12;i++)for(let j=0;j<10;j++){
    const x=(i+roll()*0.45)*128/12,y=(j+roll()*0.51)*12.8;
    body+=wrap(x,y,group('rotate('+(roll()*150)+')',kernel(shade(color,roll()*33-14))),15);
  }
  return body;
}
module.exports={vegetable,packed,colony,cabbage,onions,tomatoes,rice,kernel,grain,pose};
