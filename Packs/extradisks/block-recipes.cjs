// Extra Disks 4.0.15. The 16-unit cube faces and three client-registered disk inserts are distinct designs.
'use strict';
const entries=[];
const tint={orange:'dd7941',yellow:'efb832',lime:'65d925',cyan:'2bd4e0',pink:'f567d0',red:'fa434d',
  rose:'ef3566',green:'599636',infinite:'282637'};
const series={
  item:{'256k':'orange','1024k':'yellow','4096k':'lime','16384k':'cyan','65536k':'pink','262144k':'red',
    '1048576k':'lime',infinite:'infinite'},
  fluid:{'16384b':'yellow','65536b':'rose','262144b':'pink','1048576b':'green',infinite:'infinite'},
  chemical:{'65536b':'yellow','262144b':'rose','1048576b':'pink','8388608b':'green',infinite:'infinite'}
};
const labels={item:'837b88',fluid:'368493',chemical:'535059'};
for(const [type,variants] of Object.entries(series)) {
  let level=0;
  for(const [capacity,hue] of Object.entries(variants)) {
    const count=capacity==='infinite'?0:++level;
    const key='block/'+capacity+'_'+type+'_storage_block';
    entries.push({key,alpha:'opaque',draw:c=>c.use('pilot/rs').storage(type,count,tint[hue])});
  }
  // ClientExtraDisks enables the chemical insert when both Mekanism and its RS integration are loaded.
  entries.push({key:'block/disk/'+type+'_disk',alpha:'cutout',draw:c=>c.use('pilot/rs').insert(labels[type])});
}
entries.push({key:'block/advanced_machine_casing',alpha:'opaque',draw:c=>{
  const {bevel,polygon}=c.use('core'),{radial}=c.use('pilot/flux');
  const vane=bevel(7,7,82,27,4,4,'889add')+
    polygon([[12,11],[44,11],[26,29],[12,29]],'d2e1ff',0.53)+c.use('hardware').bolt(76,20,6,'687dce');
  return c.use('composition/terminal').cover('5e65ab')+radial(vane)+bevel(35,35,58,58,7,6,'363541',-26);
}});
module.exports=entries;
