// Joinery, recessed shelves and cabinet hardware in face coordinates.
'use strict';
const {shade,rectangle,polygon,bevel,group,move,octagon}=require('../core.cjs');
const {strap,bolt,disk}=require('../hardware.cjs');
const {inset,within}=require('./flux.cjs');
const timber=require('../timber.cjs');

function veneer(wood,x,y,w,h,top=false) {
  const {color,grain,boards,style,seed}=wood;
  const slats=style==='bamboo'||style==='knot';
  const count=Math.max(slats?3:1,Math.round(boards*(grain?w:h)/128));
  const timberFace=timber({color,seed,boards:count,angle:grain,depth:19,groove:count===1?2:4,
    chipping:0.61,knot:style==='knot'&&h>61&&w>61});
  let body=inset(x,y,w,h,timberFace);
  if(style==='bamboo') {
    const columns=count;
    const pitch=w/columns;
    for(let i=0;i<columns;i++) {
      const left=x+i*pitch;
      const node=y+h*(i%2?0.35:0.67);
      body+=polygon([[left,node-3],[left+pitch*0.7,node-5],[left+pitch,node-3],
        [left+pitch,node+3],[left+pitch*0.38,node+1],[left,node+5]],shade(color,-42))+
        polygon([[left,node-5],[left+pitch,node-6],[left+pitch,node-3],[left,node]],shade(color,26));
    }
  } else if(style==='jungle'&&!top&&w>=80&&h>=80) {
    for(const anchor of [x+8,x+w-36])for(const rail of [y+8,y+h-20]) {
      body+=strap(anchor,rail,28,12,shade(color,-16),20)+bolt(anchor+13,rail+6,3.8,wood.handle);
    }
  }
  return within(body,[[x,y,w,h]]);
}

function panel(wood,x,y,w,h) {
  const {color,style}=wood;
  const board=bevel(x,y,w,h,5,5,shade(color,4),29);
  let body=board+bevel(x+6,y+6,w-12,h-12,4,3,shade(color,-16),-22);
  const u=x+9,v=y+9,a=w-18,b=h-18;
  body+=veneer(wood,u,v,a,b);
  if(style==='jungle'&&w<=58&&h>65) {
    for(const rail of [v+11,v+b-23]) {
      body+=strap(u,rail,a,12,shade(color,-25),24)+bolt(u+8,rail+6,3.2,wood.handle);
    }
  }
  if(style==='louver'||style==='crimson') {
    const rows=Math.max(2,Math.round(b/23));
    for(let i=0;i<rows;i++) {
      const pitch=b/rows;
      body+=bevel(u+1,v+pitch*i+1,a-2,pitch-2,2,2,shade(color,-22),-22)+
        polygon([[u+1,v+pitch*i],[u+a-1,v+pitch*i],[u+a-4,v+pitch*i+4],
          [u+a*0.35,v+pitch*i+5],[u+3,v+pitch*i+3]],shade(color,15));
    }
  }
  if(['warped','cherry','mangrove'].includes(style)) {
    const n=style==='mangrove'&&b>70?2:1;
    for(let i=0;i<n;i++) {
      const c=u+a/2,d=v+b*(i+0.5)/n,r=a*0.45,s=b*0.45/n;
      const diamond=(t,dy)=>[[c-3,d-s*t+dy],[c+r*t,d-2+dy],[c+1,d+s*t+dy],[c-r*t,d+2+dy]];
      body+=polygon(diamond(1,2),shade(color,24))+polygon(diamond(1,-2),shade(color,-29))+
        polygon(diamond(0.77,0),shade(color,6));
      if(style==='warped')body+=polygon([[c-r,d+1],[c-5,d-s*0.52],[c+r*0.18,d+s*0.44],
        [c+r,d-5],[c+5,d+s*0.69],[c-9,d-s*0.19]],shade(color,28));
      if(style==='cherry'&&a>=32&&b>=46)body+=polygon([[c,d-4],[c-5,d-8],[c-10,d-6],
        [c-8,d+1],[c,d+8],[c+7,d+1],[c+8,d-7],[c+3,d-8]],shade(color,-30));
    }
  }
  return body;
}

