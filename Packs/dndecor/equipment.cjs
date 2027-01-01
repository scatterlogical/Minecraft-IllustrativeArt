'use strict';
// These are model islands, expressed in Minecraft UV units. Large and small components
// sharing a texture have separate drawings. Rotation is left to the Create renderer.
module.exports=function equipment(use,color,name) {
  const {strip,plate,socket,scale}=use('decor/machined');
  const {polygon,rectangle,move,bevel,shade}=use('core');
  const {bolt,tube,disk}=use('hardware');
  const steel='696970',dark='3a3b46',brass='c48740',wood='895332',lamp='ffdf88';
  const bright=shade(color,21),shadow=shade(color,-25);
  const beam=(x,y,w,h)=>strip(color,x,y,w,h);
  const border=(x,y,w,h)=>strip(shadow,x,y,w,h,false);
  const box=(x,y,w,h)=>plate(color,x,y,w,h);
  const rod=(x,y,w,h)=>tube(x,y,w,h,color,29);
  const rivet=(x,y,r=.36)=>bolt(x,y,r,bright);
  const riveted=(x,y,w,h)=>beam(x,y,w,h)+rivet(x+.63,y+h/2)+rivet(x+w-.63,y+h/2);
  const face=(x,y,w,h)=>strip(bright,x,y,w,h)+rectangle(x+.6,y+.6,w-1.2,h-1.2,color);
  const bar=(x,y,w,h)=>strip(steel,x,y,w,h);
  const brightEnd=y=>strip(steel,0,2+y,2,2.5)+strip(bright,2,y,2.5,2)+beam(4.5,y,2.5,2)+
    box(2,2+y,2.5,2.5)+bevel(2.28,2.28+y,1.94,1.94,.32,.3,lamp)+
    polygon([[2.35,3.3+y],[3.1,2.36+y],[3.8,2.36+y],[2.35,3.86+y]],'ffffe7')+
    strip(steel,4.5,2+y,2,2.5)+socket(dark,6.5,2+y,2.5)+plate(wood,9,2+y,2.5,2.5)+
    socket(color,9,4.5+y,2.5,2.5,bright);
  const grid=y=>move(12.5,y,
    tube(.5,0,.42,3.5,steel,21)+tube(2.57,0,.42,3.5,steel,21)+
    strip(bright,0,.6,3.5,.43)+strip(bright,0,2.48,3.5,.43)+strip(bright,1.46,0,.56,3.5));
  switch(name) {
    case 'frontlight':
      return scale(brightEnd(0)+brightEnd(9)+grid(0)+grid(3.75)+bar(0,4.5,4.5,.8)+
        bar(1,5.25,2.5,.25)+bar(0,5.5,4.5,.8)+bar(1,6.25,2.5,.25)+rod(5.5,4.5,1,2.5)+
        bar(0,14,1,2)+bar(1,15,2,1)+bar(3,14,1,2)+bar(4,15,2,1));
    case 'bolt':
      return scale(beam(0,0,5,5)+beam(0,5.5,5,1.5)+socket(color,5.5,0,5)+box(11,0,5,5)+
        plate(bright,5.5,5.5,5,5)+rivet(8,8,1.45)+socket(shadow,11,5.5,5,5,bright));
    case 'text':
      // Keep the inner faces quiet so TextPlateRenderer can draw its own lettering.
      return scale(face(0,0,5.5,6)+face(5.5,0,5.5,6)+border(0,6,5.5,1)+border(5.5,6,6,1)+
        face(0,7.5,8,6)+face(8,7.5,8,6)+beam(0,13.5,8,1));
    case 'display':
      return scale(beam(0,0,8,8)+box(0,8,8,8)+[0,1,2,3].map(i=>border(0,1.6+i*1.69,8,.5)).join('')+
        rod(8,0,1.5,8)+rod(8,8,1.5,8)+rod(9.5,0,1.5,8)+rod(9.5,8,2,8)+rod(11.5,8,1.5,8)+
        beam(11,0,2,1)+beam(11,7,2,1)+rod(13,0,1.5,8)+rod(14.5,0,1.5,8)+rod(15.5,8,.5,5.5));
    case 'breaker':
      return scale(box(0,0,4,6)+tube(1.25,.25,1.5,5.5,steel,36)+beam(0,6,4,1.5)+
        plate(dark,0,7.5,4,6)+rod(4,0,1.5,6)+bar(5.5,0,1,1)+bar(5.5,1,1,2.5)+
        strip('a13431',6.5,0,1.5,1.5)+strip('97352b',6.5,1.5,1.5,2.5)+
        bar(8,0,5.5,1.5)+rod(8,1.5,1.5,2.5)+strip(steel,9.5,1.5,4.5,1.5)+strip(steel,9.5,3,4.5,1.5));
    case 'lever':
      return scale(plate(brass,0,0,2.667,5.333)+strip(brass,0,5.333,5.333,1.334)+
        strip(brass,2.667,4,2.666,1.333)+bar(5.333,2.667,1.334,1.333)+
        plate(dark,5.333,4,3.333,1.333)+bar(6.333,5.333,2.667,1.334)+
        // Extend the thirds of a UV unit to cover the outermost sampled corners at both resolutions.
        bar(9,5.333,1.333,2)+strip(brass,6,7,1,1.667)+strip('b94e3c',7,7.625,3.375,.75)+
        disk(8,2.65,2.58,'7c876d',10,37,.48)+disk(8,2.65,1.77,'323538',10,-25,.32)+
        polygon([[6.24,3.1],[8.88,.95],[9.21,1.26],[6.72,3.34]],'e6c470')+
        strip('dfc38c',10.667,0,2,2)+strip('dfc38c',12.667,0,2.333,2)+
        strip('dfc38c',10.667,2,4.667,2)+strip('dfc38c',10.667,4,2,2));
    case 'beam_inner':return scale(beam(0,1.5,8,5)+box(8,0,8,8));
    case 'beam_side':return scale(riveted(0,0,8,2.5)+riveted(0,5.5,8,2.5)+box(1.5,2.5,5,3)+
      beam(1.5,10.5,5,5.5)+beam(9.5,8,5,5.5));
    case 'metal_support':return scale(box(0,0,8,4)+beam(0,4.5,8,1.5)+rod(2,6,4,6.5)+
      beam(8.5,4.5,4,1.5)+plate(dark,8.5,7.5,4,4));
    case 'metal_support_top':return scale(box(4,4,8,8));
    case 'diagonal_metal_support':
      return scale(box(0,0,5.333,5.333)+rod(5.667,.333,2.666,4.667)+rod(9,.333,1.333,4.667)+
        riveted(10.625,0,5.375,1.375)+box(5.333,12.667,3.333,3.333)+rod(9,12.667,1.667,3.333)+
        box(0,5.333,16,6.667)+riveted(0,5.333,16,1.667)+riveted(0,10.333,16,1.667));
    case 'diagonal_girder':
      return scale(beam(1,0,6,4)+beam(1,4,6,1)+border(1,5.5,6,3)+box(8.5,5.5,5,5)+
        rod(13.5,5.5,2.5,5)+box(8.5,11,5,5)+rod(13.5,11,2.5,5)+rod(5.5,11,2.5,5)+
        riveted(9,0,6,4)+beam(12,1,4,1));
    case 'girder':
      return scale(riveted(0,0,8,2)+beam(0,2,8,3)+beam(0,5,8,3)+rod(0,8,8,8)+
        beam(8,0,8,4)+socket(shadow,8,4,8,5)+box(8,9,6,6)+rod(14,9,2,6));
    case 'girder_pole':
      return scale(rod(0,0,8,16)+box(8,0,8,8)+rod(14,12,2,4));
    case 'casing': {
      const planks=(x,y,w,h)=>move(x,y,plate(color,0,0,w,h)+strip(wood,.24,.24,w-.48,h-.48)+
        rectangle(w*.59,.32,.17,h-.64,'5d3526'));
      const lining=(x,y,w,h)=>plate(color,x,y,w,h)+rectangle(x+.25,y+.25,w-.5,h-.5,'26212a');
      return scale(planks(0,.25,1,2)+planks(3,.25,5,2)+planks(8,.25,2.5,2)+planks(13,0,3,2.25)+
        lining(0,2.25,3.75,7.5)+lining(3.75,2.25,4.25,3.25)+lining(8,2.25,4,2.25)+lining(12,2.25,4,4)+
        lining(4,5.5,4,2.25)+planks(8,6.25,8,1.5)+box(4,8,4,4)+planks(8,8,4,4)+planks(8,12,4,4)+
        planks(12,8,4,8)+planks(0,11.5,4,1)+lining(0,13.5,4,1.25)+socket(color,4,13,3,3));
    }
    default:throw Error('Missing model atlas '+name);
  }
};
