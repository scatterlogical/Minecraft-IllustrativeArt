'use strict';
const {rectangle,polygon,bevel,shade,spiral,turn,wrap,random}=require('../core.cjs');
const {disk,strap,bolt}=require('../hardware.cjs');
const {compose,fill}=require('../surface.cjs');
const timber=require('../timber.cjs');
const {casting}=require('./cookware.cjs');
const {within}=require('./flux.cjs');
const {milk}=require('./dairy.cjs');

function cauldron(face,hot) {
  const iron=hot?'645856':'47444b',edge=hot?'843f27':'2f2e34';
  if(face==='bottom') {
    let feet='';
    for(let i=0;i<4;i++)feet+=turn(90*i,casting(0,0,40,24,edge)+casting(0,24,24,16,edge));
    return feet;
  }
  if(face==='top')return within(casting(0,0,128,128,iron)+bevel(10,10,108,108,3,6,edge,-35),
    [[24,24,80,80]],true);
  if(face==='inner')return fill('2c2328')+disk(64,64,57,'211c1e',8,-16,13);
  if(face==='pan')return casting(0,16,128,96,'353135')+disk(64,64,38,'24222b',9,17,10);
  if(face!=='side')throw Error('Unknown cauldron part '+face);
  return fill(edge)+casting(0,0,128,104,iron)+strap(0,0,128,16,iron,31)+
    polygon([[5,76],[45,86],[104,83],[122,76],[125,94],[103,102],[16,101]],shade(iron,-26))+
    disk(64,56,28,shade(iron,-5),6,20,5)+spiral(65,55,19,19,1.65,5,shade(iron,16))+
    casting(0,97,24,31,edge)+casting(104,97,24,31,edge);
}

function churn(part) {
  const tone='86582e',rim='494145';
  const grain=timber({boards:6,angle:90,color:tone,groove:2,seed:17,depth:16});
  switch(part) {
    case 'side': {
      let staves=grain;
      for(const y of [27,94]) {
        staves+=strap(0,y,128,11,rim,29);
        for(const x of [40,90])staves+=bolt(x,y+5,3.7,'7d7171');
      }
      return staves;
    }
    case 'dairy':return milk();
    case 'bottom':return timber({endgrain:true,color:tone,depth:9})+strap(0,120,128,8,tone,17);
    case 'top':case 'top_open': {
      const lid=grain+bevel(44,44,40,40,4,5,shade(tone,12),-24)+rectangle(48,48,32,32,'342417');
      return part==='top'?lid:within(lid,[[48,48,32,32]],true);
    }
    case 'stick':
      // The dasher and its base paddles reuse the same strip down the first quarter of this map.
      return timber({bark:true,color:'956533',boards:11,depth:12,seed:59});
    case 'barrel':return grain+disk(64,64,52,'4a331f',10,-29,11)+disk(64,64,36,'281906',9,16,8);
    default:throw Error('Unrecognized churn part '+part);
  }
}

function basket(gold) {
  let body=fill(shade(gold,-46));
  for(let x=0;x<128;x+=16) {
    body+=rectangle(x+1,0,13,128,shade(gold,-13))+rectangle(x+2,0,3,128,shade(gold,14));
  }
  for(let i=0;i<8;i++)for(let j=0;j<8;j++) {
    const x=i*16,y=j*16;
    const reed=polygon([[0,1],[25,0],[31,3],[30,12],[3,14],[1,10]],shade(gold,-26))+
      polygon([[0,1],[25,0],[32,3],[30,9],[6,11],[2,9]],shade(gold,5))+
      polygon([[2,2],[19,1],[8,4],[7,3],[1,7]],'ffed9f',0.29)+
      polygon([[22,0],[31,2],[31,11],[23,12],[26,8]],shade(gold,-22));
    if((i+j)%2===0)body+=wrap(x-7,y+1,reed,34);
  }
  return body;
}

// The upper face, rind and cut interior of a wheel share a mask. The model removes wedges.
function cheese(rind,interior,part,soft=false,swiss=false) {
  const top=part==='top';
  const tone=top?rind:interior;
  const light=shade(tone,19),shadow=shade(tone,-24);
  let wheel=fill(rind)+polygon([[1,72],[38,76],[48,82],[86,78],[111,71],[126,57],[126,75],[86,89],
    [43,93],[1,82]],shade(rind,-16))+
    polygon([[9,87],[29,91],[36,96],[71,99],[14,96]],shade(rind,22));
  wheel+=polygon([[7,11],[39,3],[95,2],[122,19],[121,41],[103,55],[90,58],[84,66],[25,63],[4,48]],shadow)+
    polygon([[6,16],[39,3],[96,5],[122,23],[116,42],[95,54],[84,61],[29,60],[7,42]],tone)+
    polygon([[11,39],[22,18],[54,8],[73,15],[41,17],[26,26],[30,29]],light);
  if(swiss&&part==='inside') {
    for(const [x,y,r] of [[25,32,7],[49,44,10],[84,24,8],[98,49,6],[65,15,5],[85,97,8]]) {
      wheel+=disk(x,y,r,shade(tone,-40),7,-32,2);
    }
  } else if(top)wheel+=spiral(63,35,23,16,1.23,6,shade(rind,-12));
  else for(const [x,y] of [[29,77],[33,83],[78,92],[88,85],[50,103]]) {
    wheel+=disk(x,y,soft?3:2,shade(rind,-20),5,-18,1);
  }
  const rows=soft==='feta'?[[40,24,48,8],[24,32,80,8],[16,40,96,8],[8,48,112,40],[16,88,96,8],
    [24,96,80,8],[40,104,48,8]]:soft?[[40,16,48,8],[24,24,80,8],[16,32,96,8],[8,40,112,48],[16,88,96,8],
    [24,96,80,8],[40,104,48,8]]:[[40,8,48,8],[24,16,80,8],[16,24,96,8],[8,32,112,64],[16,96,96,8],
    [24,104,80,8],[32,112,64,8]];
  return within(wheel,rows);
}

function scoop() {
  const ball=fill('e4d8bb')+disk(64,58,26,'faf5db',7,12,10)+spiral(60,57,17,15,1.3,7,'e9e4cf');
  return within(ball,[[56,32,16,8],[48,40,32,8],[40,48,48,8],[32,56,64,16],[32,72,56,8],[40,80,40,8],[48,88,24,8]]);
}

function curd(phase,degree) {
  const roll=random(74);
  const milk=['fffbe6','f8ecac','e7d895'][degree];
  let body=fill(milk);
  for(let i=0;i<13;i++) {
    const x=roll()*127,y=roll()*127;
    const a=phase*2.34+i;
    const r=6+8*roll()+2*Math.sin(a);
    const clot=disk(0,0,r,shade(milk,-16),7,8,2)+disk(-1,-2,r*0.87,shade(milk,27),6,13,2);
    body+=wrap((128+x+10*Math.sin(a))%128,(128+y+7*Math.cos(a))%128,
      compose({body:clot,opacity:[0.32,0.71,1][degree]}),21);
  }
  return body;
}
module.exports={cauldron,churn,basket,cheese,scoop,curd};
