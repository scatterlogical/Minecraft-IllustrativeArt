'use strict';
const recipes=require('../../Workshop/blocks/production.cjs')(
  __dirname,'wave8f','e8ae25d877d8ea1c',{group:'b',kind:'alloy',contrast:13});

const colours={
  enamel:[
    '2e2131','402236','721c30','c42f35','ed4730','ff8b59','a6522d','7a3c2f',
    'e89935','f5ce64','fff69a','ffedbe','fff9e2','466888','a3d2dd','1c5d6f',
    '4ff7ca','33b9a4','874237','da7629','3c3153','967cbb','662846','fa655f'
  ],
  air_mail:['cb4249','b9383f','913240','e3c7ad'],
  shipping_forecast:['534863','dd9134','743934','419c98']
};
for(const recipe of recipes) {
  const name=recipe.key.split('/').at(-1);
  const enamel=name==='enamel';
  recipe.alpha=enamel?'cutout':'opaque';
  recipe.draw=({use})=>use('production/inlays').swatches(colours[name],enamel?8:2,enamel?16:64);
}
module.exports=recipes;
