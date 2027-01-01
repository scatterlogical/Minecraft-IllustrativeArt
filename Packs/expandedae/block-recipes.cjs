// Expanded AE 2.1.1. ExpCraftingUnitModelProvider uses separate unformed faces and powered circuit layers.
'use strict';
const entries=[];
const add=(name,draw,alpha='opaque',checks={})=>entries.push({key:'block/'+name,draw,alpha,...checks});
const bay=c=>c.use('pilot/drivebay');
const flux=c=>c.use('pilot/flux');
const tall='crafting/',shell='835394',ground='311a3d';
const tiers={
  '2':'e5646b','4':'ef7959','8':'ef9956','16':'efbc57','32':'edd155','64':'eeea59',
  '128':'d2ed59','256':'afe752','512':'7ce64b','1k':'65e95d','2k':'54ea73','4k':'57e894',
  '8k':'59eaba','16k':'4adad9','32k':'57c0ed','64k':'68a8ed','128k':'6485ea','256k':'7770eb','512k':'aa70e7'
};
for(const kind of ['corner','hor','ver'])add(tall+(kind==='corner'?'ring_corner':'ring_side_'+kind),
  c=>bay(c).ring(kind,'46284f','b576c7'),kind==='corner'?'opaque':'cutout');
for(const unit of [true,false])add(tall+(unit?'unit_base':'light_base'),c=>bay(c).base(ground,unit));
add(tall+'exp_crafting_unit',c=>bay(c).cpu('unit',shell,shell,ground));
const bank=tall+'exp_crafting_accelerator_';
function processor(c,color,overlay) {
  return overlay?bay(c).leads(color):bay(c).cpu('accelerator',color,shell,ground);
}
for(const overlay of [false,true]) {
  const suffix=overlay?'_light':'',alpha=overlay?'cutout':'opaque';
  for(const [tier,color] of Object.entries(tiers))add(bank+tier+suffix,c=>processor(c,color,overlay),alpha);
  const animation={frametime:20,interpolate:true};
  add(bank+'1m'+suffix,c=>{
    const frames=Array.from({length:38},(_,i)=>{
      const hue=4.75*Math.min(i,38-i)/19;
      return [processor(c,bay(c).spectrum(hue),overlay)];
    });
    return {...c.sheet(frames),mcmeta:{animation}};
  },alpha,{animation,frameCount:38});
}
for(const side of ['front','side','top']) {
  const name='exp_io_port_'+side;
  const regions=side==='top'?[[3,5,13,13]]:[[4,3,12,7],[2,10,6,15]];
  add(name+'_off',c=>bay(c).port(side,false));
  add(name,c=>bay(c).port(side,true,'d4d6dc'),'opaque',{state:{other:'block/'+name+'_off',regions}});
}
const provider='exp_pattern_provider';
for(const [suffix,face] of Object.entries({'':'all',_alternate:'back',_alternate_arrow:'arrow',
  _alternate_front:'front'}))add(provider+suffix,c=>bay(c).provider(face,'919099'));
add('generics/side',c=>flux(c).housing(36));
add('generics/front',c=>flux(c).housing());
add('generics/back',c=>flux(c).housing()+flux(c).socket(64,69,30,'828691'));
add('generics/top',c=>flux(c).lid());
add('generics/bottom',c=>flux(c).lid('777b95','a8a8b0'));
module.exports=entries;
