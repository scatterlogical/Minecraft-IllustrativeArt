'use strict';
const {parts}=require('./parts.cjs');
const openings=require('./openings.cjs');

function frames(ctx,count,frametime,interpolate,draw,scale=1) {
  const t=parts(ctx);
  let body='';
  for(let i=0;i<count;i++) {
    const image=draw(t,i);
    const tile=image.replace(/id="([^"]+)"/g,'id="f'+i+'_$1"')
      .replace(/url\(#([^)]+)\)/g,'url(#f'+i+'_$1)');
    body+=t.move(0,128*scale*i,t.clip(0,0,128*scale,128*scale,tile));
  }
  return {w:128*scale,h:128*scale*count,body,mcmeta:{animation:{frametime,interpolate}}};
}

function bell(t,frame) {
  const {line,plate,round,stud,rail,drum,box,brass,oak,black,shade,polygon}=t;
  const animated=frame!==undefined;
  const casing=animated?'9d7b51':brass;
  const glow=animated?0.5-0.5*Math.cos(frame*Math.PI/8):0;
  const turquoise=animated?shade('309292',(glow-0.5)*122):'77361d';
  let body=line(0,0,32,32,shade(casing,-19))+rail(1,1,14,2,casing)+rail(2,2,2,8,oak)+rail(12,2,2,8,oak)+
    stud(8,3,0.9,casing)+drum(16,0,8,9,casing)+round(28,4,4,casing)+rail(16,10,2,6,casing)+
    rail(19,10,3,6,casing)+rail(19,14,5,2,casing)+plate(0,20,10,12,casing,casing)+
    round(15,25,5,casing)+round(15,25,4,turquoise)+stud(15,25,1.5,animated?'69e2e0':brass)+rail(22,21,9,2,casing);
  if(animated)body+=drum(24,8,8,9,casing)+rail(20,20,1,7,'42dada')+
    line(16,4,8,2,'75fff4',glow*0.71)+round(15,25,glow*2+0.4,'84ffff');
  return openings(animated?'bell_anim':'bell',body);
}

function saw(t,frame=0) {
  const {disk,polygon,group,clip,bolt}=t;
  // Only the exposed half of the blade lies above the saw table. Advance by a third tooth per frame.
  let teeth='';
  for(let i=0;i<18;i++)teeth+=group('rotate('+((i-frame/3)*20)+' 64 128)',
    polygon([[52,84],[55,72],[68,72],[63,77],[74,84]],'c9cfd1')+
    polygon([[55,72],[68,72],[64,75],[54,78]],'f7f7f2'));
  return clip(0,72,128,56,teeth+disk(64,128,49,'b3b8bf',18,41,6)+
    polygon([[22,107],[32,95],[82,85],[45,128],[25,128],[58,94]],'fafaf9',0.78)+
    disk(64,128,12,'656267',8,28)+bolt(64,128,6,'a5abae'));
}

function paths(t,frame=0,dotted=false) {
  const {line,rail}=t;
  const tone='9899a0';
  let body='';
  for(const x of [1,5])body+=rail(x,0,2,8,tone)+rail(0,x+8,8,2,tone);
  if(!dotted)body+=rail(8,13,4,2,tone)+rail(8,3,4,5,tone)+rail(12,0,4,5,tone)+rail(10,8,6,8,tone);
  for(let i=0;i<2;i++) {
    const x=1+4*i;
    const pos=i?frame:7-frame;
    body+=line(x,pos,2,1,'fafafa')+line(pos,8+x,1,2,'fafafa');
  }
  return openings(dotted?'factory_panel_dotted_connections':'factory_panel_connections',body);
}

function flames(t,blue,scroll) {
  const {facet,move,clip}=t;
  const dark=blue?'43297e':'9b380b',body=blue?'3165dd':'f38b10',light=blue?'7beafe':'ffe14c';
  let strip=facet([[0,6],[1.5,5.7],[2.2,4],[3.1,6],[6,4.7],[6.8,6],[10,4],[11,5.4],[13.4,3.6],
    [14.2,5.1],[16,6],[16,10],[14,9],[13.6,10.8],[11,9],[9,10],[7.6,8],[4.6,10.7],[3.4,8.5],[0,10]],dark);
  strip+=facet([[0,6],[2,5],[2.4,4.1],[3,6],[6,5],[7,6.5],[10,4],[11,6],[13,4],[16,6],[16,8.8],
    [13,7],[12,8.4],[10,7.2],[7.4,8.6],[6,7.1],[4,9.5],[3,7.2],[0,8.8]],body)+
    facet([[0,6],[2,4.7],[3,6],[6,5],[7.4,6.2],[10,4],[11,6],[13,4],[16,6],[16,7.5],
      [13,6],[11,6.9],[10,5.6],[8,7],[5,6.2],[4,7.3],[2,6],[0,7.5]],light);
  if(!scroll)return strip;
  return {w:256,body:strip+move(128,0,strip)+move(0,128,strip)+move(128,128,strip)};
}

function blaze(t,mode) {
  const {shade,line,facet,box,move}=t;
  const blue=mode.startsWith('super'),active=mode.endsWith('active'),inert=mode==='inert';
  const glow=blue?'72d9ff':'ffd259',coal=blue?'493088':'772410';
  const color=shade(glow,active?24:inert?-48:0);
  let body=line(0,0,16,8,coal)+line(0,0,16,3,color)+box(0,8,8,8,color)+box(8,8,8,8,coal,-17);
  for(let x=0;x<16;x+=4)body+=move(x*8,0,facet([[0,2],[4,2],[4,5],[3,4],[1,6.7],[1,4],[0,5]],shade(color,-41))+
    facet([[0,2],[4,1],[4,4],[3,3],[1,4.1],[0,3]],color));
  if(inert)body=line(0,0,12,12,coal)+box(0,0,12,5,color)+box(0,6,6,6,glow)+line(0,12,16,4,'53242a');
  return body;
}

function winding(t,key,scroll) {
  const {rail,stud,facet,clip,metal,steel,iron,oak}=t;
  let body='';
  for(let y=0;y<(scroll?32:16);y+=16) {
    if(key==='elevator_pulley_belt') {
      for(const x of [0,3,9,14])body+=rail(x,y,x===3||x===9?4:2,16,'4b4032');
      body+=stud(5,y+6,1.1)+stud(11,y+8,1.1);
    } else if(key==='rope_pulley_coil') {
      for(let x=3;x<13;x+=10/3) {
        body+=rail(x,y,10/3,16,oak);
        for(let v=y;v<y+16;v+=4)body+=facet([[x,v+2],[x+3.33,v],[x+3.33,v+1],[x,v+3]],'be853f');
      }
    } else {
      body+=rail(3,y,3,16,'3d362b')+rail(6,y,4,16,'524738')+rail(10,y,3,16,'373128')+
        stud(4.5,y+2,1)+stud(8,y+8,1.6)+stud(11.5,y+13,1.1);
      if(key==='elevator_pulley_coil'&&!scroll)body+=rail(15,6,1,10,iron);
    }
  }
  return {w:128,h:scroll?256:128,body};
}

module.exports=function motion(add) {
  add('bell',ctx=>({w:256,body:bell(parts(ctx))}),'cutout');
  add('bell_anim',ctx=>frames(ctx,16,2,true,bell,2),'sheet');
  add('static_saw',ctx=>saw(parts(ctx)),'cutout');
  add('saw_reversed',ctx=>frames(ctx,3,1,false,saw),'sheet');
  add('factory_panel_connections',ctx=>paths(parts(ctx)),'cutout');
  add('factory_panel_dotted_connections',ctx=>paths(parts(ctx),0,true),'cutout');
  add('factory_panel_connections_animated',ctx=>frames(ctx,8,2,true,paths),'sheet');
  add('experience_block',ctx=>frames(ctx,16,3,false,(t,i)=>{
    const phase=i*Math.PI/8;
    return t.panel('5bbd40','95e767',0,false)+t.disk(64,64,49,'46b953',9,37,10)+
      t.disk(64+23*Math.sin(phase),64-23*Math.cos(phase),21,'cafa61',7,28,5)+
      t.disk(64-31*Math.sin(phase),64+31*Math.cos(phase),9,'abf687',5,23,3);
  }),'sheet');
  for(const mode of ['idle','active','inert','super','super_active']) {
    add('blaze_'+mode,ctx=>blaze(parts(ctx),mode),mode==='inert'?'cutout':'opaque');
  }
  add('blaze_burner_flame',ctx=>flames(parts(ctx),false,false),'cutout');
  for(const blue of [true,false])add('blaze_burner_flame'+(blue?'_superheated':'')+'_scroll',
    ctx=>flames(parts(ctx),blue,true),'cutout');
  for(const key of ['rope_pulley_coil','elevator_pulley_coil','hose_pulley_coil','elevator_pulley_belt']) {
    for(const scroll of [true,false])add(key+(scroll?'_scroll':''),ctx=>winding(parts(ctx),key,scroll),'cutout');
  }
};
