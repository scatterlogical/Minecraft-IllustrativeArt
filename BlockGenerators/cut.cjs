const {shade,polygon,bevel,rectangle,turn}=require('./core.cjs');
const {trim,regular,fill}=require('./surface.cjs');
const rock=require('./rock.cjs');
module.exports=function cut({seed=23,color='aba7a4',depth=15,width=11,chipping=0.31,
  finish='polished',bands=5,sides=5}={}) {
  let body=rock({seed,color,depth:depth*0.61});
  if(finish==='pillar') {
    body=fill(color);
    for(let i=0;i<bands;i++) {
      const w=128/bands,x=i*w;
      body+=rectangle(x,0,w*0.15,128,shade(color,depth))+rectangle(x+w*0.62,0,w*0.38,128,shade(color,-depth));
      body+=polygon([[x+w*0.2,0],[x+w*0.58,38],[x+w*0.36,88],[x+w*0.2,128],[x+w*0.12,66]],shade(color,depth*0.57));
    }
    return body;
  }
  if(finish==='seal') {
    for(let i=0;i<bands;i++) body+=polygon(regular(64,64,77-i*63/bands,sides,i*0.04),
      shade(color,(i%2?-1:1)*depth));
  }
  if(finish==='coffer') {
    for(let i=0;i<4;i++) body+=bevel(i*12,i*12,128-24*i,128-24*i,13-i*2,7,shade(color,-i*7),i%2?-depth:depth);
    body+=polygon(regular(64,64,15,sides),shade(color,-depth*2));
  }
  return body+trim({seed,color,width,depth,chipping,recess:finish==='coffer'});
};
