// Stems, foliage and flowers of culinary herbs. A sprig can be harvested or left to flower.
'use strict';
const {move,group,polygon,shade}=require('../core.cjs');
const {leaf,branch,fruit}=require('../composition/grove.cjs');
const {floret}=require('../composition/fieldcrops.cjs');
const {pose}=require('./produce.cjs');

function blade(x,y,angle,width,length,color) {
  const shadow=polygon([[0,1],[-9,-9],[-7,-23],[2,-36],[4,-26],[9,-19],[7,-8]],shade(color,-30));
  const palm=polygon([[0,0],[-7,-10],[-5,-21],[2,-33],[3,-24],[7,-18],[5,-9]],color)+
    polygon([[0,-1],[-7,-10],[-5,-21],[2,-33],[-1,-17],[1,-19]],shade(color,26));
  return move(x,y,group('rotate('+angle+') scale('+width+' '+length+')',shadow+palm));
}

function tuft(x,y,angle,color,style,scale) {
  let body='';
  switch(style) {
    case 'feather':
      for(const side of [-1,1])for(let j=0;j<3;j++) {
        body+=blade(0,-6*j,side*(37-j*5),0.23,0.57,shade(color,8*j));
      }
      body+=blade(0,0,0,0.23,1,color);
      break;
    case 'curly':
      for(const side of [-1,0,1])body+=leaf(0,-1,shade(color,side*14),side*53,side?0.59:0.78);
      break;
    case 'round':
      body=blade(0,0,0,1.5,0.68,color);
      break;
    case 'lobed':
      body=leaf(0,0,color,0,1);
      break;
    case 'lance':
      body=blade(0,0,0,0.93,0.91,color);
      break;
    case 'ovate':
      body=blade(0,0,0,1.49,1,color);
      break;
    case 'needle':
      body=blade(0,0,0,0.36,0.79,color);
      break;
    default:throw Error('Unknown leaf habit '+style);
  }
  return pose(x,y,angle,scale,body);
}

function blades(stage,color,tops,style) {
  let body='';
  const h=[26,50,79,113][stage];
  const sides=style==='chives'?2:3;
  for(let i=-sides;i<=sides;i++) {
    const base=64+i*(stage+9);
    const end=base+3*Math.sin(i*12+2)+i*3.6;
    const top=131-h*(0.95-0.12*Math.sin(i*10+2));
    const tone=shade(color,i*6);
    const mid=base+6*Math.cos(3*i+2);
    body+=branch(51+i,[[base,134,1.3],[mid,top*0.41+75,1],[end,top,0.37]],7,tone);
    if(style==='spears') {
      body+=blade(end,top+13,3,0.61,0.58,shade(tone,27));
      for(const sign of [1,-1])body+=blade(end,top+17,sign*16,0.35,0.39,tone);
    } else if(tops&&stage>=2) {
      body+=floret(end,top,tops,'f7bd5a',stage===3?0.83:0.46);
    } else {
      body+=blade(mid,top*0.41+78,(i%2?1:-1)*20,0.54,h*0.012,shade(tone,15));
    }
  }
  return body;
}

// Stem count, habit and inflorescence are more reliable than palette alone at 64x.
function herb(stage,{green,stem=green,habit,flower,pepper=false,heads=3,spread=31,height=100}) {
  if(habit==='grass'||habit==='chives')return blades(stage,green,flower,habit);
  let stalks='',flowers='';
  const size=[0.20,0.44,0.69,1][stage];
  const count=Math.min(heads,1+stage*2);
  for(let i=0;i<count;i++) {
    const side=i%2?-1:1;
    const off=side*Math.ceil(i/2);
    const tip=64+(off*spread+3*Math.sin(i*15+2))*size;
    const base=64+off*spread*0.44;
    const h=height*size*(1-0.15*Math.abs(off)+Math.sin(i)*0.06);
    const y=128-h;
    const mid=0.52*base+0.48*tip+side*5;
    const color=shade(green,off*8);
    stalks+=branch(33+i,[[base,134,1.2],[mid,128-h*0.47,1],[tip,y,0.48]],5,stem);
    for(let j=0;j<=stage+1;j++) {
      const t=(j+1)/(stage+3),a=t<0.47?base+(mid-base)*t/0.47:mid+(tip-mid)*(t-0.47)/0.53;
      const b=128-h*t,lean=(j%2?-1:1)*side;
      const angle=lean*(72-18*t);
      const length=(0.59+0.32*size-0.2*t)*(stage?1:0.68);
      stalks+=tuft(a,b,angle,shade(color,j*6),habit,length);
      if(t<0.7||count===1)stalks+=tuft(a,b+3,-angle*0.84,color,habit,length*0.86);
      if(pepper&&stage>=2) {
        for(let k=0;k<(stage===3?4:2);k++)flowers+=fruit(a+lean*(7+k*1.7),b+3*k,'8c6538',3.4);
      }
    }
    if(stage>=2&&flower) {
      flowers+=floret(tip,y,flower,'e7a337',stage===3?0.83:0.41);
      if(stage===3)flowers+=floret(tip-6*side,y+7,shade(flower,-12),'f4ce61',0.48);
    } else stalks+=tuft(tip,y+6,side*16,shade(color,21),habit,stage?0.48:0.33);
  }
  return stalks+flowers;
}
module.exports={herb,blade,blades,tuft};
