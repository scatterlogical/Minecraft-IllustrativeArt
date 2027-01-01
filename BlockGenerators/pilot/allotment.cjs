'use strict';
const {polygon,shade,group,move,rectangle}=require('../core.cjs');
const {fruit,branch,leaf}=require('../composition/grove.cjs');
const {floret}=require('../composition/fieldcrops.cjs');
const {blade,tuft}=require('./sprig.cjs');
const {kernel,pose,vegetable}=require('./produce.cjs');

function broccoli(green) {
  let head='';
  for(const [x,y,r] of [[-14,3,11],[13,2,11],[-3,-8,13],[-4,7,11],[7,-5,8]]) {
    head+=fruit(x,y,shade(green,x),r);
  }
  return head;
}

function brassica(kind,stage) {
  const green=kind==='lettuce'?'67a537':kind==='broccoli'?'30682a':'43812c';
  const h=kind==='broccoli'?29+stage*19:17+stage*6;
  let plant=branch(21,[[64,136,1],[60,126-h/2,0.82],[64,128-h,0.7]],15,shade(green,22));
  for(const side of [1,-1])for(let i=0;i<stage+1;i++) {
    plant+=leaf(63,126-h*(kind==='broccoli'?0.48:0.3),shade(green,5*i),side*(31+13*i),0.74+0.23*stage);
  }
  if(kind==='broccoli'||kind==='cauliflower') {
    plant+=pose(63,128-h,7,0.59+stage*0.37,broccoli(kind==='broccoli'?'275631':'f3ecbf'));
  } else if(stage) {
    plant+=vegetable('cabbage',64,128-h,-6,0.5+0.31*stage);
    if(kind==='lettuce')plant+=leaf(64,122,shade(green,32),8,0.72+0.20*stage);
  }
  if(kind!=='broccoli'&&stage>=2)for(const sign of [-1,1]) {
    plant+=leaf(61,132,shade(green,-4),sign*52,1.15+stage*0.14);
  }
  return plant;
}

function roots(kind,stage,green,bulb) {
  let stems='';
  const rhizome=kind==='turmeric'||kind==='ginger',allium=kind==='garlic'||kind==='onion';
  const centers=rhizome||kind==='garlic'?[64]:kind==='turnip'?[35,91]:[26,64,102];
  for(const x of centers) {
    const bend=x===64?5:x>65?-6:3;
    const h=([19,44,67,92][stage]+bend*0.58+(x%5-2)*2)*(kind==='garlic'?0.77:1);
    const y=128-h;
    stems+=branch(x+1,[[x,132,1],[x+bend,128-h*0.6,1],[x-bend,y,0.52]],7.5,green);
    if(!allium)stems+=tuft(x-bend,y+5,8-bend*4,shade(green,21),rhizome?'ovate':'lobed',0.36+stage*0.05);
    for(const d of [-1,1])for(let j=0;j<stage+1;j++) {
      const base=y+h*(0.22+j*0.16);
      const tone=shade(green,j*8+d*7);
      const a=(allium?24:rhizome?68:kind==='turnip'?30:44)+8*Math.sin(j+4*x+d);
      if(allium) {
        if(j>0)continue;
        stems+=blade(x,127,d*13,0.75,h*0.028,tone);
        continue;
      }
      stems+=tuft(x+(j?bend:0),base,Math.sign(d)*a,tone,rhizome?'ovate':kind==='turnip'?'lance':'lobed',
        (rhizome?0.55:0.31)+stage*0.13);
    }
    if(kind==='celery') {
      stems+=branch(x,[[x,132,1],[x+3,130-h/3,0.9],[x,129-h*0.74,0.42]],10,'accc77');
    } else if(rhizome&&stage>=2) {
      for(const [u,v,r] of [[-14,123,9],[3,114,13],[14,127,11]])stems+=fruit(x+u,v,bulb,r+stage);
    } else if(bulb&&stage>=2) {
      const r=7+(stage-1)*5;
      stems+=fruit(x,124,bulb,r)+polygon([[x-r+2,123],[x-6,113],[x,104],[x+7,114],[x+11,120]],'f1dfbf');
    }
  }
  return stems;
}

