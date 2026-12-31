const {turn,rectangle,shade,polygon,bevel}=require('./core.cjs');
const {strap,bolt,tube}=require('./hardware.cjs');
module.exports=function structure({member='truss',color='71655a',trim='b89d6a',depth=30,
  span=20,rungs=4,angle=0}={}) {
  const s=span;
  let body='';
  if(member==='girder') {
    body=rectangle(0,0,128,128,shade(color,-21))+
      polygon([[0,0],[100,0],[0,109]],'ffffff',0.07);
  }
  if(['truss','cross','girder'].includes(member)) {
    for(const a of member==='truss'?[45]:[45,-45]) {
      body+=turn(a,strap(-32,64-s*0.39,192,s*0.78,color,depth));
    }
    if(member!=='truss') body+=bolt(64,64,s*0.51,trim);
  }
  if(member==='beam') body+=rectangle(s,0,128-2*s,128,shade(color,-30))+
    bevel(s+5,-8,118-2*s,144,0,5,color,depth);
  const ladder=member==='ladder',scaffold=member==='scaffold';
  const inset=ladder?13:0;
  for(let i=0;i<2;i++) {
    body+=turn(i*180,tube(inset,-1,s,130,color,depth));
    if(!ladder&&!scaffold&&!['beam','girder'].includes(member)) {
      body+=turn(i*180,strap(s-3,0,134-2*s,s,color,depth));
    }
  }
  if(ladder||scaffold) for(let i=0;i<rungs;i++) {
    const y=(i+0.5)*128/rungs;
    const h=Math.min(0.69*s,82/rungs);
    body+=strap(inset-3,y-h/2,134-2*inset,h,trim,depth,0.37+0.15*Math.sin(i*4));
    if(scaffold) for(const x of [0,128-s]) body+=bevel(x,y-h*0.6,s,h*1.2,2,3,color,depth);
  }
  if(!ladder&&!scaffold) for(let i=0;i<4;i++) body+=turn(i*90,bolt(s/2,s/2,s*0.32,trim));
  return turn(angle,body);
};
