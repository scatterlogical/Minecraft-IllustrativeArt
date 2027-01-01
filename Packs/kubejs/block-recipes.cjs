'use strict';
const recipes=require('../../Workshop/blocks/production.cjs')(
  __dirname,'wave8e','0a681960d39bedc2',{group:'b',kind:'alloy',contrast:13});

const indicators={
  ancient_stone_cell:'24443f',
  andesite_cell:'adadb2',
  basalt_cell:'5b5b5b',
  black_cell:'232323',
  blackstone_cell:'474356',
  blue_cell:'215ced',
  brown_cell:'da6311',
  calcite_cell:'eae9e3',
  clay_cell:'c2c8d2',
  cobbled_deepslate_cell:'49494e',
  cyan_cell:'39f1bf',
  diorite_cell:'e1e1e1',
  dirt_cell:'b7835b',
  end_stone_cell:'eef5bd',
  granite_cell:'c28068',
  gravel_cell:'8c8a8b',
  gray_cell:'525252',
  green_cell:'19e916',
  kivi_cell:'261b18',
  lava_cell:'fce265',
  light_blue_cell:'3de1f0',
  light_gray_cell:'868686',
  lime_cell:'a4f122',
  magenta_cell:'bc2af3',
  moss_cell:'6b7e30',
  netherrack_cell:'853838',
  orange_cell:'f3791e',
  pink_cell:'f55be8',
  purple_cell:'802ef0',
  red_cell:'eb0d0d',
  red_sand_cell:'fc882c',
  sand_cell:'f4edd4',
  sky_stone_cell:'2c2e2c',
  soul_sand_cell:'5d4638',
  tuff_cell:'8e9293',
  white_cell:'efefef',
  yellow_cell:'f5cf13'
};
for(const recipe of recipes.filter(r=>r.key.startsWith('block/drive/'))) {
  const name=recipe.key.split('/').at(-1);
  recipe.alpha='cutout';
  recipe.draw=({use})=>use('production/inlays').indicator(indicators[name]);
}
module.exports=recipes;
