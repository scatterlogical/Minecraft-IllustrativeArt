// Single chest and book models have world-up Y. On the wrapped sides the bottom row comes first.
'use strict';
const {rectangle,polygon,bevel,shade,move,group,spiral}=require('../core.cjs');
const {bolt,disk}=require('../hardware.cjs');
const {atlas,slab}=require('./monument.cjs');
const {prism,within}=require('./flux.cjs');
const timber=require('../timber.cjs');

function plate(w,h,tone,trim,boards=0) {
  const r=Math.min(w,h,112)/8;
  let body=slab(w,h,trim,24,3)+bevel(7,7,w-14,h-14,r,4,shade(tone,-44),-18);
  if(boards) {
    const planks=timber({color:tone,seed:16,boards,grain:2,depth:16,groove:4});
    const scale='scale('+(w-24)/128+' '+(h-24)/128+')';
    body+=move(12,12,group(scale,within(planks,[[0,0,128,128]])));
  } else {
    body+=bevel(12,12,w-24,h-24,r,4,tone);
    if(h>48) {
      body+=polygon([[17,0.49*h],[w*0.37,17],[w*0.48,17],[18,h*0.66]],shade(tone,19))+
        polygon([[w*0.69,h-17],[w-17,0.33*h],[w-17,0.45*h],[w*0.8,h-17]],shade(tone,10));
    }
  }
  for(const x of [0,w-19])for(const y of [0,h-19]) {
    body+=bevel(x,y,19,19,3,3,trim)+bolt(x+9.5,y+9.5,4.6,shade(trim,8));
  }
  return body;
}

function chest({caseTone,trim,latch,interior,top=caseTone,boards=0,scale=1,signature=()=>''}) {
  const {box,finish}=atlas(64);
  const floor=(w,h)=>slab(w,h,trim)+bevel(9,9,w-18,h-18,3,6,shade(interior,-26),-21)+
    bevel(17,17,w-34,h-34,6,3,interior,-30);
  const side=(w,h,face,lid)=>{
    let cover=plate(w,h,caseTone,trim,boards?(lid?Math.max(1,boards/2):boards):0);
    if(face===5) {
      cover+=bevel(w/2-17,lid?0:h-26,34,26,5,4,trim);
      if(!lid)cover+=bevel(w/2-5,h-21,10,17,2,2,shade(trim,-42),-20);
    }
    if(face===3)for(const x of [20,w-40])cover+=bevel(x,lid?0:h-16,20,16,3,3,trim);
    return cover+signature(w,h,face,lid);
  };
  box(0,0,2,4,1,(w,h,i)=>{
    if(i<2)return slab(w,h,latch,18,2);
    let clasp=slab(w,h,latch,32,2);
    if(i===5)clasp+=disk(8,17,5,shade(latch,-65),7,-31,1)+rectangle(6,7,4,8,shade(latch,-72));
    return clasp;
  });
  box(0,0,14,5,14,(w,h,i)=>i===0?floor(w,h):i===1?
    plate(w,h,top,trim,boards)+signature(w,h,i,true):side(w,h,i,true));
  box(0,19,14,10,14,(w,h,i)=>i===0?plate(w,h,caseTone,trim,boards):
    i===1?floor(w,h):side(w,h,i,false));
  const output=finish();
  if(scale===1)return output;
  return {w:output.w*scale,h:output.h*scale,body:group('scale('+scale+')',output.body)};
}

function book(cover,trim,paper,ink) {
  let body=rectangle(0,0,512,256,shade(cover,-42));
  for(const x of [0,48,96,144]) {
    body+=move(x,0,slab(48,80,cover,21,4)+bevel(5,5,38,70,4,2,shade(cover,-21),-20));
    const left=x===0||x===144;
    if(left)body+=move(x+4,2,prism(20,37,15,trim,5));
    for(const y of [0,68])body+=bevel(x+(left?0:36),y,12,12,3,2,trim);
  }
  body+=move(192,0,slab(16,80,shade(cover,21),20,3))+move(208,0,slab(16,80,shade(cover,5),20,3));
  for(const x of [0,96]) {
    body+=move(x,80,slab(96,72,shade(paper,-26),18,3));
    for(let y=82;y<151;y+=4)body+=rectangle(x,y,96,1,shade(paper,8));
  }
  for(const x of [8,48,104,144,192,232]) {
    let page=slab(40,64,paper,17,2);
    for(let i=0;i<7;i++) {
      const y=7+i*7;
      if(i===2&&x%3===0) {
        page+=spiral(20,y+7,12,9,1.8,5,ink);
        i+=2;
        continue;
      }
      for(let k=5;k<34;k+=6) {
        const lean=(i*3+k+Math.floor(x/7))%5;
        if(lean===2)continue;
        const marks=[
          [[0,0],[2,3],[4,1],[3,4],[1,4]],
          [[2,-1],[4,2],[1,1],[1,5],[0,0]],
          [],
          [[0,4],[0,1],[4,0],[4,2],[1,2],[2,5]],
          [[0,1],[2,0],[3,1],[3,3],[5,4],[1,5],[2,2]]
        ];
        page+=move(k,y,polygon(marks[lean],ink));
      }
    }
    body+=move(x,x<192?88:80,group('rotate(180 20 32)',page));
  }
  return {w:512,h:256,body};
}
module.exports={chest,plate,book};
