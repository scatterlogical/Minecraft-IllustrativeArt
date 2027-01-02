'use strict';
// Rectangles in model sheet units from the 1.0.5 block models. Shared and mirrored faces use one drawing.
const regions={
  em_railejector_controller:[
    [0,0,34,34],[0,34,34,34],[34,0,20,20],[34,20,20,20],[34,40,12,20],[34,60,20,6],[58,40,34,6],
    [58,46,12,12],[58,58,12,12],
  ],
  em_railejector_gun:[
    [0,0,18,16],[0,16,18,16],[0,32,18,12],[0,44,16,12],[16,44,30,5],[16,49,9,6],[18,0,30,8],
    [18,8,30,8],[18,16,30,8],[18,24,30,8],[18,32,18,12],[25,49,6,8],[31,49,6,8],[36,32,16,12],
    [37,49,5,8],[42,49,5,8],[46,44,30,5],[47,49,5,8],[48,0,30,5],[48,5,30,5],[48,10,9,8],
    [48,18,9,8],[48,26,9,6],[52,32,5,8],
  ],
  ray_receiver_base:[
    [0,0,16,32],[0,32,16,32],[0,64,16,12],[0,76,16,4],[0,80,16,4],[16,0,16,32],[16,32,16,16],
    [16,48,16,16],[16,64,16,10],[16,74,16,6],[16,80,8,6],[24,80,2,24],[32,0,16,32],[32,32,16,16],
    [32,48,16,16],[32,64,8,16],[40,64,8,16],[48,0,16,16],[48,16,16,16],[48,32,16,12],[48,44,16,12],
    [48,56,16,12],[48,68,12,10],[48,78,16,4],[60,68,2,2],[60,70,2,2],[60,72,16,6],[62,68,2,2],
    [62,70,2,2],[64,0,16,10],[64,10,16,10],[64,20,16,10],[64,30,8,16],[64,46,8,16],[64,62,12,10],
    [64,78,16,4],[72,30,12,10],[72,40,12,10],[72,50,16,6],[72,56,16,6],[76,62,16,4],[76,66,16,4],
    [76,70,16,4],[76,74,16,4],[80,0,8,6],[80,6,8,6],[80,12,8,6],
  ],
  ray_receiver_lens:[
    [0,0,24,24],[0,24,24,24],[0,48,16,24],[0,72,8,36],[8,72,8,12],[16,48,8,36],[24,0,12,36],
    [24,36,12,36],[24,72,8,12],[36,0,12,36],[36,36,12,36],[48,0,16,24],[48,24,16,24],[48,48,16,24],
    [64,0,8,36],[64,36,8,36],[72,0,8,12],[72,12,8,12],
  ],
  ray_receiver_plate:[
    [0,0,48,48],[0,48,48,48],[48,0,20,20],[48,20,20,20],[48,40,16,16],[48,56,16,16],[48,72,8,16],
    [48,88,8,8],[56,72,8,16],[56,88,8,8],[64,40,48,4],[64,44,48,4],[64,48,48,4],[64,52,48,4],
    [64,56,48,4],[64,60,48,4],[64,64,48,4],[64,68,8,16],[64,84,3,42],[67,84,3,42],[68,0,48,4],
    [68,4,42,4],[68,8,42,4],[68,12,48,3],[68,15,48,3],[68,18,48,3],[68,21,48,3],[68,24,8,16],
    [70,84,20,5],[70,89,3,4],[72,68,16,8],[72,76,16,8],[73,89,3,4],[76,24,16,8],[76,32,16,8],
    [76,89,3,4],[79,89,3,4],[82,89,3,4],[85,89,3,4],[88,68,20,5],[88,73,20,5],[88,78,20,5],
  ],
};
const dark='202937',blue='536378',steel='96a5ad',ice='95f4fc',brass='d9944b';
function draw(k,name,x,y,w,h) {
  const {panel,bauble,repeat,disk,spin,gleam,r,p,move}=k;
  const gun=name==='em_railejector_gun',base=name==='ray_receiver_base';
  const lens=name==='ray_receiver_lens',plate=name==='ray_receiver_plate';
  const small=Math.min(w,h),cx=w/2,cy=h/2;
  const skin=(color,edge)=>r(0,0,w,h,dark)+panel(0,0,w,h,color,edge);
  const cap=(size,color)=>disk(cx,cy,size,dark,10)+disk(cx,cy,size*.84,color,10);
  const bolts=(size,color)=>repeat(4,i=>bauble(i%2?w-size*2:size*2,i<2?size*2:h-size*2,size,color));
  if(lens&&w===24)return skin(blue,1.25)+cap(10,brass)+cap(8.7,dark)+bauble(cx,cy,5,steel)+bolts(1.2,steel);
  if(lens&&x===0&&y===48)return skin(steel,1)+panel(1,5,14,14,dark,1)+
    panel(1.8,8,12.4,8,'573382',.82)+panel(2,10,12,4,'bf86ff',.65)+gleam(3,10,5,4,.7)+bolts(.83,blue);
  if(plate&&w===48&&h===48) {
    if(y)return skin(dark,2)+cap(21,blue)+cap(15,dark)+bolts(1.75,steel);
    return skin('303853',1.4)+repeat(8,i=>spin(i*45,cx,cy,
      p([[20,5],[28,5],[26,14],[22,14]],'475474')+panel(23,3,2,8,ice,.43)))+
      cap(12,steel)+cap(10,dark)+bolts(1.38,brass);
  }
  if(base&&h===32)return skin(blue,1.2)+panel(2,2,12,28,dark,1)+repeat(3,i=>
    move(0,6+6*i,p([[3,3],[8,0],[13,3],[13,5],[8,2],[3,5]],i===0?ice:steel)))+
    panel(4,25,8,2,brass,.52)+bolts(.78,steel);
  if(!base&&!gun&&!lens&&!plate&&h===20&&w===12)
    return skin(blue,1)+panel(2,1,8,18,dark,.8)+repeat(4,i=>panel(3,3+i*4,6,2,ice,.53));
  if(gun&&w===30)return skin(steel,.77)+panel(1,1,w-2,h-2,dark,.49)+
    panel(2,cy-.66,26,1.32,ice,.28)+repeat(3,i=>panel(4+i*10,0,1.8,h,brass,.39));
  if(gun&&w===18&&h===12)return skin(blue,.83)+cap(5.6,dark)+cap(4.1,brass)+bauble(cx,cy,2.93,ice,true);
  if(small<=6)return skin(small<3?brass:blue,Math.min(.62,small/4))+
    (w>=16?repeat(2,i=>panel(1+i*(w-4),0,2,h,steel,.42)):'');
  if(w===h&&w>=16)return skin(steel,1.2)+cap(w*.42,blue)+cap(w*.28,dark)+bolts(w*.044,brass);
  if(h>w)return skin(blue,.77)+panel(cx-1,1,2,h-2,lens?brass:steel,.44);
  return skin(blue,.71)+panel(1,1,w-2,h-2,steel,.62)+
    (w>11?repeat(3,i=>panel(cx-4+i*3,2,2,h-4,dark,.44)):'');
}
const entries=Object.entries(regions).map(([name,rects])=>({
  key:'block/'+name,alpha:'mapped',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(rects.map(a=>k.move(a[0],a[1],draw(k,name,...a))).join(''),128);
  }
}));
entries.push({key:'block/particle',composition:true,alpha:'opaque',draw(ctx){
  const k=ctx.use('seasonal')(ctx),all='dysoncubeproject:block/particle';
  const faces=Object.fromEntries(['north','east','south','west','down','up'].map(face=>
    [face,{texture:'#all',uv:[0,0,16,16]}]));
  const projectile={parent:'block/block',textures:{all,particle:all},elements:[{from:[7,7,7],to:[9,9,9],faces}]};
  return {...k.atlas(k.fill(dark)+k.panel(0,0,16,16,blue,1)+k.bauble(8,8,5,ice,true)),
    models:{em_railejector_projectile:projectile}};
}});
module.exports=entries;
