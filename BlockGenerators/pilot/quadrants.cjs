// AE2 Addon Lib ConnectedTexturesBaseBakedModel and ExtendedAE AssemblerGlassBakedModel.
// Both mirror the same four regions of a single texture independently at every corner.
'use strict';
const {rectangle,shade,group,move}=require('../core.cjs');
const {bolt}=require('../hardware.cjs');

function rail(length,width,color) {
  const highlight=width/4;
  return rectangle(0,0,length,width,shade(color,-32))+rectangle(0,1,length,width-3,color)+
    rectangle(0,1,length,highlight,shade(color,23));
}

module.exports=function quadrants(color,width=16) {
  const edge=rail(64,width,color);
  const corner=rectangle(0,0,width,width,color)+bolt(width/2,width/2,width*0.38,shade(color,19));
  // The first half of the left strip includes the outer corner. The second half continues
  // its profile as a separate vertical edge. The lower-right strip continues horizontally.
  const vertical=group('matrix(0 1 1 0 0 0)',edge+move(64,0,edge));
  return edge+vertical+corner+move(64,0,corner)+move(64,64,edge);
};
