// Refined Storage Mekanism Integration 1.2.0. Cube-all storage and a separate disk drive insert.
'use strict';
const capacities={'64b':'1bd795','256b':'ea795d','1024b':'50d0d9','8192b':'e284de',creative:'282731'};
const storage=label=>'block/chemical_storage_block/'+label+'_chemical_storage_block';
const entries=Object.entries(capacities).map(([label,color],index)=>({
  key:storage(label),alpha:'opaque',distinct:Object.keys(capacities).slice(0,index).map(storage),
  draw:({use})=>use('pilot/rs').chemical(index+1,color)
}));
entries.push({key:'block/disk/chemical_disk',alpha:'cutout',draw:c=>c.use('pilot/rs').insert()});
module.exports=entries;
