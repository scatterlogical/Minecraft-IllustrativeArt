const {mesh}=require('./spur.cjs');
const {rectangle,polygon,turn,shade,bevel,move}=require('./core.cjs');
const {compose}=require('./surface.cjs');
const {bolt,strap,disk,tube,corners}=require('./hardware.cjs');
const {damage,signal}=require('./assembly.cjs');
const rock=require('./rock.cjs');
const mechanical=require('./mechanical.cjs');

module.exports=function machinery({machine='smelter',face='front',mode='powered',color='585955',trim='98978f',
  accent='ff8733',depth=31,seed=54,slots=3,phase=0}={}) {
  const on=mode==='powered',ink=shade(color,-53);
  const light=on?accent:ink;
  const end=face==='top'||face==='bottom';
  const shell=bevel(0,0,128,128,0,5,color,depth)+bevel(7,7,114,114,6,4,shade(color,-6),-depth*0.58);
  let body=shell;
  if(!end) {
    const footing=machine==='smelter'?rock({color:trim,seed,depth:15}):rectangle(0,0,128,128,trim);
    body+=compose({body:footing,mask:'M6 82H122V122H6Z'})+strap(5,77,118,10,trim,depth);
    for(const x of [5,111]) body+=bevel(x,4,12,120,3,3,color,depth);
  }
  function vent(count,y,step) {
    let result='';
    for(let i=0;i<count;i++) result+=bevel(29,y+i*step,70,10,4,3,ink,-depth);
    return result;
  }
  function port(x,y,r,tint) {
    return disk(x,y,r,trim,8,depth,5)+disk(x,y,r-6,ink,8,-depth,5)+disk(x,y,r*0.46,tint,6,depth);
  }
  if(face==='top') {
    body+=bevel(21,21,86,86,12,5,color,depth);
    if(machine==='press'||machine==='mill') body+=port(64,64,37,ink);
    else if(machine==='pump') body+=port(64,64,29,accent);
    else body+=vent(5,30,14);
  } else if(face==='bottom') {
    for(const a of [45,-45]) body+=turn(a,strap(6,54,116,20,trim,depth));
    body+=bolt(64,64,16,color);
  } else if(face==='back') {
    body+=port(64,52,32,ink)+signal(64,99,10,color,accent,on,depth);
  } else if(face==='left'||face==='right') {
    if(machine==='pump'||machine==='mixer') body+=port(64,49,29,face==='left'?ink:light);
    else body+=vent(3,27,14);
    for(let i=0;i<3;i++) body+=bevel(27+29*i,72,16,20,2,4,trim,depth);
  } else {
    if(machine==='smelter') {
      body+=bevel(22,33,84,78,7,5,color,-depth)+bevel(27,39,74,67,3,6,trim,depth);
      const pitch=56/slots;
      for(let i=0;i<slots;i++) {
        const x=36+pitch*(i+0.5);
        body+=move(x,72,polygon([[0,-23],[pitch*0.41,-11],[pitch*0.36,14],[0,23],
          [-pitch*0.43,12],[-pitch*0.41,-12]],shade(trim,-depth))+
          polygon([[0,-19],[pitch*0.28,-9],[pitch*0.25,12],[0,19],[-pitch*0.3,10],[-pitch*0.29,-10]],light)+
          polygon([[1,-4],[pitch*0.17,10],[0,19],[-pitch*0.21,9]],on?shade(accent,70):ink));
      }
    } else if(machine==='mill') {
      body+=bevel(18,30,92,80,9,5,ink,-depth);
      const teeth=12;
      const {scale,wheels}=mesh(teeth,phase);
      for(const {x,tilt} of wheels) {
        const transform='translate('+x+' 70) scale('+scale+') translate(-64 -64)';
        body+='<g transform="'+transform+'">'+mechanical({color:trim,trim:color,teeth,tilt})+'</g>';
      }
    } else if(machine==='pump') {
      body+=port(64,68,42,light)+move(0,4,turn(-42,strap(35,55,58,18,trim,depth)))+bolt(64,68,8,color);
    } else if(machine==='press') {
      body+=bevel(21,30,86,78,6,4,ink,-depth)+tube(50,32,28,29,trim,depth)+
        strap(30,53,68,15,trim,depth)+strap(29,89,70,13,trim,depth)+rectangle(39,84,50,5,light);
    } else if(machine==='mixer') {
      body+=port(64,64,42,ink);
      for(let i=0;i<4;i++) body+=turn(i*90,polygon([[62,68],[40,51],[43,40],[58,38],[52,49],[71,62]],trim));
      body+=bolt(64,64,11,color);
    } else {
      body+=bevel(20,31,88,76,5,5,ink,-depth)+rectangle(28,39,72,25,light)+
        polygon([[28,39],[70,39],[46,64],[28,64]],'ffffff',0.17);
      for(let i=0;i<3;i++) body+=bolt(40+24*i,84,9,trim);
    }
    body+=signal(64,17,10,trim,accent,on,depth);
  }
  body+=corners(trim,7,12);
  if(mode==='damaged') body+=damage(seed,color,depth);
  return body;
};
