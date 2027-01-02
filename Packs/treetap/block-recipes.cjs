'use strict';
function bucket(k,material,face) {
  const {r,panel,bolt,repeat,spin,place}=k;
  const wood=material==='wooden_',clay=material==='ceramic_';
  const color=wood?'82623a':clay?'af7150':'c5c5c7';
  const rim=wood?'544535':clay?'925434':'83838a';
  const lip=r(0,0,11,1,rim)+panel(0,0,11,1,color,0.18);
  if(face==='top')return repeat(4,i=>spin(i*90,5.5,5.5,lip));
  const height=face==='bottom'?11:10;
  const body=wood?k.crop(place(0,0,11,height,k.tile('timber',{color,angle:90,boards:4,groove:3})),[0,0,11,height]):
    r(0,0,11,height,rim)+panel(0,0,11,height,color,0.46)+k.gleam(1,1,9,height-2,clay?0.16:0.47);
  if(face==='bottom')return body+(wood?'':panel(1,1,9,9,rim,0.5,-24)+panel(2,2,7,7,color,0.38));
  const band=y=>r(0,y,11,1,rim)+r(0,y,11,0.21,k.shade(rim,33))+
    repeat(2,i=>bolt(1.39+i*8.22,y+0.52,0.41,wood?'a89768':'dfd6cc'));
  return body+lip+(clay?r(0,1.2,11,0.29,'603a29')+r(0,1.68,11,0.49,'deb481')+r(0,8.8,11,1.2,rim):
    band(wood?1.12:0.8)+band(8.54));
}
function tap(k) {
  const {r,panel,bolt}=k;
  const copper='b75c3d';
  const rail=(x,y,w,h)=>r(x,y,w,h,'803827')+panel(x,y,w,h,copper,0.28);
  const mouth=rail(0,0,1,5)+rail(3,0,1,5)+rail(4,0,4,5)+rail(0,5,5,2)+rail(5,5,5,2)+
    rail(0,7,1,2)+rail(3,7,1,2)+rail(1,8,2,1);
  const mount=rail(10,0,3,4)+rail(13,0,3,4)+rail(12,4,4,3)+rail(12,7,4,1)+
    rail(12,8,1,1)+rail(15,8,1,1)+bolt(14,5.46,1.06,'e18a59');
  return mouth+mount+rail(0,9,2,7)+rail(2,12,2,2)+rail(2,15,7,1)+rail(7,14,2,1)+rail(9,9,2,2);
}
const entries=[];
function add(name,draw) {
  entries.push({key:'block/'+name,alpha:'cutout',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k));
  }});
}
for(const material of ['','ceramic_','wooden_'])for(const face of ['top','side','bottom']) {
  add(material+'bucket_'+face,k=>bucket(k,material,face));
}
add('tap',tap);
module.exports=entries;
