'use strict';
// One local coordinate system per drawing, including the large machine UVs. A model texel is eight units.
module.exports=function winding({use}) {
  const hardware=use('hardware'),core=use('core'),stock=use('legacy/rolling-stock');
  const {rectangle,polygon,shade,bevel,group,move,turn}=core;
  const {steel,brass,copper,black,iron,rolled,surround}=stock;
  const {bolt,tube}=hardware;
  const {fit,clip,board}=stock.compose();
  const box=(x,y,w,h,color)=>rectangle(x*8,y*8,w*8,h*8,color);
  const slot=(x,y,w,h,body)=>fit(x*8,y*8,w*8,h*8,body);
  const mount=(x,y,w,h,metal,depth=25)=>{
    const edge=Math.min(5,w*1.25,h*1.25);
    return box(x,y,w,h,shade(metal,-42))+bevel(x*8,y*8,w*8,h*8,edge,edge,metal,depth);
  };
  const boardwalk=(color='603e29',count=3,angle=0)=>use('timber')({
    color,boards:count,angle,grain:2,chipping:0.8,depth:21
  });
  const facing=(metal=brass,wood,angle)=>boardwalk(wood,3,angle)+surround(0,metal,15);
  const cover=(color,trim=color)=>rolled(color)+surround(0,trim,12,false);
  // The glint runs along the outside of each winding. Fixed pitch keeps it in phase on wraparound faces.
  function coil(x,y,w,h,count=8,color=copper) {
    const u=x*8,v=y*8,width=w*8,height=h*8,pitch=height/count;
    let body=rectangle(u,v,width,height,shade(color,-63));
    for(let i=0;i<count;i++) {
      const top=v+i*pitch,base=top+pitch;
      const tint=shade(color,(i%2?4:9));
      const highlight=0.05*Math.sin(1.31*i);
      body+=tube(u,top,width,pitch-1,tint,48)+
        polygon([[u,top],[u+width,top],[u+width*0.8,top+pitch*0.26],[u+width*0.14,top+pitch*0.2]],
          'ffddab',0.38)+
        polygon([[u,base],[u+width*0.14,base-pitch*0.2],[u+width*0.86,base-pitch*0.31],[u+width,base]],
          '521f20',0.46)+
        polygon([[u+(0.18+highlight)*width,top+pitch*0.59],[u+width*(0.25+highlight),top+pitch*0.15],
          [u+width*(0.51+highlight),top+pitch*0.19],[u+width*(0.39+highlight),top+pitch*0.58]],'fff5bd',0.72);
    }
    return body;
  }
  function stator(width,outer=brass) {
    let body=rectangle(0,0,128,128,black);
    for(let i=0;i<4;i++) {
      const winding=group('translate(128 0) rotate(90)',coil(0,width, width,16-2*width,Math.round(13-width*1.8)));
      body+=turn(90*i,winding+mount(0,0,width,width,outer)+
        bolt(width*4,width*4,width*1.9,shade(outer,17)));
    }
    return body;
  }
  function frame(x,y,w,h,color,depth=25) {
    return move(8*x,8*y,mount(0,0,w,h,color,depth)+mount(1,1,w-2,h-2,shade(color,-23),-depth));
  }
  return {...core,...hardware,...stock,fit,clip,board,box,slot,mount,frame,boardwalk,cover,facing,coil,stator};
};