function cane(x,y,scale,color) {
  return pose(x,y,-19,scale,polygon([[-7,-3],[-6,-15],[2,-22],[8,-21],[6,-5],[2,15],[-6,24],[-4,12]],
    shade(color,-34))+polygon([[-5,-6],[-3,-15],[5,-20],[3,-4],[2,12],[-4,20]],color)+
    polygon([[-4,-10],[0,-17],[-2,7]],shade(color,54)));
}

function hanging(kind,color,size) {
  switch(kind) {
    case 'tomato':return fruit(0,0,color,size)+leaf(0,-9,'306324',-81,0.27)+leaf(0,-8,'306324',85,0.25);
    case 'eggplant':
      return pose(0,0,-24,size/16,group('scale(0.93 1.37)',fruit(0,0,color,14))+
        polygon([[-10,-9],[-4,-23],[5,-24],[10,-8],[4,-12],[0,-7],[-3,-13]],'467731'));
    case 'pea':case 'green_bean':case 'pinto':
      return cane(0,0,size/16,color);
    case 'squash':case 'green_pepper':case 'cucumber':case 'zucchini':
      return pose(0,0,kind==='cucumber'?17:-7,size/16,
        group('scale('+(kind==='squash'?1.14:kind==='green_pepper'?0.92:0.67)+' 1.38)',fruit(0,0,color,14))+
        blade(0,-13,24,0.37,0.35,'617636'));
    case 'peanut':return floret(0,0,color,'e38e16',size/14);
    case 'blueberry':return fruit(0,0,color,size);
    case 'blackberry':case 'raspberry': {
      let berry='';
      for(const [x,y] of [[-5,-6],[6,-5],[1,-2],[-5,4],[5,4],[1,10]])berry+=fruit(x,y,shade(color,x),5.8);
      return group('scale('+(size/11)+')',berry);
    }
    case 'strawberry':
      return group('scale('+(size/13)+')',fruit(0,0,color,14)+leaf(0,-8,'44772c',72,0.39)+
        rectangle(-5,-1,2,3,'ffd178')+rectangle(3,1,2,3,'ffd178')+rectangle(0,7,2,3,'ffd178'));
    default:throw Error('No hanging crop '+kind);
  }
}

function climber(kind,stage,green,ripe,flower,tall=false) {
  // DoubleTallCropBlock grows the upper block at age 3 and increments its age through 4.
  const upper=stage>=8,joined=tall&&!upper&&stage>=3;
  const age=upper?stage-8:stage;
  const size=joined?1:tall?(upper?[0.23,0.48,0.75,0.96,1]:[0.34,0.63,0.88])[age]:[0.3,0.56,0.81,1][age];
  const wood=kind==='blueberry'||kind==='strawberry'?'76472a':shade(green,-13);
  const base=joined?-6:131-115*size;
  let body=branch(57,[[63,134,1],[63,123,1],[52,128-31*size,1],[72,128-68*size,0.83],
    [62,128-96*size,0.71],[63,base,joined?1:0.51]],8,wood);
  let heads='';
  const level=tall?(upper?age+3:age):age+4;
  const berry=kind.endsWith('berry');
  const taps=berry?[[52,34,29,39],[57,44,87,57],[72,68,99,87],[64,84,35,82],[62,99,78,104]]:
    upper?[[52,34,26,53],[57,44,98,42],[72,68,93,100],[64,84,38,106],[62,99,72,101]]:
      [[52,34,24,47],[57,44,96,38],[72,68,106,88],[64,84,32,95],[62,99,85,111]];
  for(const [i,[x,h,u,height]] of taps.entries()) {
    if(!joined&&i>age+1)break;
    const sign=Math.sign(u-x),tip=63+(u-63)*Math.sqrt(size),y=128-height*size;
    const bend=(x+tip)*0.5;
    body+=branch(102+i,[[x,128-h*size,1],[bend,y+3,0.8],[tip,y,0.41]],5,wood);
    const tone=shade(green,10*i-15);
    const habit=kind==='pea'||kind==='peanut'?'round':kind==='green_bean'||kind==='eggplant'?'ovate':'lobed';
    body+=tuft(tip,y,sign*(40+i*5),tone,habit,0.43+size*0.45)+leaf(tip,y,tone,sign*117,0.66*size);
    body+=leaf(bend,y+3,shade(tone,12),5*sign,0.31+size*0.52);
    if(berry||kind==='squash')body+=leaf(bend,y+3,tone,sign*113,0.83*size);
    if(tall&&level===4)body+=tuft(tip,y,sign*17,shade(tone,19),habit,0.53);
    if(level<5||i===4)continue;
    const anchor=tip-sign*6,ty=y+14+(i%2)*5;
    heads+=branch(7+i,[[tip,y,1],[anchor,y+4,0.82],[anchor,ty,0.42]],3,green);
    if(level===5)heads+=floret(anchor,ty,flower,'e0ab2b',0.72);
    else {
      const young=kind==='tomato'?'eea633':kind==='raspberry'||kind==='strawberry'?'f98b84':shade(ripe,30);
      const r=(level===6?8:13)+(i%2?1:0);
      heads+=move(anchor,ty,hanging(kind,level===6?young:ripe,r));
    }
  }
  return body+heads;
}

