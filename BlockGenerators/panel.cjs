const {shade,polygon,rectangle,bevel,move,random}=require('./core.cjs');
function stud(x,y,r,color,style='diamond') {
  const base=shade(color,-27);
  const shape=polygon([[0,-r],[r,0],[0,r],[-r,0]],base)+
    polygon([[0,-r],[-r,0],[0,0],[r,0]],shade(color,48))+
    polygon([[-r,0],[0,0],[0,r]],shade(color,14));
  return move(x,y,move(0,1.5,polygon([[0,-r],[r,0],[0,r],[-r,0]],'180f16',0.42))+
    (style==='square'?bevel(-r,-r,2*r,2*r,1,r*0.52,color,44):shape));
}
function panel({color='8e9085',rim=17,corner=10,depth=28,studs=4,style='diamond',cut=1,
  shine=0.07,recess=true,chipping=0.52,seed=13}={}) {
  const width=128/cut;
  if(!Number.isInteger(cut)||width<2*rim+10) throw Error("Reduce rim or subdivision count");
  const body=bevel(0,0,width,width,0,Math.min(rim*0.43,7),color,depth)+
    bevel(rim,rim,width-rim*2,width-rim*2,corner,5,color,recess?-depth:depth)+
    polygon([[0,width*0.72],[width*0.72,0],[width,0],[0,width]],'fffbea',shine)+
    polygon([[width*0.16,width],[width,width*0.16],[width,width*0.26],[width*0.26,width]],'ffffff',shine*0.6);
  let output='';
  for(let i=0;i<cut;i++) for(let j=0;j<cut;j++) output+=move(i*width,j*width,body);
  const roll=random(seed);
  for(let i=0;i<cut;i++) for(let j=0;j<cut;j++) {
    const x=width*(0.32+roll()*0.35);
    const y=width-Math.min(rim*0.43,7);
    const height=chipping*Math.min(9,rim*0.6);
    if(chipping) output+=move(i*width,j*width,
      polygon([[x-14,y+1],[x-3,y-1],[x+2,y-height],[x+5,y],[x+16,y+1]],shade(color,-depth))+
      polygon([[x+2,y-height],[x+5,y],[x+8,y],[x+4,y-height*0.72]],shade(color,depth)));
  }
  for(let side=0;side<4;side++) for(let i=0;i<studs;i++) {
    const d=rim/2;
    const x=d+(128-2*d)*i/studs;
    const [u,v]=[[x,d],[128-d,x],[128-x,128-d],[d,128-x]][side];
    output+=stud(u,v,Math.min(rim*0.36,studs>2?3.6:7),color,style);
  }
  return output;
}
module.exports=panel;
module.exports.stud=stud;
