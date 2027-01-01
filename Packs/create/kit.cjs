'use strict';
// Dimensions are in the block's 128-unit art space. Clip all projecting glints at UV boundaries.
module.exports=function kit({use}) {
  const core=use('core'),metal=use('hardware'),rail=use('legacy/rolling-stock');
  const {rectangle,bevel,shade,polygon}=core;
  const {strap,bolt,disk}=metal;
  const {iron,brass,steel,black,surround,rolled,compose}=rail;
  const {fit,clip,board}=compose();
  const oak='835c38',dark='513326',slime='70ab53',violet='935292',off='64191c',on='de231a';
  const fill=color=>rectangle(0,0,128,128,color);
  const slab=(x,y,w,h,color,depth=23)=>{
    const edge=Math.min(7,w*0.14,h*0.14);
    return rectangle(x,y,w,h,shade(color,-32))+bevel(x,y,w,h,edge,edge,color,depth);
  };
  const plank=(color=oak,angle=90,boards=3)=>use('timber')({color,angle,boards,depth:17,grain:2,chipping:0.88});
  const panel=(color,trim=iron,mask=0,stud=true)=>rolled(color)+surround(mask,trim,13,stud);
  const casing=(color=oak,trim=steel,mask=0,angle=90)=>plank(color,angle)+surround(mask,trim,13,false);
  const bezel=(x,y,w,h,color)=>fit(x,y,w,h,surround(0,color,15,false));
  const signal=(x,y,w,h,lit)=>slab(x,y,w,h,lit?on:off,-24)+
    rectangle(x+0.16*w,y+0.24*h,w*0.64,h*0.16,lit?'ff9370':'c3433a',lit?0.84:0.52);
  const quartz=(x,y,r,state)=>{
    const color=['811f49','bb315e','f95170'][state];
    return disk(x,y,r,iron,9,34)+disk(x,y,r*0.84,color,8,40,0.21*r)+
      polygon([[x-r*0.4,y-r*0.1],[x-r*0.25,y-r*0.56],[x+r*0.29,y-r*0.43],[x,y-r*0.28]],
        state===2?'fffad2':'f89a9e',state===0?0.32:0.89);
  };
  const gel=()=>use('rock')({color:slime,depth:30,openPlanes:false,count:8,rounded:0.12,coreLight:17});
  const grid=(mask=0)=>{
    let body=fill('1c152c');
    for(let x=0;x<128;x+=16)for(let y=0;y<128;y+=16) {
      body+=polygon([[x,y+8],[x+8,y],[x+16,y+8],[x+8,y+16]],'322647');
    }
    return body+surround(mask,violet,13,false);
  };
  return {...core,...metal,...rail,fit,clip,board,oak,dark,slime,violet,on,off,fill,slab,plank,panel,casing,
    bezel,signal,quartz,gel,grid};
};
