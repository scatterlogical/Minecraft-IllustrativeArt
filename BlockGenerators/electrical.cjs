const {polygon,bevel,shade,turn}=require('./core.cjs');
const {tube,bolt,strap,corners}=require('./hardware.cjs');
const {signal,damage}=require('./assembly.cjs');
const rock=require('./rock.cjs');
module.exports=function electrical({circuit='relay',mode='powered',color='a19c97',trim='605956',
  accent='d7261b',depth=25,seed=71,windings=7}={}) {
  const on=mode==='powered',live=on?accent:shade(accent,-99);
  let body=rock({color,depth:depth*0.5,seed})+corners(trim,4,9);
  function trace(points) {
    for(const [w,tint] of [[10,shade(color,-depth)],[6,trim],[2,live]]) {
      body+='<polyline fill="none" stroke="#'+tint+'" stroke-width="'+w+'" stroke-linejoin="bevel" points="'+
        points.map(p=>p.join(',')).join(' ')+'"/>';
    }
  }
  if(circuit==='relay') {
    body+=bevel(44,9,40,110,7,6,trim,-depth);
    for(let i=0;i<2;i++) body+=turn(180*i,bevel(-5,52,47,24,2,4,trim,-depth)+
      signal(27,28,13,trim,accent,on,depth)+signal(31,91,8,trim,accent,on,depth)+
      signal(40,109,5,trim,accent,on,depth));
  } else if(circuit==='coil') {
    body+=tube(45,9,38,110,trim,depth);
    for(let i=0;i<windings;i++) {
      const y=26+i*75/windings;
      body+=strap(25,y,78,76/windings,'b96743',depth,0.5+Math.sin(i)*0.21);
    }
    for(const y of [18,110]) body+=strap(18,y-7,92,14,trim,depth)+signal(64,y,7,color,accent,on,depth);
  } else if(circuit==='board') {
    for(let i=0;i<4;i++) {
      const rotate=([x,y])=>i===0?[x,y]:i===1?[128-y,x]:i===2?[128-x,128-y]:[y,128-x];
      trace([[12,39],[23,39],[39,55],[53,55]].map(rotate));
      trace([[26,18],[47,18],[59,30],[59,46]].map(rotate));
      body+=turn(i*90,signal(12,39,8,trim,accent,on,depth)+bolt(26,18,6,trim));
    }
    body+=bevel(43,43,42,42,5,5,trim,depth)+signal(64,64,14,color,accent,on,depth);
  } else if(circuit==='bank') {
    for(let i=0;i<3;i++) {
      const x=15+i*35;
      body+=tube(x,21,27,84,trim,depth)+strap(x-2,29,31,9,color,depth)+strap(x-2,88,31,9,color,depth)+
        signal(x+13,59,9,color,accent,on,depth);
    }
    for(const y of [12,103]) body+=strap(12,y,104,13,'ad6139',depth);
  } else if(circuit==='solar') {
    body+=bevel(4,4,120,120,1,7,trim,-depth);
    for(let i=0;i<5;i++) for(let j=0;j<4;j++) {
      const x=12+21*i,y=12+26*j;
      body+=bevel(x,y,19,23,1,3,on?accent:color,depth)+
        polygon([[x+3,y+3],[x+16,y+3],[x+3,y+16]],'ffffff',0.27);
    }
  } else {
    for(let i=0;i<2;i++) body+=turn(180*i,strap(11,15,106,35,trim,depth)+
      bolt(29,32,11,color)+bolt(98,32,11,color)+signal(64,32,13,color,accent,on,depth));
    trace([[29,44],[29,84]]);
    trace([[98,44],[98,84]]);
  }
  return body+(mode==='damaged'?damage(seed,trim,depth):'');
};
