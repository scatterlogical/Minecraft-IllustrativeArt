'use strict';
// Positions in the 32-unit Blockbench sheets. Different faces share parts of the same pocket.
function cloth(k) {
  const {r,panel,repeat,place}=k;
  const fabric=k.crop(k.tile('hide',{color:'acacac',depth:17,folds:5,seed:18}),[0,0,16,16]);
  const pocket=(x,y,w,h)=>r(x,y,w,h,'818181')+panel(x,y,w,h,'c6c6c6',0.45)+
    place(x+0.42,y+0.44,w-0.84,h-0.88,fabric.replaceAll('cut','cut'+x+'_'+y+'_'))+
    repeat(5,i=>r(x+0.63+i*(w-1)/5,y+h-0.7,(w-1)/9,0.19,'e8e8e8'));
  const body=repeat(2,i=>pocket(0,i*13,10,13)+pocket(10,i*13,6,13)+pocket(10*i,26,10,6))+
    pocket(16,0,8,4)+pocket(16,4,8,6)+pocket(24,0,8,4)+pocket(24,4,8,2)+pocket(24,10,8,3)+
    pocket(18,10,5,4)+pocket(27,13,5,4)+repeat(4,i=>panel(28+i,17,1,12,'949494',0.21));
  return k.crop(r(0,0,32,32,'9d9d9d')+body,[0,0,16,32],[16,0,8,10],[16,10,7,1],[16,11,2,1],
    [16,12,7,3],[16,15,6,1],[18,16,2,5],[16,17,2,3],[16,21,2,2],[16,26,4,6],
    [24,0,8,1],[24,2,8,5],[24,8,4,2],[24,10,8,3],[27,13,5,1],[27,15,5,2],[28,17,4,12]);
}
function trim(k) {
  const {r,panel,repeat}=k;
  const hide=r(0,0,22,25,'a7a7a7')+repeat(2,i=>panel(1,i*7,6,5,'bcbcbc',0.57)+
    repeat(4,j=>r(1.73+1.22*j,3.94+7*i,0.59,0.21,'ededed')))+
    repeat(2,i=>panel(10+i,0,1,12,'b7b7b7',0.21))+panel(0,14,8,11,'535052',0.43)+
    repeat(3,i=>panel(0.6,14.62+3.27*i,6.8,3.12,'635957',0.36)+
      repeat(5,j=>r(1.12+1.22*j,16.91+3.27*i,0.58,0.17,'94827a')));
  return k.crop(hide,[0,0,19,4],[19,0,3,1],[19,2,3,1],[0,4,15,1],[0,5,6,1],[9,5,7,1],[0,6,1,1],
    [9,6,6,1],[0,7,12,5],[0,12,10,2],[0,14,8,11]);
}
function clips(k,color) {
  const {panel,r,repeat}=k;
  const overlay=repeat(2,i=>panel(0,9*i,11,5,'736863',0.46)+panel(0,14+2*i,1,2,color,0.21)+
    panel(1,14+2*i,1,2,k.shade(color,-21),0.26))+
    r(3,14,8,1,'584a42')+panel(0,5,1,4,'524440',0.24)+panel(10,5,1,4,'524440',0.24);
  return k.crop(r(0,0,20,18,'665f5c')+overlay,[0,0,11,5],[0,5,1,4],[10,5,1,4],[0,9,11,5],
    [0,14,2,4],[3,14,8,1],[12,0,5,1],[12,1,8,1],[12,2,4,1],[12,3,2,1]);
}
function panes(k,spare) {
  const {r,repeat}=k;
  const widths=spare?[5,5,4,4,4,4]:[5,4,4,4];
  let x=0;
  return widths.map((w,i)=>{
    const y=spare?5:0;
    const glass=k.move(x,y,r(0,0,1,10,'96c4cd')+r(w-1,0,1,10,'c3e6ed')+r(0,0,w,1,'d2f4ff')+
      r(0,9,w,1,'75b4c2')+repeat(2,j=>r(0.18+j*(w-1),1.5,0.39,4.31,'e3fcff'))+
      (!spare&&i===3?r(1,4,2,2,'d8f4ff'):''));
    x+=w;
    return glass;
  }).join('');
}
function modules(k) {
  const {r,panel,bolt,repeat}=k;
  const parts=r(0,0,32,32,'484349')+panel(0,11,4,6,'655a59',0.44)+panel(6,10,4,8,'695e59',0.39)+
    repeat(2,i=>bolt(8,11.28+5.39*i,0.71,'988473'))+panel(0,18,6,6,'827875',0.5)+
    panel(7,24,6,4,'887969',0.51)+panel(18,0,14,6,'61191b',0.47)+panel(19,1,12,4,'1e191c',0.39,-20)+
    panel(24,6,8,6,'5c1319',0.46)+panel(24,9,8,3,'25191a',0.22)+
    repeat(4,i=>r(28+i,12,1,1,['ffec4c','ffa328','e65d14','c41d12'][i]));
  return panes(k,false)+k.crop(parts,[0,10,17,3],[0,13,16,5],[0,18,7,2],[13,18,3,1],
    [0,20,6,4],[0,24,13,1],[7,25,6,1],[0,26,13,2],[0,28,4,1],[0,29,7,1],
    [18,0,14,6],[20,6,12,3],[20,9,2,1],[24,9,8,3],[28,12,4,1]);
}
const metals={leather:'9c6541',copper:'cc7144',iron:'cac9c6',gold:'f9ba30',diamond:'49d9ce',netherite:'534353'};
const drawings={backpack_cloth:cloth,backpack_border:trim,backpack_modules:modules,
  backpack_modules_glass:k=>panes(k,true),particle:k=>k.tile('hide',{color:'cdc9c6'}),
  backpack_display_item_anchor:k=>k.repeat(4,i=>k.spin(90*i,8,8,k.r(0,0,16,3,'ff00ff')))};
for(const [key,color] of Object.entries(metals))drawings[key+'_clips']=k=>clips(k,color);
module.exports=Object.entries(drawings).map(([name,draw])=>({
  key:'block/'+name,composition:true,alpha:name==='particle'?'opaque':'cutout',draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k),name==='particle'||name.endsWith('_anchor')?16:32);
  }
}));
