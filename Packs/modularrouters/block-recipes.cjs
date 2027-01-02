'use strict';
function port(k,open) {
  const {panel,r,bolt}=k;
  return r(6,6,4,4,'4a454a')+panel(6,6,4,4,'7e7e80',0.37)+
    (open?panel(6.62,6.62,2.76,2.76,'262532',0.37,-16):bolt(8,8,1.38,'abaaa8'));
}
function router(k,part,frame=-1) {
  const {r,fill,panel,p,bolt,repeat,spin,gleam}=k;
  const around=draw=>repeat(4,i=>spin(i*90,8,8,draw(i)));
  if(part==='template_frame')return fill('0b0b11')+around(()=>r(0,0,15,1,'f5f4e8'));
  if(part.startsWith('port_'))return port(k,part==='port_open');
  let body=fill('46424a')+panel(0,0,16,16,'77757a',0.56)+panel(0.89,0.89,14.22,14.22,'b4b3b1',0.49)+
    gleam(1.5,1.6,12,11,0.11)+around(()=>bolt(1.69,1.69,0.58,'858183'));
  if(part==='front'||part==='front_active') {
    // Two opposing pulses traverse six positions per track, jumping the chamfered corners.
    return body+around(i=>{
      const track=panel(4.23,2.69,7.54,1.56,'3f3840',0.23,-24)+panel(4.63,3,6.74,0.99,'691e22',0.18);
      const offset=(frame+3+12-6*(i%2))%12;
      if(frame<0||offset>=6)return track;
      const x=5.42+1.03*offset;
      return track+panel(x-0.78,3,1.56,0.98,'f83d20',0.19)+r(x-0.34,3.12,0.68,0.57,'ffe393');
    })+panel(5.47,5.47,5.06,5.06,'747178',0.36)+port(k,false);
  }
  if(part==='side')body+=repeat(2,i=>spin(i*180,8,8,
    repeat(3,j=>panel(3.9+j*0.33,3.04+j*0.87,8.2-j*0.66,0.61,'787679',0.16,-32))));
  if(part==='top')body+=around(()=>p([[3,3],[7.4,3],[7.4,3.23],[3.29,3.45],[3.09,6.9]],'848385'));
  if(part==='back')body+=around(()=>panel(3,3,3.4,1.1,'6d6970',0.21)+panel(3,3.9,1.1,2.5,'6d6970',0.2));
  if(part==='bottom')body+=panel(3.3,3.3,9.4,9.4,'89878a',0.63);
  if(part==='other')return body;
  return body+port(k,false);
}
const names=['front','front_active','back','top','bottom','side','other','port_closed','port_open','template_frame'];
module.exports=names.map((name,i)=>({
  key:'block/'+(i<7?'modular_router_':'')+name,alpha:name.startsWith('port_')?'cutout':'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx),frames=Array.from({length:12},(_,j)=>j);
    return name==='front_active'?k.animate(12,{frametime:2,frames},j=>router(k,name,j)):k.atlas(router(k,name));
  }
}));
