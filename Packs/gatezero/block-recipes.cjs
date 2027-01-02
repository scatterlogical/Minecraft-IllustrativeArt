'use strict';
// Every cuboid uses a whole enamel chip. Edge contrast must survive the narrow grille slats.
const enamel=[
  '251e2c','442839','7f2636','bd3039','e84e36','eb925c','a05536','6b3426',
  'efa335','ffdb77','fff199','ffe6b2','fff7e7','4c668b','a5d3e4','155261',
  '69e6d0','3fafa1','864435','d88134','392f4c','8465a1','732641','f35b65'
];
const chips={air_mail:['bd3039','e84e36','782338','ffeab9'],
  shipping_forecast:['392f4c','efa335','864435','155261']};
module.exports=['enamel',...Object.keys(chips)].map(name=>({
  key:'block/'+name,alpha:name==='enamel'?'cutout':'opaque',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const paints=chips[name]||enamel,cols=paints===enamel?8:2;
    const sheet=paints.map((color,i)=>{
      const paint=k.fill(k.shade(color,-21))+k.panel(0,0,16,16,color,0.58,15)+
        k.p([[0.6,9],[6.1,0.6],[8.35,0.6],[0.6,11.7]],'fff5db',0.083)+
        k.p([[11,15.42],[15.45,10.4],[15.45,15.45]],'231932',0.07);
      return k.move(i%cols*16,Math.floor(i/cols)*16,paint);
    }).join('');
    return cols===8?k.atlas(sheet,128):k.atlas(k.scale(0.5,0.5,sheet));
  }
}));
