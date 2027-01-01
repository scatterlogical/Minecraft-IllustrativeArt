// Common parts for the AE2 add-ons. Units are eighths of a model texel.
'use strict';
const {rectangle,polygon,bevel,turn,move,shade}=require('../core.cjs');
const {lid,housing,radial,prism,socket,duct,steel,enamel,iron,ceramic}=require('./flux.cjs');
const {bolt,strap}=require('../hardware.cjs');

function provider(face,color,shell=enamel,small=false) {
  const light=shade(color,39);
  const half=small?31:42,offset=64-half;
  const bed=lid(shell,iron)+bevel(offset,offset,2*half,2*half,8,6,color,29);
  switch(face) {
    case 'arrow':
      return bed+polygon([[40,65],[64,39],[89,65],[74,65],[74,86],[53,86],[53,65]],shade(color,-47))+
        polygon([[40,63],[64,37],[89,63],[74,63],[74,82],[53,82],[53,63]],light)+
        polygon([[40,63],[64,37],[89,63],[64,49]],shade(color,69));
    case 'front':return bed+socket(64,64,small?22:30,enamel,light);
    case 'back':return bed+bevel(42,42,44,44,6,4,shade(color,-32),-25)+bevel(53,53,22,22,4,3,light);
    case 'all':return bed+radial(polygon([[35,54],[43,57],[49,64],[43,71],[35,74]],light))+
      prism(64,64,small?14:21,shade(color,-15),5);
    default:throw Error('Unknown pattern provider face '+face);
  }
}

function interfaceFace(color,shell=enamel,wide=false) {
  const width=wide?98:82,margin=64-width/2;
  const conductor=polygon([[margin+2,52],[43,55],[55,64],[43,73],[margin+2,76]],shade(color,43));
  return lid(shell,iron)+bevel(margin,margin,width,width,10,6,color,26)+radial(conductor)+prism(64,64,17,color);
}

function port(face,on,color,shell=enamel) {
  const light=on?color:'25253b',recess=shade(iron,-16);
  if(face==='top') {
    let body=lid(shell,steel)+bevel(25,25,78,14,3,3,recess,-18);
    for(let x=29;x<90;x+=40)for(let y=48;y<100;y+=15)body+=bevel(x,y,30,10,3,2,iron,-19)+
      bevel(x+8,y,7,10,1,1,light,23);
    return body;
  }
  return housing(face==='side'?39:0)+bevel(26,18,76,42,7,5,recess,-27)+
    bevel(36,27,56,23,4,3,light,22)+polygon([[39,43],[53,29],[74,29],[63,42]],shade(light,on?38:8))+
    [18,34].map(x=>bevel(x,82,11,31,3,3,iron,-21)+bevel(x+2,89,7,17,2,2,light,19)).join('');
}

// LightBakedModel chooses one overlay for the entire CPU tier. The four leads are mirrored pairs.
function leads(color,highlights=true) {
  const runs=[[40,8,8,40],[40,56,8,64],[8,40,24,8],[48,40,24,8],[96,40,24,8]];
  const trace=runs.map(([x,y,w,h])=>rectangle(x,y,w,h,color)+
    (highlights?rectangle(x+1,y+1,w-3,h-4,shade(color,28)):'')).join('');
  return trace+turn(180,trace);
}

function base(shell,unit=false) {
  return rectangle(0,0,128,128,shell)+bevel(22,22,84,84,9,5,shade(shell,12),-26)+
    leads(unit?steel:shade(shell,-28),false)+radial(bolt(32,32,4,shade(shell,37)));
}

function ring(kind,shell,stripe) {
  if(kind==='corner')return lid(shell,iron)+radial(bevel(0,0,24,24,2,3,shell)+bolt(12,12,6,stripe));
  const edge=rectangle(0,0,128,40,shade(shell,-28))+rectangle(0,4,128,14,shell)+
    rectangle(0,5,128,4,stripe)+rectangle(0,17,128,4,shade(shell,-16));
  const both=edge+turn(180,edge);
  return kind==='hor'?both:turn(90,both);
}

function cpu(kind,color,shell,ground) {
  const tray=lid(shell,ground)+leads(shade(shell,-32));
  if(kind==='unit')return tray+bevel(29,29,70,70,10,6,shell,22)+bevel(42,42,44,44,6,4,ground,-23)+
    bevel(51,51,26,26,4,3,shell,25);
  if(kind==='monitor')return tray+bevel(27,27,74,74,8,6,steel,23)+bevel(35,35,58,58,5,5,color,-28);
  const cell=tray+bevel(24,24,80,80,11,6,shade(color,-39),34)+bevel(31,31,66,66,9,4,color,25);
  if(kind==='accelerator')return cell+radial(
    polygon([[47,36],[74,41],[79,52],[69,46],[43,44]],shade(color,37)))+prism(64,64,17,color,5);
  return cell+prism(64,64,26,shade(color,18),5);
}

function energy(level,color) {
  let body=lid(enamel,'2d2a3a')+radial(polygon([[27,26],[51,26],[46,39],[29,44]],shade(color,-29)));
  for(let i=0;i<4;i++) {
    const tone=i<level?color:ceramic;
    body+=turn(180+i*90,duct(51,0,26,44,tone,31)+strap(54,27,20,11,tone,23));
  }
  return body+socket(64,64,34,color,shade(color,-37));
}

function spectrum(amount) {
  const channel=phase=>Math.round(55+182*Math.min(1,Math.max(0,2-Math.abs((amount+phase)%6-3)))).toString(16);
  return channel(3)+channel(1)+channel(5);
}

module.exports={provider,interfaceFace,port,leads,base,ring,cpu,energy,spectrum};
