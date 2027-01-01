'use strict';
const {rectangle,bevel,group,move,polygon,shade}=require('../core.cjs');
const {bolt,disk,tube,strap}=require('../hardware.cjs');
const {compose,brass,iron,steel,girder,bearing,cylinder}=require('./rolling-stock.cjs');

// Coordinates are UV spans on the bogey partials. Bars that turn with the axle have a continuous finish.
module.exports=function runningGear([size,regions],apertures) {
  const {board}=compose();
  const lengthwise=(w,h,draw)=>w>h?group('translate(0 '+h+') rotate(-90)',draw(h,w)):draw(w,h);
  const parts={
    frame(w,h) {
      const lip=Math.min(w/6,h/6,5);
      let body=rectangle(0,0,w,h,'242632')+bevel(0,0,w,h,lip,lip,'40454b',21);
      if(w>=48&&h>=32)for(const x of [10,w-10])body+=bolt(x,h/2,4.6,steel);
      if(w>=60&&h>=60)body+=bevel(20,h*0.4,w-40,h*0.2,3,3,'33303b',-21);
      return body;
    },
    sill:(w,h)=>girder(0,0,w,h,iron),
    collar:(w,h)=>group('translate('+w+' 0) rotate(90)',girder(0,0,h,w,iron)),
    hub:(w,h)=>rectangle(0,0,w,h,iron)+disk(w/2,h/2,w*0.48,iron,12,32,9)+
      disk(w/2,h/2,w*0.27,brass,8,33,7)+bolt(w/2,h/2,w*0.14,steel),
    catch:(w,h)=>bevel(0,0,w,h,6,5,'34313a',-26)+strap(5,h*0.39,w-10,h*0.23,brass,33),
    grip:(w,h)=>{
      let body=tube(0,0,w,h,'a57646',24);
      for(let v=7;v<h-7;v+=14)body+=strap(3,v,w-6,7,brass,25);
      return body;
    },
    shaft:(w,h)=>tube(0,0,w,h,'797b7c',25),
    rod:(w,h)=>lengthwise(w,h,(a,b)=>tube(0,0,a,b,'a2a8aa',52)),
    trim:(w,h)=>lengthwise(w,h,(a,b)=>cylinder(0,0,a,b,brass)),
    bearing:(w,h)=>parts.frame(w,h)+bearing(w/2,h/2,Math.min(w,h)*0.46,'757171'),
    coil:(w,h)=>lengthwise(w,h,(a,b)=>{
      let body=tube(0,0,a,b,'4c5356',24);
      const count=Math.max(2,Math.round(b/16)),pitch=b/count;
      for(let i=0;i<count;i++) {
        const y=pitch*i;
        body+=polygon([[0,y+pitch*0.21],[a,y],[a,y+pitch*0.62],[0,y+pitch*0.87]],'979e9d')+
          polygon([[0,y+pitch*0.21],[a,y],[a,y+pitch*0.19],[0,y+pitch*0.42]],'d9dacf');
      }
      return body;
    }),
    belt:(w,h)=>{
      let body=rectangle(0,0,w,h,'443734')+rectangle(0,h*0.7,w,h*0.3,'2e2526');
      for(let x=7;x<w-5;x+=24)body+=rectangle(x,h*0.15,4,h*0.46,'978567');
      return body;
    },
    deck:(w,h)=>{
      let body='';
      const count=Math.max(2,Math.round(h/37));
      for(let i=0;i<count;i++)body+=board(0,i*h/count,w,h/count,'825737',2,7+i);
      for(const x of [0,w-12])body+=tube(x,0,12,h,brass,33);
      for(const x of [22,w-22])for(const y of [17,h-17])body+=bolt(x,y,5,'ad9c8a');
      return body;
    },
    slime:(w,h)=>girder(0,0,w,h,'507d3d')+strap(w*0.15,h*0.27,w*0.7,h*0.46,'86b357',33),
    invisible:(w,h)=>bevel(0,0,w,h,0,14,'6f4881')+bevel(15,15,w-30,h-30,5,16,'462357',-35)
  };
  let body='';
  for(const [name,draw] of Object.entries(parts))for(const [u,v,width,height] of regions[name]||[]) {
    body+=move(8*u,8*v,draw(8*width,8*height));
  }
  for(const role in regions)if(!Object.hasOwn(parts,role))throw Error('Unknown bogey component '+role);
  if(apertures) {
    // The OBJ UVs include invisible triangles. Use only alpha to exclude those triangles from the casting.
    const shape=apertures.map(([x,y,w,h])=>'M'+8*x+' '+8*y+'h'+8*w+'v'+8*h+'h-'+8*w+'Z').join('');
    body='<defs><clipPath id="casting"><path d="'+shape+'"/></clipPath></defs><g clip-path="url(#casting)">'+
      rectangle(0,0,8*size,8*size,'34333c')+body+'</g>';
  }
  return {body,w:8*size,h:8*size};
};
