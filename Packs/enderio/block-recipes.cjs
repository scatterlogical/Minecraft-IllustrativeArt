'use strict';

// The body of a component uses model units, 0..16, including on double and quadruple resolution UV sheets.
const recipes=[];
function studio(ctx) {
  const kit=ctx.use('seasonal')(ctx);
  const {r,shade,panel,disk,repeat,bolt,box,compose}=kit;
  const {strapFace}=ctx.use('hardware');
  const metal=(color,extra={})=>kit.scale(1/8,1/8,ctx.tile('steel',{
    color,rim:11,studs:1,corner:6,depth:19,shine:0.065,chipping:0.72,...extra
  }));
  const blank=(x,y,w,h,c,lip=0.4,depth=23)=>r(x,y,w,h,shade(c,-depth))+panel(x,y,w,h,c,lip,depth);
  const trim=(x,y,w,h,c,chip=0.57)=>strapFace(x,y,w,h,c,27,chip);
  const hole=(body,...rects)=>compose({body,mask:rects.map(v=>box(...v)).join(' '),reverse:true});
  const corners=(c,a=1.1,size=0.47)=>repeat(4,i=>bolt(i%2?16-a:a,i>1?16-a:a,size,c));
  const socket=(x,y,size,c,inner='181c22')=>disk(x,y,size,c,8,27)+
    disk(x,y,size*0.75,shade(c,-21),8,-27)+disk(x,y,size*0.54,inner,8,11);
  return {...kit,metal,blank,trim,hole,corners,socket};
}

function add(key,draw,alpha='opaque',units=16,timeline=null) {
  function render(ctx) {
    const k=studio(ctx);
    if(!timeline)return k.atlas(k.scale(units/16,units/16,draw(k)),units);
    const [count,animation]=timeline;
    const {body}=ctx.sheet(Array.from({length:count},(_,i)=>[k.atlas(draw(k,i,i/count)).body]));
    const w=units*8;
    return {body:k.scale(units/16,units/16,body),w,h:w*count,mcmeta:{animation}};
  }
  recipes.push({key:'block/'+key,draw:render,composition:true,alpha});
}

const cut=(key,draw,units)=>add(key,draw,'cutout',units);
const ping=(n,frametime=2)=>[n,{frametime,frames:Array.from({length:n*2-2},(_,i)=>i<n?i:n*2-i-2)}];
for(const name of ['materials','networks','machines','fluids'])require('./'+name+'.cjs')({add,cut,ping});
module.exports=recipes;
