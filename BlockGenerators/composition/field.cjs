'use strict';
const {polygon,rectangle,move,wrap,group,shade}=require('../core.cjs');
const {compose}=require('../surface.cjs');

// On the lower face the quads exchange U and V, but the renderer keeps its x/z selection.
// Keep both pairs of borders interchangeable for all four tiles, including the transposed pair.
function mist(index,phase,still=false) {
  const wave=phase*Math.PI*2;
  const ground=still?'b9cecd':'d4d4d4';
  let body=rectangle(0,0,128,128,ground,still?0.49:0.306);
  for(let i=0;i<4;i++) {
    const x=64+(i%2?30:-30)+8*Math.sin(wave+i*2);
    const y=64+(i>1?31:-31)+6*Math.cos(wave+i*1.65);
    const rotation=wave+i*2.56;
    const rim=Array.from({length:9},(_,n)=>{
      const a=n*2*Math.PI/9+0.13*Math.cos(2*n+rotation);
      const size=1+0.14*Math.sin(n+rotation);
      return [Math.cos(a)*size,Math.sin(a)*size];
    });
    // A corona has two offset planes. The dark tips flatten into the silver haze as it moves.
    const points=radius=>rim.map(([u,v])=>[u*radius,v*radius]);
    const cloud=polygon(points(42),'ffffff',0.07)+polygon(points(27),shade(ground,-19),0.084)+
      polygon([points(27)[6],...points(38).slice(6),...points(38).slice(0,2),points(29)[1],[-5,-18]],
        'ffffff',0.083);
    body+=wrap(x,y,group('rotate('+(rotation*180/Math.PI)+')',cloud),56);
  }
  const turn=90*index+360*phase;
  const aurora=polygon([[-51,2],[-10,-5],[13,-39],[8,-6],[41,-20],[-6,20],[-23,34],[-13,12]],
    'ffffff',0.098)+polygon([[-15,-34],[6,-20],[9,-7],[18,11],[41,15],[14,17],[-2,-3]],'fffffe',0.075);
  return body+move(64,64,group('rotate('+turn+')',aurora));
}

function rain(index,phase) {
  const height=phase*128;
  let body='';
  for(let i=0;i<2;i++) {
    const x=20+i*64;
    const skew=i*14-8;
    const z=(i*48+height)%128;
    const left=[[0,-64],[-10,-49],[skew-6,-27],[9,-8],[6,17],[-14,31],[-12,52],[0,64]];
    const right=left.map(([u,v],j)=>[u+[25,19,26,18,23,21,15,25][j],v]);
    const stripe=polygon([...left,...right.reverse()],'ffffff',0.902)+
      polygon([[-12,31],[-4,24],[-4,47],[0,61],[-8,50]],'ffffff',0.48);
    for(const d of [-128,0,128])body+=move(x,z+d,stripe);
  }
  // A short offshoot travels down the channel. Fade it before it crosses the selector boundary.
  const t=(phase+index/4)%1;
  const drop=polygon([[0,-21],[8,1],[2,14],[-4,6]],'ffffff',0.94*Math.sin(Math.PI*t));
  const detail=move(65+5*Math.sin(Math.PI*index/2),25+t*84,drop);
  return compose({body:body+detail,opacity:85/255});
}
module.exports={mist,rain};
