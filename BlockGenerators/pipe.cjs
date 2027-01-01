const {rectangle,turn,bevel,polygon,shade}=require('./core.cjs');
const {disk,bolt,strap}=require('./hardware.cjs');

// Sweep each strip around the same centre so the individual cable cores stay concentric.
function profile(strip,bore,color,depth,fitting,band) {
  const left=-bore/2;
  function tube(x,w,tone) {
    for(const [fraction,light] of [[1,-1],[0.87,-0.54],[0.72,0],[0.39,0.86],[0.22,0.42],[0.09,-0.23]]) {
      strip(x,x+w*fraction,shade(tone,light*depth));
    }
  }
  if(fitting==='cable') {
    for(let i=0;i<3;i++) tube(left+i*bore/3,bore/3,i===1?band:color);
  } else if(fitting==='duct') {
    strip(left,-left,shade(color,-depth*0.65));
    strip(left,-left-5,color);
    strip(left,left+5,shade(color,depth*0.65));
    strip(left+7,left+11,band);
  } else {
    tube(left,bore,color);
    if(fitting==='glass') {
      strip(-0.22*bore,0.22*bore,band);
      strip(-0.18*bore,-0.18*bore+3,'ffffff',0.48);
    }
  }
}
module.exports=function pipe({color='b56542',trim='77513e',depth=38,bore=34,connections=[true,false,true,false],
  fitting='union',junction=true,collars=true,band='57c2c5',angle=0}={}) {
  const x=64-bore/2;
  const ports=connections.map((_,i)=>connections[(i+4-angle/90)%4]);
  const plain=!junction&&ports.filter(Boolean).length===2;
  const corner=ports.findIndex((open,i)=>open&&ports[(i+1)%4]);
  let body='',rings='';
  const draw=strip=>profile(strip,bore,color,depth,fitting,band);
  for(let i=0;i<4;i++) if(ports[i]) {
    if(collars) rings+=turn(90*i,rectangle(x,18,bore,5,'211311',0.32)+strap(x-5,6,bore+10,13,trim,depth)+
      bolt(x+3,12,3,color)+bolt(125-x,12,3,color));
    if(plain&&corner<0) continue;
    const length=plain?25:66;
    draw((a,b,tone,opacity)=>{body+=turn(i*90,rectangle(64+(i>=2?-b:a),-1,b-a,length,tone,opacity));});
  }
  if(plain&&corner<0) {
    draw((a,b,tone,opacity)=>{body+=rectangle(64+a,-1,b-a,130,tone,opacity);});
    return turn(ports[0]?0:90,body)+rings;
  }
  if(plain) {
    const ends=body;
    body='';
    const start=corner>=2,end=(corner+1)%4<2;
    const rails=(from,to)=>{
      const points=[[64+from,24]];
      for(let k=0;k<=8;k++) {
        const t=k*Math.PI/16,r=32-from-(to-from)*k/8;
        points.push([96-r*Math.cos(t),32+r*Math.sin(t)]);
      }
      return points.concat([[104,64-to]]);
    };
    let serial=0;
    const sweep=(a,b,c,d,first,last=first)=>{
      const points=rails(a,c).concat(rails(b,d).reverse());
      if(first===last) {
        body+=polygon(points,first);
        return;
      }
      const id='turn'+first+last+serial++;
      body+='<defs><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="48" y1="48" x2="80" y2="80">'+
        '<stop stop-color="#'+first+'"/><stop offset="1" stop-color="#'+last+'"/></linearGradient></defs>'+
        polygon(points,first).replace('#'+first,'url(#'+id+')');
    };
    const sweepTube=(left,w,tone)=>{
      const stops=[0,0.09,0.22,0.39,0.72,0.87,1],light=[-0.23,0.42,0.86,0,-0.54,-1];
      const offset=(i,flip)=>left+w*(flip?1-stops[6-i]:stops[i]);
      const tint=(i,flip)=>shade(tone,depth*light[flip?5-i:i]);
      for(let i=5;i>=0;i--) {
        sweep(left,offset(i+1,start),left,offset(i+1,end),tint(i,start),tint(i,end));
      }
    };
    const half=bore/2;
    if(fitting==='cable') {
      for(let j=0;j<3;j++) sweepTube(-half+bore*j/3,bore/3,j===1?band:color);
    } else if(fitting==='duct') {
      const lip=flip=>shade(color,(flip?-1:1)*depth*0.65);
      sweep(-half,half,-half,half,color);
      sweep(-half,5-half,-half,5-half,lip(start),lip(end));
      sweep(half-5,half,half-5,half,lip(!start),lip(!end));
      const centre=half-9;
      const a=start?centre:-centre,b=end?centre:-centre;
      sweep(a-2,a+2,b-2,b+2,band);
    } else {
      sweepTube(-half,bore,color);
      if(fitting==='glass') {
        const w=bore*0.22;
        sweep(-w,w,-w,w,band);
        const a=start?bore*0.18-3:-bore*0.18,b=end?bore*0.18-3:-bore*0.18;
        const shine=band.replace(/../g,p=>Math.round(parseInt(p,16)*0.52+255*0.48).toString(16));
        sweep(a,a+3,b,b+3,shine);
      }
    }
    return ends+turn(90*corner,body)+rings;
  }
  const arms=body+rings;
  body='';
  const r=bore/2+8;
  body+=bevel(64-r,64-r,2*r,2*r,8,5,trim,depth);
  if(fitting==='duct'||fitting==='cable') {
    body+=strap(67-r,67-r,2*r-6,2*r-6,color,depth)+rectangle(71-r,60,2*r-14,8,band);
  } else {
    body+=disk(64,64,r-2,color,8,depth,4,Math.PI/8)+disk(64,64,r*0.63,trim,8,-depth);
    if(fitting==='glass') body+=disk(64,64,r*0.47,band,8,depth)+
      polygon([[56,64],[63,55],[68,55],[58,68]],'ffffff',0.48);
    else if(fitting==='valve') body+=turn(45,strap(64-r,57,2*r,14,band,depth))+bolt(64,64,7,trim);
    else body+=bolt(64,64,r*0.48,color);
  }
  return arms+turn(angle,body);
};
