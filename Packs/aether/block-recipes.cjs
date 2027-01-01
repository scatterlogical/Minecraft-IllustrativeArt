'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const models=require('./model-inputs.json');
const garden=require('./garden.cjs');
const masonry=require('./masonry.cjs');
const craft=require('./skyroot.cjs');
const altar=require('./altar.cjs');

const cutouts=new Set(('skyroot_door_top skyroot_trapdoor door lock treasure exclamation berry_bush berry_bush_stem '+
  'potted_berry_bush potted_berry_bush_stem golden_oak_sapling skyroot_sapling white_flower purple_flower '+
  'ambrosium_torch').split(' '));
const translucent=new Set(('aerogel aether_dirt_path_side quicksoil_glass quicksoil_glass-ctm '+
  'quicksoil_glass_pane_top '+
  'aether_portal cold_aercloud golden_aercloud blue_aercloud').split(' '));

module.exports=collection(models,face=>{
  for(const key of models.keys) {
    const [folder,name]=key.split('/');
    const alpha=cutouts.has(name)||name.endsWith('_leaves')?'cutout':translucent.has(name)?'translucent':'opaque';
    const design=folder==='utility'?altar:folder==='dungeon'||folder==='miscellaneous'?masonry:
      name.startsWith('skyroot_')||name.startsWith('quicksoil_glass')?craft:garden;
    face(key,alpha,(ctx,i,phase)=>design(ctx,name,phase));
  }
});
