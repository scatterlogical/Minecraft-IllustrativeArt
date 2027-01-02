'use strict';
// Obsidian plinth with corner settings shared between lid and apron.
module.exports=function altar(k,{top,height=16,stone='322441',gem='ffe05d',cloth=null}) {
  const {p,r,repeat,move,spin,scale,pen,shade}=k;
  const y=16-height;
  const rock=k.tile('rock',{seed:76,count:top?11:15,color:stone,openPlanes:false,stretch:top?1:1.68,
    variation:7,depth:12,gap:0.086,bevel:0.19});
  const setting=r(0,0,4,4,shade(gem,-55))+p([[0,0],[4,0],[4,1.76],[1.76,4],[0,4]],gem)+
    p([[0,0],[4,0],[3.34,0.64],[0.64,0.64],[0.64,3.29],[0,4]],shade(gem,69))+
    p([[0.71,0.69],[3.38,0.69],[0.71,3.23]],shade(gem,42))+
    p([[1.01,4],[4,1.03],[4,4]],shade(gem,-71));
  const cap=cloth?setting:scale(0.75,0.75,setting);
  if(top) {
    const field=cloth?k.fill(cloth)+k.disk(8,8,7.62,shade(cloth,-12),8,16):rock;
    const ring=k.disk(8,8,5.76,gem,10,51,0.49)+k.disk(8,8,5.03,cloth?'282058':stone,10,-17,0.37);
    const inlay=repeat(5,i=>spin(i*72,8,8,p([[8,1.42],[8.62,2.43],[8,3.52],[7.38,2.46]],gem)+
      p([[8,1.42],[8,3.52],[7.38,2.46]],shade(gem,58))));
    return field+ring+inlay+repeat(4,i=>spin(90*i,8,8,cap));
  }
  const drape=cloth?p([[0,y],[16,y],[16,y+2],[8,y+6.9],[0,y+2]],shade(cloth,-44))+
    p([[0,y],[16,y],[16,y+1.5],[8,y+6.4],[0,y+1.5]],cloth)+
    pen('M3 5.45L8 9.46L13 5.45','9d90ff',0.34)+k.bauble(8,8.94,0.76,gem):'';
  const apron=rock+drape+move(0,y,cap)+move(16,y,scale(-1,1,cap));
  return height===16?apron+move(0,16,scale(1,-1,cap))+move(16,16,scale(-1,-1,cap)):
    k.crop(apron,[0,y,16,height]);
};
