const {shade,polygon,random,wrap}=require('./core.cjs');
const {scatter,regular,compose,ripples}=require('./surface.cjs');
const soil=require('./soil.cjs');
module.exports=function cover({seed=41,color='4d8124',ground='694932',growth='grass',height=34,
  thickness=12,density=38,top=false,overlay=false}={}) {
  const roll=random(seed);
  let surface=ripples(color,12,4,0.81);
  if(growth!=='snow') surface+=scatter(seed,density*4,r=>{
    const p=growth==='moss'?regular(0,0,8+r()*11,5,r()*3):
      [[-9,-6],[0,-3],[8,-8],[6,0],[10,4],[1,2],[4,10],[-6,3]];
    const tone=shade(color,r()*45-27);
    return polygon(p,tone,0.89)+polygon(p.map(([x,y])=>[x*0.55-2,y*0.48-3]),shade(tone,15),0.74);
  });
  if(top) return surface;
  const n=growth==='snow'?5:Math.max(6,Math.round(density/3));
  const w=128/n;
  const boundary=[];
  for(let i=0;i<n;i++) {
    const x=i*w;
    const length=thickness*(0.36+roll()*1.25);
    const lift=i===0?0:roll()*7-4;
    const snow=growth==='snow';
    boundary.push([x,height+lift],[x+w*0.27,height-2+lift],[x+w*(0.38+roll()*0.42),height+length],
      [x+w*0.82,height+length*(snow?0.77:0.29)]);
  }
  const mask='M0 0H128V'+height+'L'+boundary.reverse().map(p=>p.join(' ')).join('L')+'Z';
  if(growth==='snow') surface+='<path d="'+mask+'" transform="translate(0 -5)" fill="#fbffff" opacity=".64"/>';
  const base=overlay?'':soil({seed:42,color:ground});
  return compose(base,overlay?'':'<path transform="translate(0 7)" d="'+mask+'" fill="#221317" opacity=".51"/>',
    {body:surface,mask});
};
