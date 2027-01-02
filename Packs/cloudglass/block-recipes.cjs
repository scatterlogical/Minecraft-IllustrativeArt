'use strict';
const dyes={
  black:'191919',blue:'334cb2',brown:'664c33',cyan:'4c7f99',gray:'4c4c4c',green:'667f33',
  light_blue:'6699d8',light_gray:'999999',lime:'7fcc19',magenta:'b24cd8',orange:'d87f33',
  pink:'f27fa5',purple:'7f3fb2',red:'993333',white:'ffffff',yellow:'e5e533'
};
function haze(k,color) {
  const {r,p,shade,move}=k;
  const band=(start,width,light)=>p([[start,0],[start+width,0],[start+width-16,16],[start-16,16]],shade(color,light));
  const glints=band(1.75,1.35,12)+band(4,0.39,7)+band(9,3.54,9)+band(12.54,0.73,5)+
    p([[4.8,5.2],[7.9,2.1],[7.5,2.95],[6.22,4.09],[6.31,3.85]],shade(color,20));
  return r(0,0,16,16,shade(color,color==='ffffff'?-16:-5))+glints+move(16,0,glints);
}
module.exports=Object.entries(dyes).flatMap(([name,color])=>['','transparent/'].map(folder=>({
  key:'block/'+folder+name+'_cloud_glass',alpha:'translucent',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas('<g opacity="'+(folder?102:163)/255+'">'+haze(k,color)+'</g>');
  }
})));
