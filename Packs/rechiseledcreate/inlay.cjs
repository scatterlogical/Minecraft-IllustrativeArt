'use strict';

// Cut the lip only at the exposed sides and at a missing diagonal between two joined faces.
function perimeter({use},mask,color,width,depth,inlay=false) {
  const {rectangle,polygon,turn,shade}=use('core');
  const light=shade(color,depth),dark=shade(color,-depth*1.4);
  let body='';
  for(let side=0;side<4;side++) {
    const next=(side+1)%4;
    const face=side===0||side===3?light:dark;
    const accent=side===0||side===3?dark:light;
    if(mask&(1<<side)) {
      if(!(mask&(1<<next))||mask&(16<<side))continue;
      const d=width*1.48;
      body+=turn(90*side,polygon([[128-d,0],[128,0],[128,d],[128-d*0.8,d*0.8]],face)+
        polygon([[128,0],[128,d],[128-d*0.8,d*0.8]],accent));
      continue;
    }
    const w=width;
    let rim=rectangle(0,0,128,w,dark)+rectangle(0,1,128,w-1,face)+
      polygon([[18,w],[39,w*0.55],[46,w*0.21],[52,w*0.95],[68,w],[48,w*1.7],[47,w]],face);
    if(inlay) {
      rim+=rectangle(0,w,128,4,dark)+rectangle(0,w+4,128,6,face)+rectangle(0,w+10,128,3,accent);
      rim+=rectangle(0,2,128,w-3,shade(color,side===1||side===2?-17:16));
      for(const x of [0,32,64,96])rim+=polygon([[x,0],[x+3,0],[x+3,w],[x-1,w]],dark);
      rim+=polygon([[38,w-2],[47,5],[49,5],[44,w-2]],light);
    }
    body+=turn(side*90,rim);
  }
  return body;
}

function brickwork({use},material,color) {
  const {bevel,rectangle,turn,shade,polygon,move}=use('core');
  const dark=shade(color,-32);
  let body=rectangle(0,0,128,128,dark);
  const basket=material==='calcite'||material==='dripstone'||material==='granite';
  // Scoria's large returns turn the bond around the corners of a connected field.
  if(material==='scoria'||material==='scorchia') {
    const inner=use('masonry')({color,rows:2,columns:2,edge:4,depth:17,stagger:0,joint:1,bounded:true,mortar:dark});
    return {ground:inner,cell(mask) {
      let border='';
      for(let i=0;i<4;i++) {
        if(mask&(1<<i))continue;
        const left=mask&(1<<((i+3)%4));
        const offset=left?0:28;
        border+=turn(i*90,rectangle(offset,0,128-offset,28,dark)+
          bevel(offset+1,1,126-offset,26,4,4,shade(color,3),23)+
          polygon([[50,24],[56,19],[72,15],[65,21],[75,24]],dark,0.43));
      }
      return border+perimeter({use},mask,color,3,20);
    }};
  }
  const brick=(x,y,w,h,index)=>{
    if(x+w<=0||y+h<=0||x>=128||y>=128)return;
    const tone=shade(color,((index+12)%5-2)*3);
    const chip=w>h?[[6,12],[13,9],[12,12],[24,13]]:[[4,12],[7,22],[4,19],[3,27]];
    body+=move(x,y,bevel(0.8,0.8,w-1.6,h-1.6,3,3,tone,19)+
      polygon(chip,shade(tone,w>h?-12:12)));
  };
  if(basket) {
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<2;k++) {
      const x=32*i,y=32*j;
      if((i+j)%2)brick(x+16*k,y,16,32,i+j+k);
      else brick(x,y+16*k,32,16,i+j+k);
    }
  } else {
    for(let i=-1;i<8;i++)for(let j=-1;j<8;j++) {
      const d=(i+j+4)%4;
      if(d===0)brick(16*i,16*j,32,16,(i+8)%8+j*2);
      if(d===2)brick(16*i,16*j,16,32,i+(j+8)%8*2);
    }
  }
  return {ground:body,cell:mask=>perimeter({use},mask,color,4,21)};
}

