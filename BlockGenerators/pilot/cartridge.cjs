// AE2 cell chassis. A separate LED quad occupies the lower-left recess in each 6 by 2 unit label.
'use strict';
const {rectangle,bevel,polygon}=require('../core.cjs');
const {iron,enamel,ceramic}=require('./flux.cjs');
const tiers=['426ecd','8bd8ff','2bcbaa','1ab263','92df53'];

function cartridge(color,shell=enamel) {
  return rectangle(0,0,48,16,ceramic)+bevel(1,1,46,14,2,2,shell,26)+
    bevel(8,8,8,8,1,1,ceramic,-19)+rectangle(20,1,5,14,iron)+bevel(25,1,16,14,1,2,color,32)+
    polygon([[29,3],[37,3],[31,10],[27,10]],'ffffff',0.49);
}

module.exports={cartridge,tiers};
