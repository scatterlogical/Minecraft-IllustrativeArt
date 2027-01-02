'use strict';

// Borders on the outside of each multiblock, as seen from the display.
const edges={
  normal:'udlr',middle:'',vertical:'lr',horizontal:'ud',
  side_u:'u',side_d:'d',side_l:'l',side_r:'r',
  corner_l:'udl',corner_r:'udr',corner_u:'ulr',corner_d:'dlr',
  corner_ul:'ul',corner_ur:'ur',corner_dl:'dl',corner_dr:'dr'
};

function screen(k,frame,front) {
  const {fill,r,p,repeat,spin,bolt}=k;
  const face=front?'10171e':'2c343a';
  // One diagonal period in either direction. A neutral centre leaves the live readout legible.
  const sheen=repeat(3,i=>k.move((i-1)*16,0,p([[0,16],[16,0],[20.6,0],[4.6,16]],'90aec5',0.043)+
    p([[6,16],[22,0],[23.24,0],[7.24,16]],'90aec5',0.026)));
  const rim=repeat(4,i=>{
    if(!frame.includes('urdl'[i]))return '';
    const lip=['616c73','3d4851','313b44','56616b'][i];
    return spin(90*i,8,8,r(0,0,16,1.46,'171922')+r(0,0,16,1.12,'3d444d')+
      r(0,0,16,0.32,lip)+r(0,0.94,16,0.23,front?'2a6573':'333941'));
  });
  const caps=repeat(4,i=>{
    if(!frame.includes('lurd'[i])||!frame.includes('urdl'[i]))return '';
    return spin(90*i,8,8,p([[0,0],[2.86,0],[2.4,1.42],[1.42,2.4],[0,2.86]],'202834')+
      p([[0,0],[2.63,0],[2.1,1.36],[1.36,2.1],[0,2.63]],'485463')+
      spin(-90*i,1.04,1.04,bolt(1.04,1.04,0.72,'82878b')));
  });
  return fill(face)+sheen+rim+caps;
}

module.exports=Object.entries(edges).flatMap(([name,frame])=>[false,true].map(front=>({
  key:'block/'+name+(front?'_front':''),alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(screen(k,frame,front));
  }
})));