function cut(ctx,material,color,finish) {
  if(finish==='small_brick')return brickwork(ctx,material,color);
  const {use}=ctx;
  const layered=['andesite','deepslate','veridium','scoria','scorchia'].includes(material);
  const pale=['calcite','diorite'].includes(material);
  const ground=use('rock')({color,depth:pale?12:16,count:layered?8:13,
    stretch:layered?2.3:1,openPlanes:!pale,bevel:0.24,roughness:0.4});
  return {ground,cell:mask=>perimeter(ctx,mask,color,5,19)};
}

function quartz(ctx,finish) {
  const {use}=ctx;
  const {rectangle,shade,polygon,turn,move,bevel}=use('core');
  const color='df4a70',dark='9c274e',lit='ffa9a4';
  const brick=options=>use('masonry')({color,mortar:dark,depth:41,edge:5,joint:1.8,bounded:true,...options});
  const geode=(x,y,r)=>move(x,y,polygon([[0,-r],[r,-3],[3,r],[-r,2]],dark)+
    polygon([[0,-r],[r,-3],[1,0],[-r,2]],lit)+polygon([[0,-r],[1,0],[-r,2]],'ffe4cb')+
    polygon([[1,0],[r,-3],[3,r]],'f8808d'));
  let ground='';
  switch(finish) {
    case 'bricks':
      ground=brick({columns:1,rows:2,variation:19,edge:7});
      break;
    case 'chiseled': {
      ground=use('rock')({color:'c73f68',depth:17,count:8});
      for(let i=0;i<4;i++) {
        ground+=turn(i*90,polygon([[64,20],[79,47],[109,64],[78,74],[64,106],[59,87],[53,58]],dark)+
          polygon([[64,19],[76,50],[107,64],[66,61]],lit)+
          polygon([[64,22],[65,59],[46,53]],'f7697f'));
      }
      ground+=geode(64,64,19);
      break;
    }
    case 'crushed':
      ground=use('rock')({color:'e95b74',depth:48,variation:34,coreLight:9,
        stretch:0.75,openPlanes:false,count:22,bevel:0.43});
      break;
    case 'polished_block':
      ground=use('rock')({color:'f07c89',depth:21,variation:12,openPlanes:false,count:11,coreLight:10});
      break;
    case 'tiles':
      ground=brick({columns:2,rows:2,edge:7,stagger:0});
      for(const x of [32,96])for(const y of [32,96])ground+=geode(x,y,14);
      break;
    case 'squares':
      ground=rectangle(0,0,128,128,dark);
      for(let y=0;y<4;y++)for(let x=-1;x<4;x++) {
        const dx=32*x+(y%2)*16,dy=y*32;
        ground+=bevel(dx+1,dy+1,30,30,5,6,shade(color,(y%2)*8),37)+
          polygon([[dx+5,dy+10],[dx+12,dy+5],[dx+16,dy+5],[dx+4,dy+16]],lit);
      }
      break;
    default:throw Error(finish);
  }
  const trim=finish==='chiseled'||finish==='crushed'||finish==='polished_block';
  return {ground,cell:mask=>{
    let body=perimeter(ctx,mask,color,trim?12:5,35,trim);
    if(finish==='chiseled')for(let i=0;i<4;i++) {
      if(!(mask&(1<<i)))continue;
      body+=turn(i*90,polygon([[51,0],[64,5],[77,0],[67,17],[64,27],[60,15]],dark)+
        polygon([[56,0],[64,0],[64,21],[61,11]],lit)+polygon([[64,0],[72,0],[64,21]],'fe7795'));
    }
    if(finish==='tiles')for(let i=0;i<4;i++) {
      if(mask&(16<<i))body+=geode(i<2?128:0,i===1||i===2?128:0,18);
    }
    return body;
  }};
}

module.exports={cut,quartz};
