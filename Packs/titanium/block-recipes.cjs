'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');

const keys=['creative/top','creative/side_fe','creative/bottom','resource/block','stone_slab_side','stone_slab_top'];
module.exports=collection({keys},face=>{
  const edge='8b348d',rose='db8fd4';
  face('creative/top','opaque',ctx=>{
    const {cap,ring}=ctx.use('composition/workcase');
    const {prism}=ctx.use('pilot/flux');
    return cap(rose)+ring(42,edge)+prism(64,64,35,'edbdea',8);
  });
  face('creative/bottom','opaque',ctx=>{
    const {cap}=ctx.use('composition/workcase');
    return cap(edge)+ctx.use('core').bevel(23,23,82,82,7,7,'773279',-32);
  });
  face('creative/side_fe','opaque',ctx=>{
    const {cap}=ctx.use('composition/workcase');
    const {path}=ctx.use('surface');
    const {move,polygon,bevel}=ctx.use('core');
    const letters='M30 95V35H60V47H42V59H56V70H42V95Z M69 35H99V46H81V58H96V70H81V82H99V94H69Z';
    return cap(edge)+bevel(19,18,90,92,5,6,rose,28)+polygon([[25,23],[103,23],[103,41],[25,77]],'fffaf8',0.31)+
      move(2,3,path(letters,'f2dfea'))+path(letters,'57205c');
  });
  face('resource/block','opaque',ctx=>{
    const {cap}=ctx.use('composition/workcase');
    const {polygon}=ctx.use('core');
    return cap('dedede')+polygon([[10,55],[72,9],[105,9],[10,82]],'ffffff',0.26);
  });
  face('stone_slab_top','opaque',ctx=>ctx.use('rock')({color:'807b79',count:11,depth:12,seed:51}));
  face('stone_slab_side','cutout',ctx=>{
    // Smashing table side faces all sample V 0..3. The wood beneath belongs to a different texture.
    const {polygon,rectangle}=ctx.use('core');
    const {compose}=ctx.use('surface');
    return compose({body:ctx.use('rock')({color:'817e7e',count:12,depth:12,stretch:1.43,seed:51})+
      polygon([[0,0],[128,0],[128,3],[79,3],[64,7],[48,3],[0,3]],'b3b2ad')+
      rectangle(0,20,128,4,'5e5a5b'),mask:'M0 0H128V24H0Z'});
  });
});
