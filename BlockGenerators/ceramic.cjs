const {polygon,shade,turn,spiral}=require('./core.cjs');
const {fill,regular,trim}=require('./surface.cjs');
const rock=require('./rock.cjs');
module.exports=function ceramic({color='a46145',glaze='ebbd79',seed=35,pattern='clay',
  depth=10,width=4,sides=5,angle=0}={}) {
  let body=rock({color,seed,count:8,depth,rounded:0.12,gap:0.008,variation:depth,openPlanes:false});
  if(pattern==='clay') return body;
  for(let i=0;i<4;i++) {
    let part=polygon([[0,0],[64,0],[38,10],[25,24],[6,31]],shade(color,-depth));
    if(pattern==='petal') part+=polygon([[0,0],[31,13],[52,49],[16,32]],glaze)+
      polygon([[11,9],[31,17],[44,42],[30,29]],color);
    if(pattern==='knot') part+=polygon([[0,43],[32,14],[72,14],[95,39],[82,49],[64,29],[38,29],
      [19,45],[36,62],[28,73]],glaze)+polygon([[0,50],[25,73],[14,82],[0,67]],shade(glaze,-depth));
    if(pattern==='star') part+=polygon([[0,0],[37,7],[53,35],[38,28],[26,15],[9,21],[8,49]],glaze);
    body+=turn(i*90,part);
  }
  if(pattern==='curl') body+=spiral(54,68,71,68,2,9,glaze,4.5);
  if(pattern==='star'||pattern==='petal') body+=polygon(regular(64,64,34,sides),glaze)+
    polygon(regular(64,64,22,sides),color)+polygon(regular(64,64,13,sides),shade(glaze,23));
  return turn(angle,body+trim({color,width,seed,depth,chipping:0.1}));
};
