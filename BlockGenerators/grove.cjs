'use strict';
module.exports=function grove(k,name,bark,wood,leaf){
  const {tile,shade,fill,pen,repeat}=k;
  if(/sapling$/.test(name))return {free:true,body:pen('M8 16L7 11L9 4',bark,1.14)+
    k.sprig(7,12,-5,-7,2.11,leaf)+k.sprig(8,10,6,-6,2.35,leaf)+k.sprig(8,8,0,-7,2.62,shade(leaf,14))};
  if(name.includes('leaves')){
    const canopy=tile('foliage',{form:'spear',color:leaf,density:10,size:.92,variation:38});
    return name.endsWith('fast')?fill(shade(leaf,-52))+canopy:{free:true,body:canopy};
  }
  if(name.includes('plank'))return k.wood(wood);
  if(name.includes('log')||name.includes('bark')){
    const endgrain=name.includes('_top'),stripped=name.includes('stripped')||name.includes('bark');
    return tile('timber',{color:endgrain||stripped?wood:bark,bark:!endgrain&&!stripped,endgrain,
      boards:stripped?1:5,angle:endgrain?0:90,grain:3,knot:stripped,depth:stripped?11:24});
  }
  throw Error(name);
};
