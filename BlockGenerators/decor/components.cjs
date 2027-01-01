'use strict';
// Preserve the artist's motif layout. Translate its six-tone swatches into the common material parameters.
const {rectangle,polygon,bevel,group,shade,spiral}=require('../core.cjs');
const {bolt,disk}=require('../hardware.cjs');
const timber=require('../timber.cjs');
const masonry=require('../masonry.cjs');
const mechanical=require('../mechanical.cjs');
const {regular}=require('../surface.cjs');
const foliage=require('../foliage.cjs');
const textile=require('../textile.cjs');
const memo=new Map();

function cached(key,draw) {
  if(!memo.has(key)) {
    if(memo.size>=256) memo.delete(memo.keys().next().value);
    memo.set(key,draw());
  }
  return memo.get(key);
}

function fit(x,y,w,h,body) {
  return '<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="0 0 128 128" '+
    'preserveAspectRatio="none" overflow="hidden">'+body+'</svg>';
}

function board(m,x,y,w,h,i=0) {
  const seed=48+(Math.abs(i)%19);
  return fit(x,y,w,h,cached('board'+m[3]+seed,()=>timber({color:m[3],seed,boards:1,groove:9,depth:21})));
}

function boards(m,count=5) {
  return cached('grain'+m[3]+count,()=>timber({color:m[3],boards:count,groove:3,seed:31,depth:22}));
}

function ashlar(m,x,y,w,h,index=0) {
  const seed=Math.abs(index)%13;
  const color=shade(m[3],seed*7%11-5);
  const edge=Math.min(5,w/9,h/8);
  const chips=x+w*(0.23+0.052*(seed%10)),foot=y+h-edge;
  return rectangle(x,y,w,h,shade(color,-37))+
    bevel(x+.75,y+.75,w-1.5,h-1.5,edge*1.2,edge,color,24)+
    polygon([[chips-edge,foot],[chips,foot-1.8*edge],[chips+.4*edge,foot-.5*edge],
      [chips+3.2*edge,foot-edge],[chips+3.9*edge,foot+.9]],shade(color,-20));
}

function plate(m,x,y,w,h,t=4,reverse=false) {
  const r=Math.min(t,w*.36,h*.36);
  return bevel(x,y,w,h,r,r*.72,reverse?m[2]:m[3],reverse?-29:29);
}

function pin(x,y,size=1) {
  return bolt(x,y,size*5.8,'c19462');
}

function gear(m,x,y,size=1) {
  const side=86*size;
  return fit(x-side/2,y-side/2,side,side,cached('gear'+m[3],()=>
    mechanical({color:m[3],teeth:10,trim:m[1],spokes:5})));
}

function pair(m,s) {
  const teeth=12;
  const {wheels,scale}=require('../spur.cjs').mesh(teeth,0,61);
  return group('rotate(36 64 64)',wheels.map(({x,tilt},i)=>{
    const metal=i?m:s;
    const wheel=mechanical({color:metal[3],trim:metal[1],tilt,teeth});
    const scoped=wheel.replaceAll('id="cut','id="wheel'+i+'cut').replaceAll('#cut','#wheel'+i+'cut');
    return fit(x-scale*64,64-scale*64,128*scale,128*scale,scoped);
  }).join(''));
}

function gem(m,x,y,size=1) {
  const r=17.4*size;
  return disk(x,y,r,m[3],5,46,r*.38,.22)+polygon(regular(x-r*.12,y-r*.2,r*.26,5),m[5],.71);
}

function toolkit(kit) {
  const ramp=hex=>[-62,-42,-19,0,25,53].map(d=>shade(hex,d));
  const fill=(m,i,x=0,y=0,w=128,h=w)=>rectangle(x,y,w,h,m[i]);
  const at=(x,y,art,s=1,r=0)=>group('translate('+x+' '+y+') rotate('+r+') scale('+s+')',art);
  return {...kit,group,at,plate,pin,gear,gem,board,boards,ramp,fill};
}

function bind(f) {
  const pave=(m,pattern)=>{
    if(pattern==='running_bond'||pattern==='square_paving') {
      const brick=pattern==='running_bond';
      return cached(pattern+m[3],()=>fit(0,0,128,128,masonry({bounded:true,rows:4,columns:brick?2:4,
        color:m[3],mortar:shade(m[3],-35),edge:3.2,variation:12,stagger:brick?.5:0,seed:52})));
    }
    return f.pave(m,pattern);
  };
  const log=(m,top,stripped)=>cached('trunk'+m[3]+top+stripped,()=>fit(0,0,128,128,
    timber({color:stripped||top?m[3]:shade(m[3],-22),boards:7,bark:!top,endgrain:top,
      depth:stripped?11:23,grain:stripped?1:3})));
  const wool=m=>cached('wool'+m[3],()=>textile({color:m[3],depth:9,density:4}));
  const scroll=m=>spiral(65,66,52,52,2.2,5,m[1],-.32)+spiral(62,61,52,52,2.2,5,m[4],-.32);
  return {...f,pair,foliage,log,wool,scroll,ashlar,pave};
}
module.exports={toolkit,bind,fit};
