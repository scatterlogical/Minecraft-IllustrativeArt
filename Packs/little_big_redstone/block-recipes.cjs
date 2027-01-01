'use strict';
const recipes=require('../../Workshop/blocks/production.cjs')(
  __dirname,'wave8c','7bbaa4059bb72b8a',{group:'b',kind:'alloy',contrast:13});

const designs={...require('./details.json'),...require('./accents.json')};
const colours={
  red:'c6343b',green:'44822f',blue:'3f57b5',purple:'8940af',magenta:'bf4695',pink:'f787af',white:'dadade',
  gray:'62606b',light_gray:'adaeb6',brown:'884d33',orange:'ed7f28',lime:'7bbb35',yellow:'dca92b',cyan:'2fa396',
  light_blue:'5ca7dc',black:'383540'
};
for(const recipe of recipes.filter(r=>r.key.startsWith('block/microchip/top/'))) {
  const {metadata,grid}=designs[recipe.key];
  const color=colours[recipe.key.split('/').at(-1)];
  recipe.alpha='opaque';
  recipe.draw=context=>({...context.use('production/b').circuit(context,color,grid[3]),mcmeta:metadata});
}
module.exports=recipes;
