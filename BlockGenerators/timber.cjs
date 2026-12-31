const {random,shade,rectangle,polygon,turn,wrap,move,spiral,octagon}=require('./core.cjs');

// Every ridge uses the same two boundaries as its neighbours. The endpoints coincide at the wrap.
function trunk(roll,color,boards,depth,bend,grain) {
  const count=Math.max(4,boards);
  const width=128/count;
  const phase=roll()*6;
  const divisions=Array.from({length:count},(_,i)=>{
    const shift=roll()*6.28;
    const offset=(i+roll()*0.36)*width;
    return Array.from({length:17},(_,k)=>{
      const t=k*Math.PI/8;
      const wave=0.14*Math.sin(phase+t)+0.32*Math.cos(shift+t)+0.08*Math.sin(t*2+shift);
      return offset+width*bend*wave;
    });
  });
  let body=rectangle(0,0,128,128,shade(color,-depth*1.4));
  for(let i=0;i<count;i++) {
    const a=divisions[i],b=divisions[(i+1)%count];
    const face=shade(color,depth*(roll()-0.6+0.99*Math.cos(phase+i*6.28/count)));
    const point=(k,fraction)=>{
      const j=(k+16)%16;
      return [8*k,a[j]+fraction*(b[j]+(i===count-1?128:0)-a[j])];
    };
    const band=(left,right,tone)=>{
      const side=fn=>a.map((_,k)=>point(k,fn(k%16)));
      return polygon(side(left).concat(side(right).reverse()),tone);
    };
    const pinch=roll()*6;
    const lip=k=>0.12+0.095*Math.sin(pinch+k*Math.PI/8);
    let ridge=band(()=>0,()=>1,face);
    ridge+=band(()=>0,lip,shade(face,-depth*0.95));
    ridge+=band(lip,k=>lip(k)+0.14+0.12*Math.cos(pinch-k*Math.PI/8),shade(face,depth*0.66));
    ridge+=band(k=>0.83+0.15*Math.sin(pinch+k*Math.PI/4),()=>1,shade(face,-depth*0.62));
    for(let j=0;j<grain;j++) {
      const k=1+Math.floor(roll()*9);
      const side=roll()>0.5;
      const p=(n,f)=>point(k+n,side?1-f:f);
      ridge+=polygon([p(0,0),p(2,0.32),p(5,0.52),p(2,0.16),p(3,0)],shade(face,-depth*0.89));
      ridge+=polygon([p(2,0.32),p(5,0.52),p(3,0.33)],shade(face,depth*0.68));
    }
    body+=wrap(0,0,ridge,180);
  }
  return body;
}

// The radial pitch changes along the curl. Both boundaries share one distorted coordinate field.
function endFace(roll,color,depth,bend,turns) {
  roll();
  const phase=roll()*Math.PI*2;
  const lean=0.08+roll()*0.21;
  const warp=roll()*6.28;
  const cx=58+roll()*11,cy=58+roll()*10;
  const rim='M 24 8 Q 8 8 8 24 L 8 104 Q 8 120 24 120 L 104 120 Q 120 120 120 104 '+
    'L 120 24 Q 120 8 104 8 Z';
  const point=(t,side)=>{
    const a=phase+t*2*Math.PI*turns;
    const drift=bend*(Math.sin(a*1.43+phase)*1.3+Math.cos(a*2.36)*0.65);
    const width=(0.34+0.1*Math.sin(a*1.51)+0.06*Math.cos(a*0.8))*92/turns;
    const radius=2+t*90+(drift+side*width)*Math.min(1,0.24+t*14);
    const x=radius*Math.cos(a),y=radius*Math.sin(a);
    return [cx+x+bend*(-lean*y+3*Math.sin(y/21+warp)),cy+y*1.06+bend*2.4*Math.sin(x/20+warp)];
  };
  function ribbon(offset,shadeColor) {
    const outside=[],inside=[];
    for(let k=0;k<=320;k++) {
      const t=k/320;
      outside.push(point(t,offset+0.39));
      inside.push(point(t,offset-0.48));
    }
    return polygon(outside.concat(inside.reverse()),shadeColor);
  }
  const shadow=move(5,5,ribbon(0,shade(color,-depth*0.84)));
  const wood=rectangle(0,0,128,128,color)+shadow+ribbon(0,shade(color,depth));
  let border='<path fill-rule="evenodd" fill="#'+shade(color,-depth*4.3)+'" d="M0 0H128V128H0Z '+rim+'"/>';
  for(let i=0;i<4;i++) {
    let cuts='';
    for(let j=0;j<5;j++) {
      const x=11+25*j+roll()*6;
      const h=4+roll()*4;
      cuts+=polygon([[x-10,0],[x-9,4],[x,7],[x+9,5],[x+10,0]],shade(color,-depth*3.6));
      cuts+=polygon([[x-7,0],[x-5,h-2],[x+1,6],[x+5,h-2],[x+7,0],[x-1,3]],shade(color,-depth*(2.6+roll()*0.85)));
    }
    border+=turn(i*90,cuts+polygon([[10,11],[26,8],[101,8],[118,15],[86,12],[31,14]],'482713',0.17));
  }
  return wood+border;
}

