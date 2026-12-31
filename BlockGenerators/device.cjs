const {shade,bevel,rectangle,polygon,octagon,turn,facets,spiral}=require('./core.cjs');
const panel=require('./panel.cjs');
module.exports=function device({kind='vent',casing=panel({color:'515050',studs:1}),
  trim='949387',heat='fa7920',slots=3,active=true,level=0.63,vertical=true,facetsCount=5,bend=0.75}={}) {
  if(slots<1||slots>6||level<0||level>1) throw Error("Use 1-6 vents and level 0-1");
  const dark='242225';
  const light=active?heat:dark;
  let body=casing;
  if(kind==='vent') {
    let grille=bevel(20,27,88,74,5,6,trim,34)+bevel(26,33,76,62,3,4,shade(trim,-16),-30);
    const width=60/slots;
    for(let i=0;i<slots;i++) {
      const x=34+i*width;
      grille+=bevel(x,39,width-2,50,10,3,shade(trim,-31),-43);
      grille+=polygon(octagon(x+3,42,width-8,44,8),light);
      if(active) {
        const centre=x+width/2-1;
        const height=50+bend*((i*13+8)%19);
        grille+=polygon([[x+4,75],[centre-2*bend,height+8],[centre+width*bend*0.16,height],
          [x+width-6,76],[centre,84]],'ffca46');
      }
    }
    return body+turn(vertical?0:90,grille);
  }
  if(kind==='tank') {
    const y=110-level*92;
    body+=bevel(13,10,102,108,9,6,trim,-44)+rectangle(20,18,88,92,'253439');
    if(level>0) body+=rectangle(20,y,88,110-y,heat)+rectangle(20,y,88,Math.min(3,110-y),shade(heat,58));
    body+=polygon([[20,18],[62,18],[20,80]],'ffffff',0.13)+
      polygon([[20,90],[72,18],[87,18],[20,108]],'ffffff',0.11);
    for(let i=0;i<9;i++) body+=rectangle(85+(i%2)*8,23+i*10,18-(i%2)*8,2,'fff7da');
    return body;
  }
  if(kind==='socket') {
    for(let i=0;i<4;i++) body+=turn(i*90,bevel(52,7,24,30,3,4,trim));
    const ring=radius=>Array.from({length:facetsCount},(_,i)=>{
      const angle=i*Math.PI*2/facetsCount;
      return [64+radius*Math.sin(angle),64-radius*Math.cos(angle)];
    });
    return body+bevel(19,19,90,90,24,9,trim,45)+bevel(28,28,72,72,19,7,'555054',-46)+
      facets(ring(30),ring(23),light,43,dark)+facets(ring(22),ring(15),dark,-23);
  }
  if(kind==='kiln') {
    body+=bevel(24,18,80,22,3,4,trim)+bevel(13,53,102,75,8,7,trim)+bevel(20,60,88,68,4,6,dark,-30);
    if(active) for(let i=0;i<3;i++) {
      const y=70+i*13;
      const flicker=bend*(i-1)*6;
      body+=polygon([[26,128],[26,y+17],[34,y+31],[46+flicker,y-2-flicker],[51,y+14],[65,y+4],[68,y+26],
        [84-flicker,y-4+flicker],[89,y+19],[102,y+8],[102,128]],[shade(heat,-45),heat,'ffca34'][i]);
    }
    if(active) body+=spiral(67,109,17*bend,24*bend,2,6,'ffed72',1);
    return body;
  }
  throw Error('Unknown device '+kind);
};
