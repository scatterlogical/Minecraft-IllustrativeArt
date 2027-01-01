'use strict';

// Side jambs are shared by neighbouring windows. The cross rails disappear on a vertical join.
module.exports=function window({use},design,color) {
  const {rectangle,polygon,shade,turn,group,move,bevel}=use('core');
  const {tube}=use('hardware');
  const {carving}=use('ribbon');
  const dark=shade(color,-35),lit=shade(color,25);
  const lead='a6bec3';
  const stock=use('timber')({color,boards:1,grain:2,seed:9,groove:15,depth:22,chipping:0.72});
  const prelude='<defs><clipPath id="stock"><rect width="128" height="128"/></clipPath>'+
    '<g id="timber" clip-path="url(#stock)">'+stock+'</g></defs>';
  const rail=(x,y,w,h)=>move(x,y,group('scale('+w/128+' '+h/128+')','<use xlink:href="#timber"/>'));
  const post=(x,w)=>turn(90,rail(0,128-x-w,128,w));
  const reflection=(x,y,s=1)=>move(x,y,group('scale('+s+')',
    polygon([[0,13],[11,0],[18,-1],[15,5],[1,17]],'e0fffb',0.85)+
    polygon([[10,13],[21,4],[19,10],[13,15]],'c8e6ef',0.78)));
  const foot=(x,y,size)=>bevel(x-size/2,y-size/2,size,size,2,2,lit,25);
  const bar=(x,w)=>tube(x,0,w,128,lead,23);
  const head=rail(0,0,128,15);
  const joint=polygon([[0,0],[17,0],[13,13],[0,18]],dark)+
    polygon([[0,0],[15,0],[11,10],[0,15]],lit);
  let ground='';
  switch(design) {
    case 'bars':
      for(const x of [0,32,64,96,128])ground+=post(x-6,12);
      for(const y of [0,64,128]) {
        for(const x of [0,64])ground+=rail(x+5,y-5,22,10)+rail(x+37,y+27,22,10);
      }
      break;
    case 'covered': {
      // The paper is continuous across a vertical join. Rails keep their phase through the whole run.
      const paper=(x,y,h)=>move(x,y,group('scale(1 '+h/64+')',
        polygon([[4,4],[59,4],[53,10],[25,12],[12,21],[9,45],[4,60]],'b0926c',0.35)+
        polygon([[13,52],[32,14],[26,36],[52,19],[49,41],[39,53]],'fff4e1',0.44)));
      return {prelude,ground:rectangle(0,0,128,128,'f0ddba'),cell(mask) {
        const top=mask&1,bottom=mask&4;
        let panels='';
        for(const x of [0,64]) {
          if(top)panels+=paper(x,-40,64);
          panels+=paper(x,24,top||bottom?64:80);
          if(bottom)panels+=paper(x,88,64);
        }
        if(top||bottom)panels+=rail(0,18,128,12)+rail(0,82,128,12);
        panels+=post(57,14)+post(0,mask&8?5:11)+post(mask&2?123:117,mask&2?5:11);
        if(!top)panels+=rail(0,0,128,bottom?29:24);
        if(!bottom)panels+=turn(180,rail(0,0,128,top?39:24));
        return panels;
      }};
    }
    case 'diagonal':
      for(const sum of [0,64,128,192,256]) {
        const line=(a,b,tone)=>polygon([[sum+a,0],[sum+b,0],[sum+b-128,128],[sum+a-128,128]],tone);
        ground+=line(-10,10,dark)+line(-10,6,color)+line(-10,-6,lit);
      }
      ground+=polygon([[41,17],[58,0],[70,0],[93,22],[78,21],[62,38]],dark)+
        polygon([[43,14],[58,0],[70,0],[89,18],[80,16],[62,33]],color)+
        polygon([[49,16],[60,2],[61,20],[54,21]],lit)+foot(64,13,10);
      break;
    case 'rounded':
      ground=reflection(46,40,0.87)+reflection(71,76,0.57);
      break;
    case 'swirling': {
      // A continuous carved S on tall windows. Close a loose end with a tighter spiral at either cap.
      const coil=(points,width)=>{
        const {band}=carving(7,0.54).ribbon(points,width,{edge:true});
        return move(1,3,band(-1.12,1.1,dark))+band(-1,1,color)+band(-0.96,-0.53,lit)+
          band(0.64,1,shade(color,-17));
      };
      const vine=coil([[64,-12],[64,11],[88,19],[108,41],[96,65],[69,74],[42,75],[20,62],[24,43],
        [36,28],[54,26],[63,41,0.76],[51,53,0.3]],14);
      const bridge=coil([[64,140],[64,117],[38,115],[21,102],[23,88],[45,73]],13);
      const knot=coil([[96,62],[103,90],[79,106],[60,104],[49,93,0.66],[60,83,0.23]],12);
      const eye=coil([[115,67],[97,93],[65,106],[36,89],[23,62],[32,37],[56,24],[83,30],[89,53],
        [78,70],[57,71],[48,58,0.65],[57,46,0.28]],15);
      return {prelude,cell(mask) {
        const top=!!(mask&1),bottom=!!(mask&4);
        const cross=top&&bottom?vine+bridge:!top&&!bottom?eye:top?vine+knot:turn(180,vine+knot);
        return cross+post(0,16)+post(112,16)+
          (top?'':head)+(bottom?'':turn(180,head));
      }};
    }
    case 'large':
      ground=reflection(32,31,1.1)+reflection(79,83,0.76);
      break;
    case 'slim':
    case 'panes':
      for(const x of [20,75])ground+=reflection(x+3,27,0.85)+reflection(x+17,86,0.64);
      if(design==='slim')ground+=post(56,16);
      if(design==='panes')ground+=bar(57,14)+turn(90,bar(-7,14)+bar(121,14));
      break;
    case 'tiles':
      for(const x of [0,64])for(const y of [0,64])ground+=reflection(x+22,y+22,0.73);
      for(const x of [0,64,128])ground+=bar(x-6,12)+turn(90,bar(x-6,12));
      break;
    default:throw Error(design);
  }
  return {prelude,ground,cell(mask) {
    let trim='';
    const upright=['rounded','large','slim','panes','diagonal'].includes(design);
    if(upright) {
      const width=design==='rounded'?33:design==='slim'||design==='diagonal'?16:13;
      for(const side of [0,180]) {
        const x=width;
        const leaded=['large','slim','panes'].includes(design);
        trim+=turn(side,post(0,x)+(leaded?bar(x,7):''));
        if(design==='rounded')trim+=turn(side,tube(x-9,0,14,128,shade(color,-9),20));
      }
    }
    for(let side=0;side<4;side++) {
      const open=mask&(1<<side),next=(side+1)%4;
      const inner=open&&(mask&(1<<next))&&!(mask&(16<<side));
      if(inner)trim+=turn(90*next,joint);
      if(open||upright&&side%2)continue;
      const strip=design==='rounded'?rail(0,0,128,31):head;
      trim+=turn(side*90,strip);
      if(design==='rounded') {
        const shoulder=polygon([[27,26],[59,26],[43,39],[35,55],[26,47]],dark)+
          polygon([[27,19],[58,29],[41,36],[33,53]],color)+polygon([[34,30],[49,29],[39,34],[32,44]],lit);
        trim+=turn(side*90,shoulder+group('translate(128 0) scale(-1 1)',shoulder));
      }
      if(design==='large'||design==='slim'||design==='panes') {
        const inset=design==='slim'?16:13;
        trim+=turn(side*90,turn(90,tube(15,inset,7,128-inset*2,lead,23)));
      }
    }
    return trim;
  }};
};
