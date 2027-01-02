'use strict';
// The steel rail crops three different 2x2 swatches along row 12, stretched along the track.
function extrusion(k,material) {
  const {r,p,repeat}=k;
  const steel=(x,y,w,h)=>{
    const colors=material?['a93200','b63700','792d00']:['e5e5e9','fcfcfd','c3c3cb'];
    return r(x,y,w,h,colors[0])+r(x,y,w,h*0.24,colors[1])+r(x,y+h*0.79,w,h*0.21,colors[2])+
      (y===22?'':p([[x+w*0.43,y],[x+w*0.58,y],[x+w*0.35,y+h],[x+w*0.31,y+h]],colors[1]));
  };
  return (material?r(0,0,32,32,'661d00'):'')+steel(0,0,11,5)+steel(11,0,11,2)+
    steel(12,3,3,2)+steel(16,3,3,2)+steel(22,4,3,4)+steel(0,8,32,1)+
    steel(0,12,26,4)+repeat(3,i=>r(i*4,12,2,2,
      (material?['b73500','a83200','912900']:['fdfdfe','e2e2e6','d2d3da'])[i]))+
    steel(0,17,24,4)+steel(0,22,24,6)+steel(31,21,1,11)+r(17,30,1,1,material?'b73500':'ffffff');
}
function runners(k,material) {
  const {r,p,repeat}=k;
  return {w:256,h:384,body:k.scale(8,8,repeat(8,i=>{
    const x=i*4;
    return r(x,0,4,48,material?'8b3309':'fdfdfd')+r(x,0,2,48,material?'7a3309':'eaeaf0')+
      p([[x,27-i],[x+1.72,24-i],[x,38-i]],material?'743209':'dedee3');
  }))};
}
function samples(k,rail) {
  const colors=['5bbcf4','f8dd72',rail?'536174':'ffffff','43e88d','f48686',rail?'b4d4e1':'ffffff'];
  return k.repeat(6,i=>k.r([0,2,4,0,2,0][i],[0,0,0,2,2,4][i],2,2,colors[i]));
}
function net(k) {
  const wire=k.repeat(8,i=>k.r(i*2,0,0.71,16,'55585c')+k.r(0,i*2,16,0.71,'55585c')+
    k.r(i*2,0,0.21,16,'73767c'));
  return '<g opacity="0.392157">'+k.r(0,0,16,16,'101215')+wire+'</g>';
}
const sheets={bm_steel_center_beam:k=>samples(k,false),bm_steel_rail:k=>samples(k,true),
  standard_track_dyed:k=>extrusion(k,false),standard_track_dyed_s:k=>extrusion(k,true),
  track_netting:net,white_planks:k=>k.tile('timber',{boards:4,color:'f1f1f1',depth:13,seed:4}),
  bobsled_track:k=>runners(k,false),bobseld_track_s:k=>runners(k,true)};
module.exports=Object.entries(sheets).map(([id,draw])=>({
  key:'block/track/'+id,composition:true,
  alpha:id==='track_netting'?'translucent':id==='standard_track_dyed'||id.startsWith('bm_')?'cutout':'opaque',
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return id.startsWith('bob')?draw(k):k.atlas(draw(k),id.startsWith('standard')?32:16);
  }
}));
