'use strict';

function glass(k,frame,tinted,mask) {
  const {r,p,spin,repeat}=k;
  const edge=tinted?'dcdcdc':'a8d4dd',shine=tinted?'ffffff':'e1f8fa';
  const tint=tinted?r(0,0,16,16,'e1e1e1',128/255):'';
  const bevel=repeat(4,i=>{
    const open=mask&(1<<i),next=mask&(1<<((i+1)%4)),diagonal=mask&(16<<i);
    if(open&&(!next||diagonal))return '';
    const corner=p([[14.93,0],[16,0],[16,1.11],[15.39,0.84]],edge)+
      p([[15.42,0],[16,0],[16,0.6]],shine);
    const rail=r(0,0,16,0.9,edge)+r(0,0,16,0.31,shine)+
      p([[2.4,0.36],[6.79,0.36],[6.24,0.83],[2,0.83]],shine,0.54);
    return spin(90*i,8,8,open?corner:rail);
  });
  const glint=frame?p([[2.04,5.13],[2.56,3.67],[4.5,2.08],[5.03,2.12],[4.54,2.99]],shine,0.92)+
    p([[3.77,4.62],[5.92,2.48],[5.56,3.55],[4.13,4.77]],shine,0.69)+
    p([[11,13.97],[11.7,12.55],[13.76,11.26],[12.14,13.42]],shine,0.78):'';
  return tint+'<g opacity="'+(tinted?0.71:1)+'">'+bevel+glint+'</g>';
}

function draw(ctx,group,tinted,strip) {
  const k=ctx.use('seasonal')(ctx);
  if(group==='glass') {
    const field=k.r(0,0,strip?2:16,16,tinted?'e1e1e1':'ffffff',(tinted?128:13)/255);
    return {body:k.scale(8,8,field),w:strip?16:128,h:128};
  }
  if(strip) {
    const body=k.r(0,0,2,16,tinted?'e1e1e1':'aed8e0')+k.r(0,0,0.47,16,tinted?'ffffff':'e3fafc')+
      k.gleam(0.45,2.7,1.55,3.55,0.43);
    return {body:'<g opacity="'+(tinted?0.85:1)+'">'+k.scale(8,8,body)+'</g>',w:16,h:128};
  }
  const [cols,rows,masks]=ctx.use('extension/layouts').layouts.Full;
  const blankCells=[];
  const tiles=Array.from({length:rows},(_,y)=>Array.from({length:cols},(_,x)=>{
    const slot=cols*y+x,mask=masks[slot];
    if(mask===undefined||(mask===255&&!tinted&&group==='clear')) {
      blankCells.push(slot);
      return '';
    }
    return k.scale(8,8,glass(k,group==='bordered',tinted,mask));
  }));
  // Non-Fusion parents read [0,0,2,2]. Fusion trims the two empty rows before indexing.
  return {...ctx.sheet(tiles),h:128*cols,blankCells,mcmeta:{fusion:{type:'connecting',layout:'full'}}};
}

const entries=[];
for(const group of ['glass','bordered','clear']) {
  function add(name,tinted,strip=false) {
    const sheet=group!=='glass'&&!strip;
    entries.push({key:'block/'+name,composition:true,alpha:sheet?'sheet':group==='glass'||tinted?'translucent':'opaque',
      draw:ctx=>draw(ctx,group,tinted,strip)});
  }
  const key=(group==='glass'?'':group+'_')+'crystalix_glass';
  add(key,false);
  add('colored_'+key,true);
  for(const variant of ['base','clear','color']) {
    add(group+'/'+variant,variant==='color');
    add(group+'/'+variant+'_top',variant==='color',true);
  }
}
module.exports=entries;
