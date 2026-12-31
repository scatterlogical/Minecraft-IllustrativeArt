const {polygon,shade,random,group,move,bevel,wrap}=require('./core.cjs');
const {regular,fill}=require('./surface.cjs');
const frame=require('./frame.cjs');
module.exports=function crystal({seed=37,color='8056ba',glint='fce1ff',habit='cluster',
  count=3,spread=34,height=108,bands=4}={}) {
  const roll=random(seed);
  if(habit==='jewel') {
    const base=fill('422f1c')+bevel(15,15,98,98,16,12,color,53)+polygon([[26,27],[100,27],[34,37],[27,94]],glint,0.73);
    return frame({fill:base,plates:26,width:16,trim:'827a5e',color:'644225'});
  }
  if(habit==='matrix') {
    let body=fill(color);
    const w=128/bands;
    for(let i=0;i<bands;i++) for(let j=0;j<bands;j++) {
      const x=w*(0.15+roll()*0.68),y=w*(0.15+roll()*0.68);
      const p=[[0,0],[w,0],[w,w],[0,w]];
      let plane='';
      for(let k=0;k<4;k++) plane+=polygon([p[k],p[(k+1)%4],[x,y]],shade(color,roll()*40-20-k*6));
      if(roll()<0.5) plane+=polygon([[0,w],[x,y],[w,w]],glint,0.36+roll()*0.61)+
        polygon([[x,y],[x+2,w-2],[w,w],[x+3,w+9],[x-1,w],[0,w],[x-2,w-2]],glint,0.64);
      body+=wrap(i*w,j*w,plane);
    }
    return body;
  }
  let body='';
  const order=Array.from({length:count},(_,i)=>i-(count-1)/2).sort((a,b)=>Math.abs(b)-Math.abs(a));
  for(const index of order) {
    const t=index/Math.max(1,(count-1)/2);
    const h=height*(1-0.36*Math.abs(t)-roll()*0.08);
    const r=Math.min(26,h*0.26);
    const y=-h+r;
    const tone=shade(color,roll()*18-9);
    const tip=polygon([[-r,y],[0,-h],[r,y],[r*0.7,-6],[0,13],[-r*0.8,-3]],shade(tone,-44))+
      polygon([[-r+2,y],[0,-h+2],[r-2,y],[r*0.58,-6],[0,10],[-r*0.72,-4]],tone)+
      polygon([[-r,y],[0,-h],[-r*0.49,y+5],[0,11]],shade(tone,-26))+
      polygon([[0,-h],[r*0.57,y],[-r*0.49,y+5]],glint)+
      polygon([[r*0.57,y],[r,y],[0,11]],shade(tone,34))+
      polygon([[-r*0.49,y+5],[r*0.57,y],[-r*0.37,y+8],[0,-9]],glint,0.57);
    body+=move(64+t*12,120,group('rotate('+(t*spread+roll()*5-2.5)+')',tip));
  }
  return body;
};
