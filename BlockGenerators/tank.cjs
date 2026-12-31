const {bevel,octagon,rectangle,shade,polygon,turn}=require('./core.cjs');
const {regular,compose,fill}=require('./surface.cjs');
const {disk,outline,strap,corners,bolt}=require('./hardware.cjs');
const fluid=require('./fluid.cjs');
module.exports=function tank({vessel='reservoir',color='696c65',liquid='267694',glow='71cfd6',
  depth=34,level=0.62,shine=0.19,bubbles=8,phase=0,graduated=false}={}) {
  const round=vessel==='port',narrow=vessel==='sight',open=vessel==='open';
  const x=narrow?43:15;
  const width=128-x*2;
  const shape=round?regular(64,64,46,12):octagon(x,15,width,98,open?3:10);
  let body=open?'':bevel(0,0,128,128,0,6,color,depth)+corners(shade(color,8),5,10);
  if(round) {
    body+=disk(64,64,60,shade(color,8),12,depth,5)+disk(64,64,51,color,12,-depth,5);
    for(let i=0;i<8;i++) body+=turn(i*45,bolt(64,10,3.6,shade(color,-9)));
  } else if(open) {
    for(const y of [0,113]) body+=strap(-4,y,136,15,color,depth);
    for(const u of [0,113]) body+=bevel(u,0,15,128,0,3,color,depth);
    body+=corners(color,5,7.5);
  } else body+=bevel(x-6,9,width+12,110,13,6,shade(color,-16),-depth);
  const y=113-98*level;
  const contents=fluid({color:liquid,glow,bubbles,phase,depth:depth*0.54,bands:4});
  let glass=open?'':fill(shade(color,-63));
  if(level>0) glass+=compose({body:contents,mask:'M0 '+y+'h128V128H0Z'})+
    polygon([[0,y],[128,y],[128,y+4],[83,y+3],[53,y+6],[0,y+4]],glow,0.89);
  glass+=polygon([[0,0],[128,0],[128,23],[x+7,20],[x+3,112],[0,128]],'150e12',0.31)+
    polygon([[0,92],[92,0],[121,0],[0,121]],'fffced',shine)+
    polygon([[0,126],[126,0],[128,8],[8,128]],'edffff',shine*0.64)+
    rectangle(x+width-10,0,10,128,'17151d',0.21);
  if(graduated) for(let i=1;i<10;i++) glass+=rectangle(x,14+9.8*i,i%2?10:17,2,'fff6dc',0.82);
  body+=compose({body:glass,mask:outline(shape)});
  if(narrow) for(const u of [10,94]) {
    body+=bevel(u,24,24,80,7,4,color,depth);
    for(const v of [36,92]) body+=bolt(u+12,v,7,shade(color,-24));
  }
  if(vessel==='caged') for(const angle of [45,-45]) body+=turn(angle,strap(-5,59,138,10,color,depth));
  return body;
};
