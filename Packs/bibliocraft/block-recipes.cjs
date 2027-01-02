'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
function paint(name,k,i){
  const {iron,ink,brass,panel,pen,fill,repeat,r,shade,bauble,wood}=k;
  if(name.startsWith('bookcase/')){
    const j=Number(name.split('_').pop());
    const palette=name.includes('rainbow')?['d92a38','ff8824','f1d23c','4cb354','3e51bb','923cb4']:
      name.includes('trans')?['57c4ec','eaa3bb','f1ebe4','eaa3bb','57c4ec']:
      ['b33438','793535','58438b','446da1','3e817d','527442','b39632','8a532d'];
    const c=palette[Math.floor(j*palette.length/16)];
    const [, ,width,height]=footprints[name][4][0].find(a=>a[1]===12);
    const thick=(width-24)/4,h=height/2;
    const cover=panel(0,0,6,h,c,.24)+pen(k.box(.51,.53,4.98,h-1.06),shade(c,-39),.17)+
      (j%3===0?k.star(3,h/2,1.55,brass,6):repeat(2,l=>r(1.4,h/2-.58+l*.76,3.2,.29,brass)));
    const spine=panel(0,0,thick,h,shade(c,-14),.19)+repeat(2,l=>r(0,.66+l*(h-1.55),thick,.26,brass))+
      panel(.12,h*.36,thick-.24,h*.26,'efd09c',.08);
    return fill(c)+repeat(2,l=>panel(6+thick*l,0,thick,6,'ebce9f',.13))+
      k.move(0,6,cover+k.move(6,0,spine)+k.move(6+thick,0,cover)+k.move(12+thick,0,spine));
  }
  if(name.startsWith('clipboard'))return wood('78372b',90)+
    (name.endsWith('front')?panel(4,4,8,9,'fff2db')+repeat(4,j=>r(5,6+j*1.4,j===3?3:6,.18,'92735a')):'')+
    panel(6,2,4,2.6,iron)+bauble(8,2.72,.46,ink);
  if(name==='clock_hand')return fill('d3b480')+r(0,0,2,16,'edcc97');
  if(name.includes('glass')||name.includes('cookie_jar'))return fill('abd9df')+k.gleam(0,0,6,5,.91)+
    repeat(3,j=>r(0,j*4,16,.36,'e5ffff'));
  if(name==='disc_rack')return wood('623c30',90)+repeat(3,j=>panel(0,1+j*3,6,.84,'301d1b',.22));
  if(name.startsWith('fancy_crafter')){
    const x=name.endsWith('left')?2:10;
    return wood('945834')+panel(0,0,16,1.2,'62321d')+k.screws(brass)+
      (name.endsWith('back')?k.cog(8,5,3.8,'62321d'):k.grate(x,2,4.5,7,3,'643c28'));
  }
  if(name==='fancy_sign')return wood('ddb876',0,2)+pen(k.box(.5,.5,13,7),'775035',.38);
  if(name==='gold_chain')return fill(brass)+repeat(4,j=>r(0,j*4,16,.82,'ffdf83'));
  if(name.endsWith('lantern')){
    const c=name.includes('soul')?'55ebed':'ffb335';
    return fill(brass)+panel(1,0,4,2,brass)+panel(0,2,6,7,brass)+panel(.46,3,5,5,c)+
      bauble(3,5.6,2.18+i*.11,c,true)+panel(0,9,6,6,brass)+k.star(3,12,2,'ffdf8a',4);
  }
  if(name==='iron_fancy_armor_stand')return fill('b4afb2')+panel(0,0,14,4,'dcd7d3')+panel(4,4,4,7,iron);
  if(name.includes('printing_table')){
    const c=name.startsWith('iron')?'c4bec2':'775930',trim=shade(c,-37);
    if(name.endsWith('bottom'))return wood('836044');
    const front=name.endsWith('front');
    return fill(c)+panel(0,5,16,9,c)+repeat(2,j=>panel(1.15+j*7,front?6:1,6.61,front?7:12,trim,.48,-31)+
      panel(1.93+j*7,front?7:2,5,front?5:10,shade(c,38))+(front?bauble(6.12+j*4,9.44,.61,brass):''));
  }
  if(name==='sword_pedestal_overlay')return fill('f5f5f5');
  if(name.startsWith('sword_pedestal'))return k.stone('9f979c')+repeat(2,j=>panel(0,3+j*6,16,1.21,iron));
  if(name==='typewriter_paper')return fill('fff5dc')+repeat(4,j=>r(1,1+j*1.37,5+(j%2)*1.32,.2,'6d6156'));
  throw Error(name);
}
