'use strict';
module.exports=[{
  key:'block/contraption_claim_block',alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const {fill,panel,p,repeat,spin,bolt,facets,regular,gleam}=k;
    const corner=panel(1,1,6,1.55,'bc863c',0.31)+panel(1,1,1.55,6,'bc863c',0.31)+
      facets([[1,1],[4,1],[6.1,4.9],[4.7,6.2],[1,4]],[[1.4,1.4],[3.6,1.4],[5.6,4.7],[4.6,5.6],[1.4,3.6]],
        'c18b45',38)+bolt(2.69,2.68,1.1,'f0c668');
    const socket=(radius,color)=>facets(regular(8,8,radius,8,Math.PI/8),
      regular(8,8,radius-0.55,8,Math.PI/8),color,39);
    return k.atlas(fill('202434')+panel(0,0,16,16,'505873',0.8)+panel(1.48,1.48,13.04,13.04,'232539',0.45,-22)+
      repeat(4,i=>spin(i*90,8,8,corner))+socket(5.4,'383755')+socket(4.6,'77809b')+socket(3.89,'218cb8')+
      p([[5.12,7.04],[6.89,5.23],[9.16,5.07],[10.86,7.1],[10.3,9.59],[8,10.72],[5.43,9.43]],'50e3fc')+
      gleam(5.36,5.65,3.14,2.96,0.74)+gleam(7.16,5.73,2.53,2.49,0.47));
  }
}];
