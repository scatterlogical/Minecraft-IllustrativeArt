'use strict';
const {bevel,rectangle,polygon,turn,shade}=require('../core.cjs');
const {disk,strap,corners}=require('../hardware.cjs');
const lighting=require('../lighting.cjs');

module.exports=function signal(name) {
  const powered=name.endsWith('_on');
  const white=name.includes('white');
  const trim=white?'414854':'533627';
  const base=white?'6a777b':'73503b';
  const light=powered?(white?'defdff':'ffe895'):(white?'889a9f':'ab895f');
  const mode=powered?'powered':'idle';
  const style=name.split('_')[0];
  const lamp=fixture=>lighting({fixture,color:base,trim,accent:light,mode,depth:21});
  const transverse=(n,fn)=>Array.from({length:n},(_,i)=>turn(360*i/n,fn())).join('');
  const casing=rectangle(0,0,128,128,trim)+bevel(0,0,128,128,2,6,base,22);
  const face=bevel(9,9,110,110,7,6,light,-18)+
    polygon([[15,70],[21,21],[74,15],[56,23],[31,49]],shade(light,24));
  const round=disk(64,64,56,light,10,-22,7);
  switch(style) {
    case 'edged': return casing+round+corners(trim,7,10);
    case 'nice': return casing+lamp('beacon')+transverse(4,()=>bevel(58,0,12,29,2,3,trim));
    case 'ornate': return casing+lamp('strip');
    case 'fancy': return casing+lamp('lamp');
    case 'reinforced': return casing+lamp('bulb')+corners(trim,6,7);
    case 'hived': return casing+round+corners(trim,7,10)+
      [36,62,88].map(y=>strap(13,y,102,5,base,20)).join('');
    case 'smooth': return casing+face;
    case 'inlayed': return casing+face+transverse(4,()=>strap(23,22,82,9,trim,23));
    case 'thick': return casing+face+bevel(28,28,72,72,5,6,light,22)+corners(trim,6,16);
    default: throw Error('Unknown lamp '+style);
  }
};
