'use strict';
const {shade,rectangle,polygon,bevel}=require('../core.cjs');

function capacitor({use},key,index) {
  const frame=use('panel')({color:'524553',rim:10,corner:3,depth:22,studs:1,shine:0.04});
  let body=frame+bevel(13,13,102,102,4,4,'291e2c',-20);
  const high=key.includes('upper')||key.includes('both');
  const low=key.includes('lower')||key.includes('both');
  const hot=['b63838','e62e36','ff5b36'][Number(key.at(-1))-1];
  for(let i=0;i<6;i++) {
    const x=19+i*16,y=high?18:0,end=low?110:128;
    body+=rectangle(x-2,y,13,end-y,'1b1423');
    for(let v=y;v<end;v+=12) {
      const height=Math.min(10,end-v);
      const bright=((v-y)/12+i*5+index*2)%8;
      body+=bevel(x,v,9,height,1,1.6,shade(hot,bright<2?53:bright<6?-9:-75),25);
    }
  }
  return body;
}

// Independent viewports prevent wrapped crests entering the next frame down the strip.
module.exports=function strip(context,ns,key,art,color,water) {
  const {w=128,h=w,mcmeta}=art;
  if(!mcmeta?.animation||w!==128||h%w)return;
  const cell=ns==='rftoolspower'&&/powercell\/cell\w+_t[123]$/.test(key);
  if(!cell&&!water)return;
  const count=h/w;
  const frames=Array.from({length:count},(_,i)=>{
    if(cell)return [capacitor(context,key,i)];
    const phase=i/count;
    const material=context.use('fluid')({color,phase,seed:75,glow:shade(color,35),depth:18,
      bend:0.72,flow:/flow/.test(key),bands:4,bubbles:4,opacity:water/255});
    return [material];
  });
  const clip='<defs><clipPath id="stripCell"><path d="M0 0H128V128H0Z"/></clipPath></defs>';
  return clip+frames.map(([body],i)=>'<g transform="translate(0 '+128*i+')">'+
    '<g clip-path="url(#stripCell)">'+body+'</g></g>').join('');
};