function chamber(wood,x,y,w,h) {
  const color=shade(wood.color,-32);
  return bevel(x,y,w,h,3,6,color,-29)+
    veneer({...wood,color:shade(color,-16),grain:90,boards:4,style:'plain'},x+6,y+6,w-12,h-12)+
    rectangle(x+5,y+5,w-10,h-10,'110b0b',0.42)+
    polygon([[x+5,y+6],[x+w-5,y+6],[x+w-5,y+13],[x+13,y+16],[x+8,y+h-7]],'130a11',0.32);
}

function shell(wood,height=128) {
  const {color}=wood;
  return rectangle(0,0,128,height,shade(color,-52))+bevel(0,0,128,height,4,4,color,23)+
    bevel(7,7,114,height-14,3,3,shade(color,-36),-17);
}

function hinge(wood,x,y) {
  return bevel(x-3,y-14,7,28,2,2,shade(wood.handle,-34),21)+bolt(x,y-8,3.4,wood.handle)+bolt(x,y+8,3.4,wood.handle);
}

function handle(wood,x,y,vertical=false,compact=false) {
  const {handle,style}=wood;
  const length=compact?16:24;
  const rivet=style==='knot'||style==='cherry'||style==='crimson';
  if(rivet)return disk(x,y,compact?7:10,shade(handle,-46),7,-27,3)+bolt(x,y,compact?5:7,handle);
  const bar=bevel(-length/2-1,-3,length+3,10,3,2,'322521')+strap(-length/2,-5,length,9,handle,35)+
    polygon([[-length/2+1,1],[-length/2+2,-3],[-length/2+7,-3],[-length/2+4,1]],'ffffef',0.53);
  return move(x,y,vertical?group('rotate(90)',bar):bar);
}

function drawer(wood,x,y,width,height,open) {
  if(open)return chamber(wood,x,y,width,height);
  return panel(wood,x,y,width,height)+handle(wood,x+width/2,y+height*(width<64?0.36:0.48),false,width<64);
}

// Leave the spines and pages in their own bay when the neighbouring door swings away.
function books(x,y,lower) {
  const spines=lower?
    [['487143',8,41,-9],['984030',10,34,-10],['90414e',10,34,-10],['b69227',11,42,0]]:
    [['9d3327',12,41,0],['316458',9,40,0],['385782',11,44,0],['c2a53b',9,37,5]];
  let body='';
  for(const [color,w,h,angle] of spines) {
    const leaf=bevel(0,-h,w,h,1,1.5,color,21)+rectangle(1,-h+4,w-2,2,'eedcaf')+
      rectangle(1,-7,w-2,2,'e2bd71')+rectangle(3,-h+11,w-6,9,shade(color,-28));
    body+=move(x,y,group('rotate('+angle+')',leaf));
    x+=w+1;
  }
  return body;
}

function crock(x,y,width,height,color) {
  const vessel=polygon([[17,24],[80,24],[78,36],[97,50],[90,93],[74,100],[24,100],[10,90],[6,49],[21,37]],
    shade(color,-28))+polygon([[23,28],[69,28],[87,48],[76,91],[27,94],[17,56]],color)+
    polygon([[26,38],[39,35],[36,79],[21,59]],shade(color,37))+
    bevel(10,18,79,15,4,4,shade(color,18),27)+bevel(17,0,63,22,3,4,'a88350')+
    polygon([[34,59],[72,56],[69,82],[34,82]],'e2cea2');
  return move(x,y,group('scale('+width/100+' '+height/100+')',vessel));
}

// The source glass is opaque. Draw the inside and its reflections under a tinted glass face.
function glass(x,y,w,h,round=false) {
  const radius=round?22:6;
  return polygon(octagon(x,y,w,h,radius),'a8c5cd',0.6)+
    polygon([[x+5,y+h*0.41],[x+w*0.54,y+7],[x+w*0.8,y+8],[x+6,y+h*0.62]],'e9ffff',0.57)+
    polygon([[x+w*0.45,y+h-12],[x+w-6,y+h*0.56],[x+w-6,y+h*0.71],[x+w*0.67,y+h-11]],'f3fbff',0.4);
}

module.exports={veneer,panel,chamber,shell,hinge,handle,drawer,books,crock,glass};
