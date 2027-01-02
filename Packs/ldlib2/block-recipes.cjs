'use strict';
const base='block/machine_coil_cupronickel';
function face(k,bloom,x,y) {
  const {r,p,repeat,shade,move}=k;
  const width=16-2*x,height=16-2*y;
  const metal=bloom?'f9942b':'ab6d51';
  const braid=repeat(5,i=>{
    const pitch=16/5;
    const c=shade(metal,[0,9,-3,6,0][i]);
    return move(i*pitch,0,r(0,0,pitch,16,bloom?'ad470e':'523026')+
      r(0.13,0,pitch-0.38,16,c)+r(0.16,0,0.42,16,shade(c,29))+
      r(pitch-0.66,0,0.4,16,shade(c,-32))+
      move(0,[0,-0.74,-1.24,0.68,0][i],p([[0.14,6.5],[pitch-0.25,5.17],[pitch-0.25,8.07],[0.14,9.23]],
      bloom?'fff5a9':'ffce9c',0.51)+
      (i%2?'':p([[0.18,5.05],[1.02,4.53],[0.55,6.1],[0.18,6.41]],'fff4ca',0.57))));
  });
  const shadow=y?r(0,1,16,2.1,'2c1918',0.45)+r(0,12,16,3,'2c1918',0.41)+r(0,13.5,16,1.5,'291615',0.37):'';
  const casework=r(0,0,16,16,'211c1b')+(y?r(0,0,16,0.51,'574f49')+r(0,15,16,0.29,'483d35'):'');
  const body=!x&&!y?braid:k.crop(braid+shadow,[x,y,width,height]);
  return bloom?'<g opacity="0.85">'+body+'</g>':casework+body;
}
module.exports=['','_bloom','_ctm','_bloom_ctm'].map(suffix=>{
  const key=base+suffix,bloom=suffix.includes('bloom'),atlas=suffix.endsWith('_ctm');
  return {key,composition:true,alpha:bloom?'translucent':'opaque',draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const tile=(x,y)=>face(k,bloom,x,y);
    if(atlas)return k.atlas(tile(0,0)+k.move(16,0,tile(1,0))+k.move(0,16,tile(0,1))+
      k.move(16,16,tile(0,0)),32);
    const info={connection:'ldlib2:'+key+'_ctm'};
    if(bloom)info.emissive=true;
    return {...k.atlas(tile(1,1)),mcmeta:{ldlib2:info}};
  }};
});
