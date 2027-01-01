'use strict';

// Small mechanical assemblies in model units. Use the same silhouette for a cast lip and its recess.
module.exports=function instrument(k) {
  const {p,r,move,shade,facets,disk,repeat,bolt,trim,pen,gleam,spin}=k;
  function casting(points,c,lip=0.8,face=c,depth=40) {
    const centre=axis=>points.reduce((sum,q)=>sum+q[axis],0)/points.length;
    const x=centre(0),y=centre(1);
    const inner=points.map(([a,b])=>[x+(a-x)*lip,y+(b-y)*lip]);
    return move(0.12,0.32,p(points,'11101a',0.52))+facets(points,inner,c,depth,face);
  }
  function pipe(d,c,width=1) {
    return move(0.12,0.24,pen(d,'17171d',width+0.24))+pen(d,shade(c,-41),width)+
      move(-0.08,-0.09,pen(d,c,width*0.69))+move(-0.18,-0.15,pen(d,shade(c,47),width*0.26));
  }
  function lens(x,y,w,h,c,level=1) {
    const frame=shade(c,-67);
    return k.blank(x,y,w,h,frame,0.27,-30)+r(x+0.25,y+0.29,w-0.5,h-0.58,'161823')+
      r(x+0.28,y+0.32+(h-0.64)*(1-level),w-0.56,(h-0.64)*level,c)+
      r(x+0.29,y+0.3,(w-0.58)*0.21,h-0.6,'c8f3ff',0.33)+
      r(x+w*0.7,y+0.29,w*0.13,h-0.58,'12172b',0.22)+gleam(x+0.32,y+0.43,w*0.61,h*0.33,0.62);
  }
  function wheel(x,y,size,angle,c) {
    const rim=disk(0,0,5,'25202a',12,32)+disk(0,0,4.68,c,12,46,0.57)+disk(0,0,3.65,'29232b',12,-33);
    const spokes=repeat(5,i=>spin(i*72+angle,0,0,trim(-0.51,-3.86,1.02,3.92,c)));
    return move(x,y,k.scale(size/5,size/5,rim+spokes+disk(0,0,1.65,c,8,46)+bolt(0,0,1,'c8bd9c')));
  }
  return {casting,pipe,lens,wheel};
};
