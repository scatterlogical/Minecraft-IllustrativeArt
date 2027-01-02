'use strict';
// BlockSet uses the same unshaded material on dim and luminous shapes. Preserve invisible joins.
const colours={
  black:'000000',blue:'3d45aa',brown:'825433',cyan:'179c9d',gray:'545554',green:'587513',
  light_blue:'3ab2db',light_gray:'aaabab',lime:'83d90d',magenta:'c74fbc',orange:'f9801d',
  pink:'f28aaa',purple:'8932b8',red:'b12f26',white:'fefffe',yellow:'fecd01'
};
module.exports=Object.entries(colours).map(([name,colour])=>({
  key:'block/'+name+'_luminax_block',alpha:'opaque',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(k.fill(colour));
  }
}));
