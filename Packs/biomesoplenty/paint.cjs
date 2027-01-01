'use strict';
// Share the same bent, tapered strokes across the sapling, crop and climbing forms.
module.exports=function paint({use}) {
  const core=use('core'),surface=use('surface'),hardware=use('hardware');
  const {polygon,move,shade,group}=core;
  const {carving}=use('ribbon');
  function cane(nodes,width,color,rough=0.52,seed=14) {
    const {band}=carving(seed,rough).ribbon(nodes,width,{edge:true});
    return band(-1,1,shade(color,-39))+band(-0.75,0.62,color)+band(-0.65,-0.2,shade(color,24));
  }
  function leaf(x,y,length,angle,color,width=0.38) {
    const w=length*width;
    const outline=[[0,1],[-w,-length*0.38],[-w*0.76,-length*0.72],[w*0.16,-length],
      [w*0.95,-length*0.61],[w*0.81,-length*0.32]];
    const inside=outline.map(([u,v])=>[u*0.83,v*0.84-length*0.09]);
    return move(x,y,group('rotate('+angle+')',polygon(outline,shade(color,-42))+
      polygon(inside,color)+polygon([inside[0],inside[1],inside[2],inside[3],[-w*0.2,-length*0.47]],shade(color,26))));
  }
  function flower(x,y,r,color,heart='ffc452',petals=5,angle=0) {
    let body='';
    for(let i=0;i<petals;i++) {
      body+=leaf(0,0,r*(0.94+0.06*Math.cos(i*5)),angle+i*360/petals,shade(color,11*Math.cos(i)),2.45/petals);
    }
    return move(x,y,body+hardware.disk(0,0,r*0.26,heart,5,32,r*0.09));
  }
  function mask(body,d,id='aperture') {
    const curve='<path clip-rule="evenodd" d="'+d+'"/>';
    return '<defs><clipPath id="'+id+'">'+curve+'</clipPath></defs><g clip-path="url(#'+id+')">'+body+'</g>';
  }
  return {...core,...surface,...hardware,cane,leaf,flower,mask};
};
