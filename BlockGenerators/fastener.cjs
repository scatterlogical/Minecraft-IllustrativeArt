const {rectangle,turn,polygon,bevel,shade}=require('./core.cjs');
const {bolt,disk,tube,strap}=require('./hardware.cjs');
module.exports=function fastener({hardware='hinge',color='766b50',trim='bbaa7e',depth=36,
  width=21,heads=4,angle=0}={}) {
  let body='';
  if(hardware==='hinge') {
    for(let i=0;i<2;i++) body+=turn(i*180,bevel(7,27,56,74,17,6,color,depth)+
      bolt(25,45,8,trim)+bolt(25,83,8,trim));
    body+=tube(64-width/2,16,width,96,trim,depth);
    for(let i=0;i<3;i++) body+=strap(60-width/2,19+i*31,width+8,27,color,depth);
  } else if(hardware==='bracket') {
    body=polygon([[0,0],[128,0],[128,width],[85,width],[width,85],[width,128],[0,128]],shade(color,-19))+
      polygon([[width,width],[73,width],[width,73]],shade(color,15))+
      strap(-6,0,140,width,color,depth)+turn(-90,strap(-6,0,140,width,color,depth));
    for(const [x,y] of [[14,14],[14,107],[107,14],[37,37]]) body+=bolt(x,y,7,trim);
  } else if(hardware==='strap') {
    body=strap(-6,64-width/2,140,width,color,depth);
    for(let i=0;i<heads;i++) body+=bolt((0.5+i)*128/heads,64,width*0.31,trim);
  } else {
    const sides=hardware==='rivet'?10:hardware==='nut'?6:5;
    body=disk(64,64,53,color,10,depth,8)+disk(64,64,42,shade(color,-27),10,-depth,6);
    body+=bolt(64,63,24+width*0.43,trim,sides);
    if(hardware==='nut') body+=disk(64,64,18,shade(color,-45),8,-depth,6);
    if(hardware==='screw') body+=turn(-40,bevel(39,59,50,10,1,3,shade(trim,-61),-depth));
  }
  return turn(angle,body);
};
