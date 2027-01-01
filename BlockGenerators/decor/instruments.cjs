'use strict';
const {rectangle,polygon,move,turn,group,shade,bevel}=require('../core.cjs');
const {disk,bolt,strap}=require('../hardware.cjs');
const {fill,regular}=require('../surface.cjs');
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const radial=(n,art)=>repeat(n,i=>turn(360*i/n,art));
const scale=(s,art,x=64,y=64)=>group('translate('+x+' '+y+') scale('+s+') translate(-64 -64)',art);
const pane=(x,y,w,h,c,l=5,depth=28)=>rectangle(x,y,w,h,shade(c,-38))+
  bevel(x,y,w,h,l*1.2,l,c,depth);
const sheen=(c='fff9e8',opacity=.15)=>polygon([[0,79],[79,0],[108,0],[0,108]],c,opacity)+
  polygon([[32,128],[128,32],[128,41],[41,128]],c,opacity);
const plate=(c,lip=7)=>pane(0,0,128,128,c,lip)+sheen();
const frame=(c,w=10)=>radial(4,strap(0,0,128,w,c,31));
const band=(c,w=11)=>rectangle(0,0,128,w,shade(c,-42))+
  rectangle(0,0,128,w-3,c)+rectangle(0,0,128,2,shade(c,31));
const inset=(c,size=92)=>pane(64-size/2,64-size/2,size,size,c,6,-31);
const eye=(c,x=64,y=64,r=23)=>disk(x,y,r,shade(c,-46),8,-32,r*.2)+disk(x,y,r*.76,c,8,35)+
  polygon([[x-.52*r,y-.11*r],[x-.28*r,y-.51*r],[x+.26*r,y-.48*r],[x-.19*r,y-.18*r]],'fff8eb',.63);
const power=(c)=>polygon([[66,19],[30,71],[57,68],[51,111],[99,48],[69,52],[82,19]],shade(c,-34))+
  polygon([[67,23],[38,66],[62,62],[57,97],[91,53],[63,58],[76,22]],c)+
  polygon([[62,62],[57,97],[68,72],[88,55]],shade(c,25));
const cross=(c,r=48,w=12)=>radial(4,pane(64-w,64-r,w*2,r,w>8?c:shade(c,10),Math.min(w*.5,4)))+
  disk(64,64,w*1.35,c,8);
function rainbow(phase) {
  const hues=['ee3840','ff9741','f5d74b','64b756','4dacd8','5d60bb','a940b5'];
  const pitch=128/7;
  return fill(hues[phase%7])+repeat(14,i=>{
    const start=i*pitch,end=start+pitch+3;
    return polygon([[start,0],[end,0],[end-128,128],[start-128,128]],hues[(i+phase)%7]);
  });
}
function sevenSegment(n,x,y,w,h,c) {
  const map=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
  const t=Math.min(w*.21,h*.134);
  const led=(x,y,w,h)=>bevel(x,y,w,h,t*.36,t*.2,c,38);
  const digits=String(n).split('');
  const pitch=w/digits.length;
  return move(x,y,repeat(digits.length,i=>{
    const strokes=map[digits[i]],right=pitch-1.5*t;
    const rows={a:[t,0,pitch-2*t,t],g:[t,(h-t)/2,pitch-2*t,t],d:[t,h-t,pitch-2*t,t],
      b:[right,t*.67,t,h/2-t],c:[right,h/2+.25*t,t,h/2-t],e:[.5*t,h/2+.25*t,t,h/2-t],f:[.5*t,.67*t,t,h/2-t]};
    return move(i*pitch,0,Array.from(strokes,s=>led(...rows[s])).join(''));
  }));
}
function star(c,r=44) {
  const points=regular(64,64,r,10).map(([x,y],i)=>i%2?[64+(x-64)*.42,64+(y-64)*.42]:[x,y]);
  return polygon(points,shade(c,-45))+scale(.8,polygon(points,c))+bolt(64,64,r*.21,shade(c,20));
}
module.exports={repeat,radial,scale,pane,sheen,plate,frame,band,inset,eye,power,cross,rainbow,sevenSegment,star};
