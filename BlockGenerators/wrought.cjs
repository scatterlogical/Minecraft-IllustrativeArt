'use strict';
module.exports=function wrought(k,c='393945') {
  const {r,p,shade,move,repeat,pen,bolt}=k;
  const edge=shade(c,-28),light=shade(c,43);
  function rod(x,y,w,h) {
    return r(x,y,w,h,edge)+r(x+0.13,y,w-0.26,h,c)+r(x+0.16,y,w*0.16,h,light);
  }
  function rail(y,w=16,h=0.96,x=0) {
    return r(x,y,w,h,edge)+r(x,y+0.1,w,h-0.29,c)+r(x,y+0.1,w,0.14,light);
  }
  function forged(d,w=0.8) {
    return pen(d,edge,w)+pen(d,c,w*0.72)+move(-0.08,-0.11,pen(d,light,w*0.18));
  }
  function point(x,y,kind='lance') {
    let cap=rod(-0.41,2.17,0.82,1.64);
    if(kind==='acorn')cap+=bolt(0,1.98,1.35,shade(c,16));
    else cap+=p([[-1.21,2.94],[0,0],[1.21,2.94],[0,2.57]],edge)+
      p([[-0.93,2.58],[0,0.42],[0.09,2.25]],light)+p([[0,0.42],[0.97,2.57],[0,2.25]],c);
    return move(x,y,cap+rail(3.02,1.84,0.64,-0.92));
  }
  function curl(x,y,s=1) {
    const d='M0 0L0.46 -3.1 2.44 -5.33 5.87 -5.92 7.18 -4.06 6.72 -1.72 4.34 -1.28 3.63 -2.55 4.93 -3.3';
    return move(x,y,k.scale(s,1,forged(d)));
  }
  function mesh(step,w=0.48) {
    return repeat(2,side=>repeat(1+32/step,i=>{
      const x=i*step-16;
      return k.spin(90*side,8,8,forged('M'+x+' -0.5l17 17',w));
    }));
  }
  return {rod,rail,forged,point,curl,mesh,c,edge,light};
};
