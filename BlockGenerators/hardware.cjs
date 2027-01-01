const {polygon,rectangle,move,turn,shade,facets,bevel}=require('./core.cjs');
const {regular,compose}=require('./surface.cjs');
const outline=points=>'M'+points.map(pair=>pair.join(' ')).join('L')+'Z';
function disk(x,y,r,color,sides=10,depth=32,edge=r*0.19,phase=0) {
  return facets(regular(x,y,r,sides,phase),regular(x,y,r-edge,sides,phase),color,depth);
}
function bolt(x,y,r,color,sides=5) {
  return polygon(regular(x,y+r*0.22,r*1.07,sides),'1e1514',0.49)+
    disk(x,y,r,color,sides,33,r*0.28)+polygon(regular(x-r*0.1,y-r*0.12,r*0.3,sides),'fff8dd',0.78);
}
function rim(r,hole,color,sides,depth) {
  const body=disk(64,64,r,color,sides,depth,3)+disk(64,64,hole+3,color,sides,-depth,3);
  return compose({body,mask:outline(regular(64,64,hole,sides)),reverse:true});
}
// Extruded cross section with constant terminal profiles on connected edges.
function tube(x,y,width,height,color,depth) {
  let body=rectangle(x,y,width,height,shade(color,-depth));
  for(const [fraction,tone] of [[0.87,-0.54],[0.72,0],[0.39,0.86],[0.22,0.42],[0.09,-0.23]]) {
    body+=rectangle(x,y,width*fraction,height,shade(color,tone*depth));
  }
  return body;
}
function strap(x,y,w,h,color,depth,chip=0.57) {
  const lip=Math.min(4,h*0.23,w*0.2);
  const u=x+w*chip,v=y+h-lip;
  return bevel(x,y,w,h,lip,lip,color,depth)+
    polygon([[u-3*lip,v],[u-lip,v-lip*0.6],[u+lip,v-lip],[u+1.6*lip,v],[u+3*lip,v]],
      shade(color,-depth))+
    polygon([[u+lip,v-lip],[u+1.6*lip,v],[u+2*lip,v]],shade(color,depth))+
    polygon([[x+w*0.23,v],[x+w*0.35,y+lip],[x+w*0.45,y+lip],[x+w*0.33,v]],'fff5d8',0.09);
}
// A separate UV face needs metal right out to the corners beneath its clipped trim.
function strapFace(x,y,w,h,color,depth,chip) {
  return rectangle(x,y,w,h,shade(color,-Math.abs(depth)))+strap(x,y,w,h,color,depth,chip);
}
function corners(color,r=5,d=10) {
  let body='';
  for(let i=0;i<4;i++) body+=turn(i*90,bolt(d,d,r,color));
  return body;
}
module.exports={outline,disk,bolt,rim,tube,strap,strapFace,corners};
