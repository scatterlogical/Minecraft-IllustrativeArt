'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
function paint(name,k,i,n){
  const {fill,panel,bauble,pen,shade,r,repeat,ink,iron,port}=k;
  const blue='62cbe4',dark='353039',alloy='537688',wood='50677f',pink='bf85c7';
  const plate=k.wood('51433f',90,3)+repeat(4,j=>k.spin(j*90,8,8,panel(0,0,3.4,3.4,alloy)+bauble(1.6,1.6,1,blue)));
  if(name==='cable'){
    const rod=panel(6,0,4,16,alloy)+r(7,0,1.3,16,blue)+repeat(2,j=>panel(6,3+j*9,4,1,ink));
    return fill(ink)+rod+k.spin(90,8,8,rod)+panel(6,6,4,4,dark)+bauble(8,8,1.26,blue);
  }
  if(name.startsWith('liquid')||name.startsWith('menril_resin')){
    const c=name.startsWith('liquid')?pink:blue;
    return k.liquid(c,shade(c,62),i/n,name.endsWith('flow'));
  }
  if(name.includes('torch'))return fill(ink)+panel(7,6,2,10,name.includes('stone')?iron:'845535')+
    panel(7,6,2,2,'c3ffff');
  if(name.includes('leaves')||name.includes('sapling'))return k.use('grove')(k,name,'41373a',wood,'60949f');
  if(name.startsWith('menril'))return k.use('grove')(k,name,'41373a',wood,'60949f')+
    (name.endsWith('filled')?k.bauble(8,7,1.41,blue,true):'');
  if(name.includes('crystalized')){
    const color=name.includes('chorus')?pink:alloy;
    return (name.endsWith('brick')?k.tile('masonry',{color,mortar:shade(color,-42)}):
      k.tile('crystal',{habit:'matrix',color,bands:3}))+k.gleam(1,1,11,14,.14);
  }
  if(name.includes('door_'))return k.wood(wood,90,3)+panel(0,0,16,2,dark)+
    repeat(2,j=>panel(j*14,0,2,16,dark))+panel(6.98,1,2.04,15,dark)+
    (name.endsWith('upper')?k.bauble(2,13,.74,blue):panel(0,14,16,2,dark));
  if(name.includes('battery')){
    if(name.endsWith('overlay'))return fill('235da5')+bauble(8,6,4,blue,true)+k.gleam(5,4,5,8);
    if(name.endsWith('up'))return plate+k.ring(8,8,5.6,alloy)+k.disk(8,8,3.88,'53423a',10);
    const c=name.endsWith('creative')?pink:name.endsWith('full')?blue:'201723';
    return fill(alloy)+k.rim('385064')+repeat(2,j=>port(8,4.79+j*6.42,4.94,ink,c));
  }
  if(name.includes('coal_generator')){
    const on=name.endsWith('_on');
    return fill(alloy)+k.rim(blue)+k.screws(dark)+(name.endsWith('side')?k.grate(3,4,10,8,4,alloy):
      panel(2,4,12,9,ink,.81,-45)+(on?bauble(8,10-i*.83,2.58,blue,true):''));
  }
  if(name.includes('basin'))return fill(dark)+k.place(0,0,7,6,k.wood('604439',90,5))+
    panel(0,1.3,7,1.6,ink)+panel(.29,1.7,6.42,.76,alloy)+r(.52+i,.18+1.6,1.46,.56,n>1?blue:iron)+
    panel(0,13.5,2.5,1,iron,.14)+panel(0,15,7.5,1,alloy,.13)+panel(9,10,7,6,'423939')+
    panel(8,0,8,8,alloy)+panel(8.56,.56,6.88,6.88,ink)+repeat(3,j=>
      panel(10+j*2,1,.44,6,'865331',.1)+panel(9,2+j*2,6,.44,'865331',.1));
  if(name.includes('squeezer')){
    if(name.endsWith('_y'))return plate+pen(k.box(3,3,10,10),alloy,.66);
    return plate+panel(4,1,8,14,ink)+repeat(2,j=>panel(4.4+6*j,1,1.2,14,iron))+
      panel(4,2+Math.min(i,n-i)*2.5,8,3,alloy)+r(4,4+Math.min(i,n-i)*2.5,8,1,blue);
  }
  if(name==='facade')return fill('517984')+pen('M1 8L8 1L15 8L8 15Z',dark,1.3)+k.rim(alloy);
  if(name.includes('programmer'))return plate+(name.endsWith('top')?k.dial(8,8,5.8,alloy,37):
    panel(2,5,12,6,dark)+repeat(3,j=>bauble(5+j*3,8,1.1,blue)));
  if(name==='materializer_front')return plate+k.cog(8,8,7.8,alloy)+k.star(8,8,4.48,blue,5);
  if(name.startsWith('proxy'))return plate+port(8,8,name.endsWith('front')?6:3.42,alloy,
    name.endsWith('back')?dark:blue)+(name.endsWith('top')?k.star(8,8,4,blue):'');
  if(name.startsWith('variablestore'))return plate+(name.endsWith('front')?
    repeat(3,j=>panel(3,3+j*3.6,10,3,ink)+r(4,4+j*3.6,1.67,.65,blue)):
    panel(4,4,8,8,alloy)+pen(name.endsWith('top')?'M4 4L12 12M4 12L12 4':'M4 8H12',ink,.88));
  if(name.startsWith('delay'))return plate+(name.endsWith('front')?k.dial(8,8,5.4,alloy,-32):
    pen(name.endsWith('top')?'M1 8H15':'M5 3L11 8L5 13',blue,1.33));
  throw Error(name);
}
