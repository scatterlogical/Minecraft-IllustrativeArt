const {polygon,rectangle,shade,turn,wrap,random}=require('./core.cjs');
const {fill,path,regular,tau}=require('./surface.cjs');
module.exports=function textile({fabric='wool',color='9a2925',accent='e5bc6c',depth=12,
  density=3,bend=0.82,angle=0,seed=18}={}) {
  const roll=random(seed);
  if(fabric==='canvas') density+=density%2;
  const w=128/density;
  let body=fill(color);
  if(fabric==='wool'||fabric==='carpet') {
    // The boundary is shared by neighbouring courses, including the course above the repeat.
    const boundary=row=>Array.from({length:density*16+1},(_,i)=>{
      const t=i/16,offset=((row+4)%2)*0.33;
      const a=(t+offset)%1;
      const scallop=Math.sqrt(Math.max(0,4*a*(1-a)));
      return [w*t,32*row+16-bend*(19*scallop+3*Math.sin(t*tau/density+row*tau/4))];
    });
    for(let i=-1;i<=4;i++) {
      const top=boundary(i),bottom=boundary(i+1);
      body+=polygon(top.concat(bottom.reverse()),shade(color,depth*(i%2?0.24:-0.53)));
    }
    if(fabric==='carpet') for(let i=0;i<2;i++) body+=turn(180*i,rectangle(0,0,128,13,shade(color,-depth*2))+
      rectangle(0,3,128,3,accent)+rectangle(0,9,128,1,accent));
    for(let i=-1;i<=1;i++) body+=polygon([[128*i,0],[128*i+61,0],[128*i+189,128],[128*i+128,128]],
      shade(color,depth*1.5),0.39);
  } else if(fabric==='drape'||fabric==='satin') {
    for(let i=0;i<density;i++) {
      const x=i*w;
      const wave=(t,k)=>w*(0.12*Math.sin(t*tau+k*tau/density)+0.06*Math.sin(t*tau*2))*bend;
      const rail=f=>Array.from({length:25},(_,j)=>[w*f+wave(j/24,i),j*128/24]);
      const shape=(a,b,tone)=>polygon(rail(a).concat(rail(b).reverse()),shade(color,tone*depth));
      body+=wrap(x,0,shape(0,0.49,-0.64)+shape(0,0.18,-1)+shape(0.59,0.88,0.73),w*2+128);
    }
    if(fabric==='drape') for(let i=0;i<4;i++) {
      const y=i*32,h=16*bend;
      body+=path('M0 '+y+'q46 '+h+' 61 '+h+'l14 -2L128 '+y+'Q66 '+(y+3*h)+' 0 '+y,
        shade(color,-2*depth),0.55);
    }
  } else if(fabric==='canvas') {
    for(let i=0;i<density;i++) for(let j=0;j<density;j++) {
      const tone=shade(color,(roll()-0.5)*depth);
      const thread=path('M0 0 Q'+w/2+' 3 '+w+' 0V'+w+'H0Z',tone)+
        rectangle(0,0,w,w*0.18,shade(tone,depth))+rectangle(0,w*0.71,w,w*0.29,shade(tone,-depth));
      body+=wrap(i*w,j*w,(i+j)%2?'<g transform="translate('+w+' 0) rotate(90)">'+thread+'</g>':thread,w*2);
    }
  } else {
    for(let i=0;i<density;i++) for(let j=0;j<density;j++) {
      const panel=polygon([[0,0],[w,0],[w/2,w/2]],shade(color,-depth))+
        polygon([[0,0],[0,w],[w/2,w/2]],shade(color,-depth*0.44))+
        polygon([[0,w],[w,w],[w/2,w/2]],shade(color,depth));
      body+=wrap(i*w,j*w,panel,2*w);
    }
    for(let i=0;i<density;i++) for(let j=0;j<density;j++) {
      body+=wrap(i*w,j*w,polygon(regular(0,0,w*0.14,5),accent),w);
    }
  }
  return turn(angle,body);
};
