'use strict';
// PortableGridBakedModel supplies texture1 from the active or inactive model.
// All other slots are common to both cases. Coordinates are in the 16-unit source grid.
module.exports=function portable(ctx,part) {
  const {rectangle,bevel,polygon}=ctx.use('core');
  const {servicePlate,steel,rim,dark,ink,slots,cover}=ctx.use('composition/terminal');
  const plate=(x,y,w,h,c)=>servicePlate(8*x,8*y,8*w,8*h,c);
  const base=rectangle(0,0,128,128,rim);
  switch(part) {
    case '1':return base+plate(0,0,16,7,steel)+plate(0,7,16,7,dark)+plate(0,14,16,2,rim);
    case '2':
    case '2_inactive': {
      const active=part==='2';
      return base+plate(0,0,2,7,steel)+plate(0,7,2,7,rim)+plate(3,0,9,2,steel)+plate(3,2,9,2,dark)+
        plate(7,4,2,2,steel)+plate(9,4,1,2,rim)+plate(7,6,4,2,rim)+plate(4,8,6,1,steel)+
        plate(4,9,6,1,dark)+plate(4,10,2,2,ink)+plate(5,11,1,1,active?'70db62':'bd4938')+plate(6,10,2,2,rim)+
        plate(8,10,3,2,rim)+plate(0,13,16,2,dark);
    }
    case '3':return base+plate(0,0,16,2,rim)+plate(0,2,16,9,steel)+plate(0,11,16,4,dark)+
      plate(0,15,14,1,rim)+slots(25,27,78,4,12);
    case '4':return base+plate(0,0,16,9,steel)+plate(0,9,16,4,rim)+slots(24,8,80,4,15);
    case '5':return base+plate(0,0,16,4,rim)+plate(0,4,16,4,steel)+plate(0,8,14,6,dark)+
      slots(10,71,92,3,12);
    case '6':return rectangle(0,0,128,128,dark)+bevel(6,6,116,116,6,3,ink,-17)+
      polygon([[9,91],[9,10],[105,10]],'dbe5ff',0.06);
    case '7':return cover('72737b');
    case '8':return base+plate(0,0,14,6,dark)+bevel(8,8,96,32,3,3,ink,-21);
    default:throw Error('Unknown portable grid part '+part);
  }
};
