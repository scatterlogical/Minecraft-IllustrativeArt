'use strict';
const {rectangle,bevel,polygon,turn,shade,move,spiral}=require('../core.cjs');
const {disk}=require('../hardware.cjs');
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

// A single block gets both capitals. On a stack, the shafts and the inner boundaries stay open.
module.exports=function column(color,style,id,{glass=false,clear=false}={}) {
  const rail=shade(color,-27),shine=shade(color,29);
  const solid=rectangle(0,0,128,128,color);
  const capital=piece=>(id<=1?piece:'')+(id<=0||id===3?turn(180,piece):'');
  if(glass) {
    const metal=clear?'86868c':rail;
    const frame=bevel(0,0,8,128,1,2,metal)+bevel(120,0,8,128,1,2,metal);
    const pane=clear?'':rectangle(0,0,128,128,color,.38);
    const lead=polygon([[0,57],[0,0],[128,0],[128,57],[108,30],[82,16],[48,16],[21,29]],metal)+
      polygon([[4,44],[4,3],[56,3],[42,9],[16,24]],shade(metal,28));
    const foot=bevel(0,119,128,9,1,2,metal)+disk(8,119,5,metal)+disk(120,119,5,metal);
    return pane+frame+polygon([[15,73],[50,35],[63,31],[16,88]],'deeff0',.85)+
      polygon([[91,107],[113,82],[105,101]],'deeff0',.86)+(id<=1?lead:'')+(id<=0||id===3?foot:'');
  }
  if(style==='concrete') {
    const cap=rectangle(0,0,128,9,rail)+bevel(0,0,128,7,1,2,shine)+
      disk(12,13,6,rail,5)+disk(116,13,6,rail,5);
    return solid+capital(cap);
  }
  const carved=style.startsWith('carved'),fine=style.startsWith('fine');
  const ribs=style==='X_column'?3:carved?5:4;
  const pitch=128/ribs;
  const shaft=solid+repeat(ribs,i=>{
    const x=i*pitch;
    return rectangle(x,0,2.5,128,rail)+rectangle(x+2.5,0,4,128,shine)+
      rectangle(x+pitch-4,0,4,128,shade(color,-13));
  });
  const scroll=spiral(66,68,46,51,1.8,5,rail)+spiral(62,62,46,51,1.8,5,shine);
  const cap=bevel(0,0,128,15,1,4,color)+bevel(0,14,128,7,1,2,rail);
  if(style==='X_column')return shaft+capital(cap+disk(64,17,10,color,6));
  const ornament=()=>{
    if(style.startsWith('curly'))return repeat(3,i=>
      '<g transform="translate('+(6+i*39)+' -3) scale(.3)">'+scroll+'</g>');
    if(style.startsWith('ornate'))return repeat(4,i=>disk(16+i*32,17,8,shine,5,31,3));
    if(style.startsWith('fancy'))return repeat(8,i=>bevel(16*i,1,15,17,2,3,shine));
    if(fine)return repeat(16,i=>rectangle(8*i+1,4,4,12,rail));
    if(carved)return move(34,1,bevel(0,0,60,21,5,3,color,-21));
    return '';
  };
  return shaft+capital(cap+ornament());
};
