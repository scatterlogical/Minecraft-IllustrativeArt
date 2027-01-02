'use strict';
const entries=[];
const range=n=>Array.from({length:n},(_,i)=>i);
for(const suffix of ['','_off','_on','_top'])entries.push({
  key:'block/spawn_box_block'+suffix,alpha:'opaque',composition:true,draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    const {panel,repeat,spin,bauble,p,fill}=k;
    const rim=fill('17141d')+panel(0,0,16,16,'493d4c',.92)+panel(1,1,14,14,'16141a',.61)+
      panel(2,2,12,12,'88648b',.48)+panel(2.68,2.68,10.64,10.64,'352838',.56)+
      repeat(4,i=>spin(90*i,8,8,bauble(1.94,1.94,.85,'b09ba3')));
    const mask=panel(3.3,3.3,9.4,9.4,'c9a9cc',.76)+panel(4,5,3,2.6,'241a26',.26)+
      panel(9,5,3,2.6,'241a26',.26)+p([[5,12],[5,9],[7,8],[9,8],[11,9],[11,12],[9.5,11],
        [8,11.6],[6.5,11]],'211825');
    const lid=spin(45,8,8,panel(4,4,8,8,'765575',.68)+panel(5,5,6,6,'bd99c2',.78));
    const dim=k.r(3,3,10,10,'180f1b',.86);
    return k.atlas(rim+(suffix==='_top'?lid:mask+(suffix==='_off'?dim:suffix?'':k.crop(dim,[8,3,5,10]))));
  }
});
function liquid(key,count,animation,color,glow,depth,bubbles,alpha=255) {
  const flow=key.endsWith('_flow'),half=key==='potion_flow';
  entries.push({key:'block/soft_fluids/'+key,composition:true,alpha:alpha===255?'opaque':'translucent',draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    return k.animate(count,animation,i=>{
      const phase=key==='magma_still'?i/38:i/count;
      const body=k.tile('fluid',{phase,color,glow,depth,bubbles,flow,bands:flow?4:5,seed:key.charCodeAt(0)*7+(flow?37:0),
        bend:key==='milk_liquid'?.36:.86});
      const art=half?k.crop(body,[0,0,8,16]):body;
      return alpha===255?art:'<g opacity="'+alpha/255+'">'+art+'</g>';
    });
  }});
}
const slow=(frametime,frames=[0,1])=>({frametime,interpolate:true,frames});
const cycle=frametime=>({frametime,interpolate:false,frames:range(32)});
liquid('dragon_breath_liquid',32,cycle(2),'999999','dedede',19,0,242);
liquid('honey_liquid',2,slow(120),'e7900f','ffce54',21,22,227);
liquid('magma_flow',16,{frametime:3},'adadad','e2e2e2',32,8);
liquid('magma_still',20,{frametime:2,frames:range(20).concat(range(19).slice(1).reverse())},
  'ababab','dddddd',32,8);
liquid('milk_liquid',3,slow(40,[0,1,2,1]),'f0f9fa','ffffff',12,0);
liquid('potion_flow',32,{frametime:2},'e6e6e6','ffffff',14,4,184);
liquid('potion_still',32,cycle(2),'d7d7d7','ffffff',21,0,184);
liquid('soup_liquid',2,slow(40),'ada495','cdc3ac',13,7);
liquid('xp_flow',16,{frametime:3},'84ff13','ddff50',22,9);
liquid('xp_still',32,cycle(3),'82ff12','caff45',22,12);
module.exports=entries;