module.exports=function timber({seed=5,color='745937',boards=2,grain=2,depth=20,angle=0,
  bark=false,knot=false,groove=6,bend=0.86,chipping=0.84,endgrain=false,turns=4.8}={}) {
  if(angle%90) throw Error('Use quarter turns for seamless grain');
  const roll=random(seed);
  if(endgrain) return turn(angle,endFace(roll,color,depth,bend,turns));
  if(bark) return turn(angle,trunk(roll,color,boards,depth,bend,grain));
  const h=128/boards;
  const gap=Math.min(groove,h*0.2);
  let body=rectangle(0,0,128,128,shade(color,-depth*1.56));
  for(let i=0;i<boards;i++) {
    const base=shade(color,(roll()-0.5)*depth*0.46);
    const y=h*i;
    const foot=y+h-gap;
    const lip=Math.min(gap,h*0.12);
    const shadow=shade(base,-depth*0.61);
    body+=rectangle(0,y,128,h-gap,base);
    body+=polygon([[0,y],[128,y],[128,y+lip],[95,y+lip*0.72],[61,y+lip*1.09],[0,y+lip]],shade(base,depth));
    body+=polygon([[0,foot],[0,foot-lip],[38,foot-lip*0.57],[79,foot-lip*1.2],[128,foot-lip],[128,foot]],shadow);
    for(let j=0;j<grain;j++) {
      const x=(22+roll()*52+j*128/grain)%128;
      const rise=h*chipping*(j===0?0.42+roll()*0.19:0.12+roll()*0.16);
      const w=(j===0?29:12)*(0.72+roll()*0.5);
      const left=(i+j)%2===0;
      const shape=(i+j+seed+1)%3;
      const chip=shape===1?[[-w,0],[w*0.24,-rise*0.46],[-w*0.78,-rise],[w*0.27,-rise*0.79],
        [w*1.24,0]]:shape===2?[[-w,0],[-w*0.28,-rise*0.42],[-w*0.05,-rise],
        [w*0.24,-rise*0.85],[w*0.38,-rise*0.22],[w,0]]:
        [[-w,0],[-w*0.45,-rise*0.15],[-w*0.04,-rise*0.66],[-w*0.76,-rise*0.91],
        [w*0.09,-rise],[w*0.36,-rise*0.27],[w*1.22,-rise*0.46],[w*0.68,0]];
      if(chipping && !(knot && i%2===0 && j===0)) {
        body+=wrap(x,foot,polygon(chip.map(([u,v])=>[left?u:-u,v]),shadow),55);
      }
    }
    if(knot && i%2===0) {
      const x=42+roll()*48;
      body+=polygon([[x-18,foot],[x-3,y+h*0.58],[x+9,y+h*0.55],[x+5,y+h*0.67],[x+19,foot]],shadow);
      body+=wrap(x,y+h*0.43,spiral(0,0,29,h*0.24,2,5,shade(base,-depth),0.14),36);
    }
  }
  return turn(angle,body);
};