function cereal(kind,stage,green,gold) {
  let body='';
  const rice=kind==='rice',oats=kind==='oats';
  for(let i=0;i<7;i++) {
    const x=16+16*i;
    const h=[31,54,84,116][stage]-(i*11%23);
    const lean=Math.sin(i*7+1)*7;
    const end=x+lean,top=128-h;
    const color=shade(stage===3&&!rice?gold:green,i*7-29);
    body+=branch(7+i,[[x,132,1],[x-lean/3,128-h/2,1],[end,top,0.49]],5,color);
    if(stage<2) {
      body+=blade(end,top+9,12,0.54,0.61,shade(color,10));continue;
    }
    const hue=stage===3?gold:shade(green,31);
    for(let j=0;j<stage+1;j++)for(const s of [1,-1]) {
      const a=s*(rice||oats?123:kind==='rye'?16:35);
      body+=pose(end+s*(j+1),top+j*7+5,a,0.80,kernel(shade(hue,s*7-j*4)));
    }
  }
  return body;
}

function corn(stage) {
  let body='';
  const upper=stage>=8,base=stage>=3&&!upper,age=upper?stage-5:stage;
  const size=base?1:[0.38,0.66,0.89,0.22,0.52,0.78,0.94,1][age];
  const tone=age<6?'689a29':age===6?'ba963a':'936431';
  for(let i=-1;i<=1;i++) {
    const h=128*size*(base?1:0.92-Math.abs(i)*0.12);
    const x=64+36*i,tip=128-h;
    if(base&&age===4)body+=blade(x,tip+29,i*23,0.72,0.74,'a3bd34');
    body+=branch(42+i,[[x,134,1],[x,120,1],[x+4*i,128-h*0.66,1],[x,tip-(base?7:0),1]],9,tone);
    if(!base) {
      body+=blade(x,tip+10,12,0.67,0.50,shade(tone,13));
      if(upper&&age>=5)for(const sign of [1,-1]) {
        body+=pose(x+sign*3,tip+6,sign*27,0.65,kernel(age===5?'b3bd55':'eab04a'));
      }
    }
    for(let j=0;j<Math.min(4,age+2);j++) {
      const s=(i+j)%2?1:-1;
      body+=blade(x,128-h*(0.12+j*0.17),s*46,1.06,size*1.21,shade(tone,11*j));
    }
    if(age>=5) {
      const y=128-h*0.39;
      let cob='';
      const c=age===5?'d0bb4d':'f6b327';
      for(let j=0;j<5;j++)for(const d of [-1,1])cob+=fruit(d*3.8,-j*6,shade(c,12*d),4.2);
      body+=pose(x+4,y,i*29,0.73+0.21*(age-5),cob)+blade(x,y+12,31,0.71,0.81,shade(tone,29));
    }
  }
  return body;
}

function pineapple(stage) {
  let body='';
  for(let i=-3;i<4;i++)body+=blade(64,134,i*19,1,0.73+stage*0.48,shade('226234',i*5+4));
  if(stage===0)return body;
  const h=127-stage*19;
  let pulp=group('scale(0.87 1.13)',fruit(0,0,'c28123',21));
  for(let j=-2;j<=2;j++)for(let i=-1;i<2;i++)pulp+=pose(i*8,j*8,i*9,0.49,kernel('edb630'));
  for(let j=-2;j<=2;j++)pulp+=blade(0,-18,j*24,0.72,0.94,'4a8a24');
  return body+pose(64,h,-9,0.39+stage*0.22,pulp);
}
module.exports={broccoli,brassica,roots,hanging,climber,cereal,corn,pineapple};
