const {move,shade,turn,polygon,wrap,bevel}=require('./core.cjs');
const {fill}=require('./surface.cjs');
const {tube,bolt,strap}=require('./hardware.cjs');
const {damage}=require('./assembly.cjs');
module.exports=function industrial({finishType='belt',color='433e40',trim='827e73',accent='d8a13a',
  depth=25,density=4,angle=0,phase=0,seed=82,damaged=false}={}) {
  const pitch=128/density;
  let body=fill(color);
  if(finishType==='hazard') {
    for(let i=-density;i<density;i++) {
      const x=i*pitch;
      body+=polygon([[x,128],[x+pitch/2,128],[x+128+pitch/2,0],[x+128,0]],accent);
    }
    for(let i=0;i<2;i++) body+=turn(i*180,strap(-6,0,140,15,trim,depth)+
      bolt(14,7,5,color)+bolt(114,7,5,color));
  } else if(finishType==='ribs') {
    for(let i=0;i<density;i++) body+=tube(i*pitch,0,pitch,128,color,depth);
  } else if(finishType==='lagging') {
    for(let i=0;i<density;i++) body+=turn(90,tube(i*pitch,0,pitch,128,color,depth));
    for(const x of [13,98]) body+=bevel(x,-6,17,140,2,4,trim,depth)+bolt(x+8,64,6,accent);
  } else if(finishType==='rubber') {
    for(let i=0;i<density;i++) for(let j=0;j<density;j++) {
      const w=pitch*0.44;
      const tread=polygon([[-w,0],[0,-w],[w,0],[0,w]],shade(color,-depth))+
        polygon([[-w,0],[0,-w],[w,0],[0,w*0.51]],shade(color,depth*0.61))+
        polygon([[-w*0.71,0],[0,-w*0.63],[w*0.64,0],[0,w*0.59]],color);
      body+=wrap(i*pitch,j*pitch,tread,pitch);
    }
  } else {
    for(let i=0;i<density;i++) {
      const y=(i+phase%1)*pitch;
      if(finishType==='rollers') {
        const roller=turn(90,tube(64-pitch/2,11,pitch,106,color,depth));
        body+=wrap(0,y,move(0,-64,roller),140);
      }
      else {
        const tooth=[[13,0],[64,-pitch*0.45],[115,0],[115,pitch*0.38],[64,-pitch*0.04],[13,pitch*0.38]];
        body+=wrap(0,y,polygon(tooth,shade(color,-depth))+
          polygon(tooth.map(([x,v])=>[x,v-3]),shade(color,depth*0.6))+
          polygon([[39,0],[64,-pitch*0.25],[89,0],[64,pitch*0.14]],accent),140);
      }
    }
    for(let i=0;i<2;i++) body+=turn(i*180,tube(0,0,16,128,trim,depth)+
      bolt(8,21,5,color)+bolt(8,99,5,color));
  }
  return turn(angle,body+(damaged?damage(seed,color,depth):''));
};
