'use strict';
const wiring=require('./winding.cjs');

function tesla(ctx,old) {
  const {slot,box,mount,cover,frame,stator,iron,coil,brass,copper,group,tube,bolt}=wiring(ctx);
  const tone=old?'9f723a':brass;
  const spindle=slot(18,2,12,12,stator(5.33,copper));
  const socket=frame(32,16,16,16,tone)+mount(35,19,10,10,brass,-28);
  function bore(x,y,start,size,art) {
    const outer='M'+8*x+' '+8*y+'h'+8*size+'v'+8*size+'h-'+8*size+'Z';
    const inner='M'+8*(x+(size-4)/2)+' '+8*start+'h32v32h-32Z';
    return ctx.use('surface').compose({body:art,mask:outer+inner});
  }
  const surface=old?socket+mount(38,22,4,4,iron):bore(32,16,22,16,socket);
  let body=box(0,0,16,4,copper)+group('translate(96 0) rotate(90)',coil(0,0,4,12,9))+
    tube(96,0,32,32,copper,44)+bore(18,2,6,12,spindle)+slot(32,0,16,16,cover(tone))+
    mount(1,20,14,2,tone)+frame(0,22,16,10,tone)+mount(3,24,10,6,brass,-19)+surface+
    mount(28,18,4,4,iron)+tube(224,176,32,80,iron,26);
  for(const x of [1.7,14.3])body+=bolt(8*x,216,7,brass);
  return {w:512,body};
}

// Different crops of this field are mapped to each side of the charged head.
// Forks must stay visible even in the shortest 6-high window.
function arcs(ctx,old) {
  const {polygon,random,move,group,clip}=wiring(ctx);
  const side=old?256:128;
  let body='';
  for(let step=0;step<8;step++) {
    const pick=random(7137+step*217);
    function channel(points,thickness) {
      const stroke=(w,color)=>{
        const a=[],b=[];
        for(const [i,[x,y]]of points.entries()) {
          const near=points[Math.max(0,i-1)],far=points[Math.min(points.length-1,i+1)];
          const dx=far[0]-near[0],dy=far[1]-near[1],r=i===points.length-1?0:w/Math.hypot(dx,dy);
          a.push([x+dy*r,y-dx*r]);
          b.push([x-dy*r,y+dx*r]);
        }
        return polygon(a.concat(b.reverse()),color);
      };
      return stroke(thickness,old?'cbd8ff':'d49ffa')+stroke(thickness*0.53,'ffffff');
    }
    let arc='';
    for(const start of [19+pick()*12,61+pick()*9,97+pick()*9]) {
      const points=Array.from({length:11},(_,i)=>[start+pick()*34-17,5+i*11.7+pick()*8-4]);
      arc+=channel(points,4.6);
      for(const i of [1,4,7].map(n=>n+Math.floor(pick()*3))) {
        const [x,y]=points[i],sign=x<64?1:-1;
        const reach=13+pick()*22,dy=y>85?-1:y<35?1:pick()>0.5?1:-1;
        arc+=channel([[x,y],[x+12*sign,y+dy*9],[x+9*sign,y+dy*3],[x+reach*sign,y+dy*(10+pick()*10)]],2.5);
      }
    }
    body+=move(0,step*side,clip(0,0,side,side,old?group('scale(2)',arc):arc));
  }
  return {w:side,h:8*side,body,mcmeta:{animation:{frametime:2}}};
}

module.exports=add=>{
  for(const old of [true,false]) {
    add('tesla_coil/tesla_coil'+(old?'_old':''),ctx=>tesla(ctx,old),'cutout');
    add('tesla_coil/lightning'+(old?'':'_new'),ctx=>arcs(ctx,old),'cutout');
  }
};
