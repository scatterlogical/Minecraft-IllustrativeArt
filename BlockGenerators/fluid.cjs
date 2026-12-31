const {polygon,shade,random,wrap}=require('./core.cjs');
const {regular,compose,fill,tau}=require('./surface.cjs');
module.exports=function fluid({color='ff7916',glow='ffc51d',depth=21,bands=5,bend=0.87,
  seed=52,bubbles=12,phase=0,opacity=1,flow=false}={}) {
  const roll=random(seed);
  const time=tau*(phase%1);
  const step=128/bands;
  let body=fill(color);
  if(!bubbles&&!flow) {
    for(let i=0;i<bands*2;i++) {
      const x=roll()*128,y=roll()*128;
      const radius=17+roll()*16;
      const points=Array.from({length:32},(_,j)=>{
        const a=j*tau/32;
        const r=radius*(1+bend*(0.15*Math.sin(a*3+time+i)+0.08*Math.cos(a*5-time)));
        return [r*Math.cos(a),r*Math.sin(a)];
      });
      body+=wrap(x,y,polygon(points,glow,0.38)+
        polygon(points.map(([u,v])=>[u*0.84,v*0.84]),shade(color,-depth),0.78),45);
    }
  } else for(let i=0;i<bands;i++) {
    const side=f=>Array.from({length:65},(_,j)=>{
      const x=j*2;
      const a=x*tau/128;
      const y=step*f+bend*(Math.sin(a+time+i*tau/bands)*8+Math.cos(2*a-time)*3+
        Math.sin(a*3+time+f)*2);
      return [x,y];
    });
    const ribbon=polygon(side(0).concat(side(0.43).reverse()),shade(color,-depth))+
      polygon(side(0.43).concat(side(0.57).reverse()),glow,0.58);
    body+=wrap(0,(i*step+(flow?phase*128:0))%128,ribbon);
  }
  for(let i=0;i<bubbles;i++) {
    const r=4+roll()*12;
    const x=roll()*128,y=roll()*128;
    const a=time+i;
    const radius=r*(0.84+0.16*Math.sin(a));
    const shape=regular(0,0,radius,11,i);
    const bubble=polygon(shape.map(([u,v])=>[u*1.22,v*1.09]),glow,0.46)+
      polygon(shape.map(([u,v])=>[u+v*0.19,v*0.85]),glow,0.75)+
      polygon(regular(-r*0.23,-r*0.25,radius*0.42,8),shade(glow,24),0.64);
    body+=wrap((128+x+7*Math.cos(a))%128,(128+y+6*Math.sin(a)+(flow?phase*128:0))%128,bubble,30);
  }
  return compose({body,opacity});
};
