const {rectangle,polygon,shade,bevel,group,turn}=require('./core.cjs');
const {compose}=require('./surface.cjs');
const {strap,bolt,tube}=require('./hardware.cjs');
const {damage,signal}=require('./assembly.cjs');
const timber=require('./timber.cjs');

module.exports=function joinery({joineryType='door',piece='upper',position='closed',color='765531',trim='4d361e',
  accent='aa996e',depth=26,seed=37,boards=5,hingeLeft=true}={}) {
  const door=['door','iron','diamond'].includes(joineryType);
  const top=piece==='upper'||!door;
  const metal=joineryType==='iron',shutter=joineryType==='shutter';
  const open=position==='open';
  let face=metal?rectangle(0,0,128,128,color):timber({color,depth:depth*0.63,angle:90,boards,seed,groove:3});
  const y=top?21:-7,h=door?114:86;
  const aperture='M21 '+y+'h86v'+h+'H21Z';
  if(metal||joineryType==='window'||joineryType==='hatch'||top&&door) {
    face=compose({body:face,mask:aperture,reverse:true});
    if(metal||joineryType==='window') {
      for(const x of [43,79]) face+=tube(x,y,6,h,accent,depth);
      face+=strap(19,55,90,7,accent,depth);
    }
    if(joineryType==='diamond'||joineryType==='hatch') {
      face+=compose({body:turn(45,bevel(31,31,66,66,4,6,color,depth)),mask:aperture});
    }
  }
  if(shutter) for(let i=0;i<6;i++) face+=strap(15,14+i*16,98,17,color,depth,0.21+i*0.09);
  if(!top&&!metal) face+=bevel(19,8,90,100,4,6,trim,-depth)+
    turn(45,bevel(34,34,60,60,2,6,color,depth));
  for(const x of [0,107]) face+=bevel(x,-8,21,144,0,4,color,depth);
  if(top) face+=strap(-4,0,136,21,color,depth);
  if(!door||!top) face+=strap(-4,107,136,21,color,depth);
  if(door&&!top) face+=strap(17,0,94,12,color,depth);
  if(metal&&top) face+=signal(64,10,9,trim,'d32216',true,depth);
  if(metal&&!top) for(const a of [45,-45]) {
    face+=compose({body:turn(a,strap(-6,57,140,12,color,depth)),mask:'M21 11H107V107H21Z'});
  }
  if(metal) for(const x of [10,118]) for(const v of [10,64,118]) face+=bolt(x,v,4,accent);
  if(!top||!door) face+=bolt(115,door?28:64,9,trim)+bolt(115,door?28:64,5,accent);
  if(position==='damaged') {
    const scars=damage(seed+(top?0:1),color,depth);
    if(shutter||!top&&!metal) face+=scars;
    else face+=group('translate(2 0) scale(0.17 1)',scars)+
      polygon([[108,72],[115,80],[112,80],[122,92],[109,81],[111,79]],shade(color,-depth-25))+
      polygon([[108,72],[109,81],[122,92],[108,82]],shade(color,depth));
  }
  if(open) face=group('scale(0.19 1)',face)+rectangle(24,0,6,128,trim);
  for(const v of door?[top?32:82]:[18,86]) {
    face+=strap(0,v,17,23,accent,depth)+bolt(8,v+11,4,trim);
  }
  return hingeLeft?face:group('translate(128 0) scale(-1 1)',face);
};
