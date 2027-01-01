const {random,polygon,shade,move,group,wrap,rectangle}=require('./core.cjs');
const {regular,tau}=require('./surface.cjs');
function blade(x,y,length,width,lean,color,depth) {
  const tip=[lean,-length];
  const elbow=[0.11*lean+Math.sin(x+length)*width*(length>45?1.34:0.62),-length*0.55];
  const left=[elbow[0]-width,elbow[1]],right=[elbow[0]+width*0.74,elbow[1]+length*0.15];
  const points=[[-width*0.38,0],left,tip,right,[width*0.38,0]];
  return move(x,y,polygon(points,shade(color,-depth*1.6))+
    polygon([[0,-2],[left[0]+1,left[1]],tip,elbow],shade(color,depth))+
    polygon([[0,-2],elbow,tip,[right[0]-1,right[1]]],color));
}
module.exports=function vegetation({plant='flower',color='497729',bloom='b52319',heart='4d150f',
  seed=34,stage=7,petals=7,density=8,depth=26,bend=0.72}={}) {
  const roll=random(seed),growth=stage/7;
  let body='';
  if(plant==='vine') {
    for(let i=0;i<density;i++) {
      const phase=roll()*tau;
      const x=t=>11*bend*Math.sin(t*tau*2+phase)+7*bend*Math.sin(t*tau-phase);
      const edge=d=>Array.from({length:33},(_,j)=>[x(j/32)+d,j*4]);
      let strand='';
      for(const [w,tone] of [[7,-1],[5,0],[2,0.7]]) {
        strand+=polygon(edge(-w).concat(edge(w*0.8).reverse()),shade(color,tone*depth));
      }
      for(let j=0;j<5;j++) {
        const t=roll();
        const length=14+roll()*16;
        if(j<Math.floor(5*growth)) strand+=blade(x(t),128*t,length,7,(j%2?-1:1)*20,color,depth);
      }
      body+=wrap((i+0.5)*128/density,0,strand,170);
    }
  } else if(plant==='flower') {
    const y=108-growth*74,x=64+8*bend*Math.sin(seed);
    const middle=64+9*bend;
    body+=polygon([[60,128],[middle-4,(y+128)/2],[x-3,y],[x+3,y],[middle+3,(y+128)/2],[67,128]],
      shade(color,-depth*1.6))+polygon([[63,128],[middle,(y+128)/2],[x,y],[middle+2,(y+128)/2],[65,128]],color);
    for(let i=0;i<3;i++) body+=blade(i===2?middle:64,126-i*growth*18,13+growth*14,7,
      (i%2?1:-1)*(13+growth*13),color,depth);
    if(stage>=4) {
      const scale=0.26+0.74*(stage-4)/3;
      let head='';
      for(let i=0;i<petals;i++) {
        const w=74/petals,h=22+roll()*8;
        const tip=[-w*0.34,-h],left=[-w*1.12,-h*0.69],right=[w,-h*0.8];
        const tone=shade(bloom,(roll()-0.5)*depth-Math.max(0,-Math.cos(i*tau/petals))*depth*0.85);
        head+=group('rotate('+(i*360/petals+roll()*7)+')',
          polygon([[0,3],left,tip,right,[w*0.9,-h*0.41]],shade(tone,-depth*1.45))+
          polygon([[0,1],[left[0]+1,left[1]],tip,[w-1,right[1]]],tone)+
          polygon([[0,0],tip,[w-1,right[1]]],shade(tone,depth*0.84)));
      }
      body+=move(x,y,group('scale('+scale+' '+(scale*(petals<9?0.81:1))+')',head+
        polygon(regular(0,0,8,5),shade(heart,-depth))+
        polygon(regular(0,-1,6,5),heart)+polygon([[-5,-3],[0,-7],[5,-2],[1,-1]],shade(heart,depth))));
    } else body+=blade(x,y+5,16,7,0,color,depth);
  } else for(let i=0;i<density;i++) {
    const x=(i+0.2+roll()*0.6)*128/density;
    const h=(0.66+roll()*0.34)*(15+growth*101);
    const tone=shade(color,(roll()-0.5)*depth*1.8);
    if(plant==='grass') body+=wrap(x,128,blade(0,0,h,4+roll()*4,(roll()-0.5)*53*bend,tone,depth),133);
    else {
      const y=128-h;
      const grain=random(seed+137*i);
      let stalk=rectangle(-2,y+6,4,h-6,tone)+rectangle(-2,y+6,1.4,h-6,shade(tone,depth));
      if(stage<4) {
        const length=Math.min(h,10+stage*5);
        stalk+=rectangle(-4,y+3,8,length-4,shade(tone,-depth))+
          rectangle(-3,y+2,6,length-4,tone)+rectangle(-2,y+3,2,length-6,shade(tone,depth));
      }
      else for(let j=0;j<stage-1;j++) for(const sign of [-1,1]) {
        stalk+=blade(0,y+13+j*5+sign,12,3.8,sign*(4+grain()*6),stage<6?tone:bloom,depth);
      }
      body+=wrap(x,0,stalk,144);
    }
  }
  return body;
};
