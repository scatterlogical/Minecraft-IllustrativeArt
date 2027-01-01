'use strict';
// Rail heads at 26 and 102 meet the vanilla 128x straight and corner profiles.
// One swept cross-section serves turnouts, third rails and crossings.
module.exports=function permanentWay(use,material,route) {
  const {polygon,move,group,shade,turn,rectangle}=use('core');
  const {repeat}=use('decor/instruments');
  const {strap}=use('hardware');
  const electric=material.includes('electric'),speed=material.includes('high_speed');
  const abandoned=material==='abandoned',reinforced=material==='reinforced',strapIron=material==='strap_iron';
  const exposed=speed?'d6a641':reinforced?'57476c':strapIron?'967340':'999896';
  const backing=speed||reinforced?'777781':abandoned?'796447':'634d38';
  const mirrorX=art=>group('translate(128 0) scale(-1 1)',art);
  const mirrorY=art=>group('translate(0 128) scale(1 -1)',art);
  const straight=offset=>[[offset,0],[offset,128]];
  const bend=offset=>Array.from({length:10},(_,i)=>{
    const a=i*Math.PI/18,r=128-offset;
    return [128-r*Math.cos(a),128-r*Math.sin(a)];
  });
  function span(curved,offset,color,width=20,dim=false) {
    const line=curved?bend:straight;
    const ink=dim?shade(color,-43):color;
    const strip=(left,right,c)=>polygon(line(offset+left*width).concat(line(offset+right*width).reverse()),c);
    return strip(-.5,.5,shade(ink,-92))+strip(-.37,.39,shade(ink,-38))+
      strip(-.25,.22,ink)+strip(-.25,-.09,shade(ink,27));
  }
  const rails=(curved,dim=false)=>{
    const rail=x=>span(curved,x,exposed,20,dim);
    const pickup=electric?span(curved,64,'c17842',17,dim):'';
    return rail(26)+rail(102)+pickup;
  };
  const sleeper=(i,broken=false)=>{
    const wood=shade(backing,[-4,3,-2,4][i]);
    const board=(x,w)=>strap(x,-10,w,20,shade(wood,-39),16)+strap(x+3,-7,w-6,14,wood,20);
    return broken?(i===1?board(6,44)+board(78,44):i===2?board(27,95):board(6,116)):board(6,116);
  };
  const ties=repeat(4,i=>move(0,16+32*i,group('rotate('+[1,-1.4,.7,-.8][i]+' 64 0)',
    sleeper(i,abandoned))));
  const outfit=route==='outfitted'?rectangle(35,0,58,128,shade(backing,-40))+
    repeat(7,i=>strap(34,1+i*18,60,18,backing,22)):'';
  if(route==='corner') {
    const fan=repeat(3,i=>group('rotate('+(16+i*29)+' 128 128)',move(0,128,sleeper(i,abandoned))));
    return fan+rails(true);
  }
  if(route==='junction')return ties+turn(90,ties)+rails(false)+turn(90,rails(false));
  const switched=route.endsWith('_switched');
  if(route.startsWith('turnout')) {
    const fork=switched?rails(false,true)+rails(true):rails(true,true)+rails(false);
    return ties+(route.includes('south')?mirrorY(fork):fork);
  }
  if(route.startsWith('wye')) {
    const upper=route.includes('east')!==switched;
    const fork=rails(true,upper),other=mirrorY(rails(true,!upper));
    const alignment=upper?fork+other:other+fork;
    return ties+(route.includes('west')?mirrorX(alignment):alignment);
  }
  if(!['straight','outfitted','0','1'].includes(route))throw Error(route);
  return (route==='1'?mirrorX(mirrorY(ties)):ties)+outfit+rails(false);
};
