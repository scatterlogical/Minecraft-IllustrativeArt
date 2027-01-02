'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
function paint(name,k,i){
  const {panel,shade,repeat,fill,pen,r,ink,iron,brass}=k;
  const dyes=k.use('workshop-dyes');
  if(name.includes('_paper_')){
    const c=dyes[name.split('_paper_')[0]],shadeColor=shade(c,-32);
    if(name.endsWith('top'))return fill(c)+repeat(4,j=>pen(k.box(.44+j*2,.44+j*2,15.12-j*4,15.12-j*4),
      shadeColor,.59)+pen(k.box(.88+j*2,.88+j*2,14.24-j*4,14.24-j*4),shade(c,18),.32));
    return fill(c)+repeat(4,j=>r(0,j*4,16,.72,shadeColor)+r(0,j*4+.72,16,.42,shade(c,26)))+
      k.gleam(2,.3,4,15,.09);
  }
  if(name.endsWith('_fan')){
    const c=dyes[name.split('_ceiling')[0]];
    const blade=k.place(0,0,8,2.5,k.wood(c,0,2))+panel(.14,.2,1.1,2.1,brass)+k.bauble(.68,1.27,.38,ink);
    return fill(ink)+k.move(i%2*8,i>=2?8:0,blade+panel(0,3,3.5,3.6,iron)+
      panel(4,3,.5,4,brass)+panel(5,5,3,3,'ffbc57')+k.bauble(6.5,6.5,1.47,'ffe291',true));
  }
  if(name==='candle')return fill('efd497')+panel(0,0,4,13,'ffefbb')+r(0,13,4,3,'8c5332');
  if(name==='metal')return fill(ink)+panel(0,0,16,16,'505361',.5);
  if(/chain(_hanging)?$/.test(name)){
    const c=name.startsWith('gold')?brass:name.startsWith('copper')?k.bronze:iron;
    return fill(c)+repeat(4,j=>r(0,j*4,16,1,shade(c,35))+r(0,j*4+2.8,16,.65,shade(c,-42)));
  }
  const light=['ffac43','ffce65','ffb951','ffce69'][i];
  if(name==='garden_light')return fill('8d512d')+panel(0,0,6,6,'c18243')+panel(0,8,6,6,'c18243')+
    panel(10,0,6,6,'edb05d')+k.bauble(3,11,2.85,light,true);
  if(name.endsWith('lantern')){
    const c=name==='festive_lantern'?'b64a38':name==='tavern_lantern'?'74432d':'343446';
    const detail={bell:'M1 8L3 5L5 8',chain:'M1 5V9M5 5V9',covered:'M0 6H6',
      cross:'M.5 5L5.5 10M.5 10L5.5 5',festive:'M0 6L3 8L6 6',striped:'M0 6H6M0 8H6',tavern:'M3 5V10'};
    return fill(c)+panel(1,0,4,2,c)+panel(0,2,6,2,c)+panel(0,3,6,5.5,'bb7038')+
      panel(.6,3.55,4.8,4.27,light)+k.bauble(3,5.72,1.91,light,true)+
      k.scale(1,.78,pen(detail[name.split('_')[0]],c,.56))+panel(0,8.14,6,.86,c)+
      panel(0,9,6,6,c)+panel(1,10,4,4,k.shade(c,21))+r(11,1,1,12,shade(c,42));
  }
  throw Error(name);
}
