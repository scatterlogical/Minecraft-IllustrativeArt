const {rectangle,turn,shade}=require('./core.cjs');
const {strap,bolt,corners}=require('./hardware.cjs');
const {trim,compose}=require('./surface.cjs');
module.exports=function mesh({weave='diamond',color='c36b49',depth=32,pitch=5,wire=5,
  border=true,angle=0}={}) {
  const spacing=128/pitch;
  const w=Math.min(spacing*0.64,wire);
  let body='';
  const diagonal=weave==='diamond';
  const louver=weave==='vent';
  const fence=weave==='bars';
  const slats=(step,tilt,thickness,tone)=>{
    let bands='';
    for(let i=-pitch*2;i<=pitch*2+2;i++) {
      const y=(diagonal?64:0)+(i+0.5)*step-thickness/2;
      bands+=rectangle(-50,y,228,thickness,tone)+
        rectangle(-50,y,228,thickness*0.27,shade(tone,depth))+
        rectangle(-50,y+thickness*0.67,228,thickness*0.33,shade(tone,-depth));
    }
    return turn(tilt,bands);
  };
  if(louver) {
    for(let i=0;i<pitch;i++) {
      const y=(0.5+i)*spacing;
      body+=strap(-6,y-w*0.68,140,w*1.36,color,depth,0.51+0.21*Math.sin(i));
    }
  } else {
    body+=slats(diagonal?spacing/Math.SQRT2:fence?64:spacing,diagonal?45:0,w,shade(color,-12));
    body+=slats(diagonal?spacing/Math.SQRT2:spacing,diagonal?-45:90,w,color);
    if(weave==='cage') for(let i=0;i<pitch;i++) for(let j=0;j<pitch;j++) {
      body+=bolt((i+0.5)*spacing,(j+0.5)*spacing,Math.min(w,spacing*0.31),shade(color,18),4);
    }
  }
  if(border) body=compose({body,mask:'M7 7H121V121H7Z'})+
    trim({color,width:10,depth,chipping:0.15})+corners(color,4,6);
  return turn(angle,body);
};
