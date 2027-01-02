'use strict';
module.exports=['top','side'].map(face=>({
  key:'block/disenchanting_table_'+face,alpha:face==='top'?'opaque':'cutout',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(ctx.use('altar')(k,{
      top:face==='top',height:12,stone:'231c30',gem:'6be2d7',cloth:'48339a'
    }));
  }
}));
