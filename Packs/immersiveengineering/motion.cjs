'use strict';

const frames=(count,draw)=>Array.from({length:count},(_,index)=>draw(index));
const leather='9c5239';
function belt(t,key,index) {
  const {rail,plate,cut,facet,stud,fill,line,steel,iron,polished,dark}=t;
  const cleats=key==='vertical',split=key==='split',period=split?8:16;
  const end=split?8:16;
  let motion='';
  for(const offset of [index-period,index]) {
    motion+=rail(0,offset,16,period,leather,12)+fill(0,offset,1.4,period,'703524')+
      fill(14.6,offset,1.4,period,'703524')+fill(0,offset,16,0.24,dark);
    motion+=facet([[2,offset+0.4],[10,offset+0.4],[4,offset+1.4]],'d88c50',0.35);
    if(cleats)for(const y of [offset+1,offset+9])motion+=plate(2,y,12,2.7,iron)+
      rail(2.4,y,11.2,1.6,polished)+stud(3.3,y+0.8)+stud(12.7,y+0.8);
  }
  // Stitch both ends after the belt itself, so the section joint survives across frame zero.
  for(const y of [index,index+period])for(let x=2;x<15;x+=2) {
    motion+=line([[x,y-0.5],[x+0.18,y+0.45]],0.47,'6a3725')+
      line([[x-0.16,y-0.32],[x-0.05,y+0.42]],0.14,'d88955');
  }
  let body=fill(0,0,16,16,leather)+cut(0,0,16,end,motion);
  if(key==='dropper')body+=plate(4,4,8,8,iron)+plate(4.7,4.7,6.6,6.6,steel,-29)+
    t.ribs(5.4,5.4,5.2,5.2,4,iron);
  if(split) {
    let seam='';
    for(let x=-8;x<=24;x+=8)seam+=line([[x+index,8],[x+index+1.2,15.4]],0.37,'632f22');
    body+=cut(0,8,8,8,t.group('translate(128 0) scale(-1 1)',seam))+cut(8,8,8,8,seam)+splitter(t);
  }
  return body;
}

function splitter(t) {
  const {facet,stud,rail,iron,steel,polished}=t;
  return facet([[7,8],[9,8],[9.8,12],[14,15],[2,15],[6.2,12]],iron)+
    facet([[7.2,8],[8.4,8],[8.8,12.9],[3,15],[6.6,12]],steel)+
    facet([[7.1,8],[7.7,8],[7,12.2],[5,13.5],[6.5,11.5]],polished)+
    rail(0,15,16,1,iron)+stud(8,13,0.69);
}

function casing(t,key) {
  const {plate,panel,rail,stud,fill,lamp,steel,polished,iron,red,blue}=t;
  if(key==='colour')return rail(0,0,1,16,'f3f3f3')+rail(15,0,1,16,'f3f3f3');
  if(key==='split_wall')return fill(0,8,16,8,iron)+splitter(t);
  if(key==='redstone')return plate(0,0,16,8,iron)+panel(4,0,6,10,steel,iron,false)+
    panel(10,0,6,10,steel,iron,false)+lamp(13,4,1.6,red)+plate(0,8,4,6,iron)+
    rail(13,8,3,4,iron)+rail(1,8,1,3,blue)+rail(0,11,2,5,'ee1d13')+rail(2,11,2,3,t.black);
  if(key==='casing_top')return fill(0,0,16,16,iron);
  if(key==='casing_walls')return rail(0,0,1,16,iron)+rail(15,0,1,16,iron);
  let body=plate(0,0,16,16,iron);
  if(key==='casing_side')for(const x of [1.6,14.4])for(const y of [1.6,14.4])body+=stud(x,y,0.88,polished);
  return body;
}

// Base, light, bubbles, band count, turbulence, seed.
const liquids={
  acetaldehyde:['e6e0c9','fffce5',3,4,0.8,111],
  biodiesel:['633d1b','9e6923',5,4,0.63,127],
  concrete:['a4a2a0','bebbb5',0,6,0.3,132],
  creosote:['452819','803e28',0,4,0.42,147],
  ethanol:['cecfcb','f5f8f2',6,5,1,160],
  herbicide:['ddae5f','ffe697',4,4,0.9,175],
  hot_metal:['ea8a11','ffdd52',12,3,0.94,181],
  plantoil:['8e8c45','d9d653',0,5,0.75,196],
  potion:['d0d0d0','ffffff',8,5,0.99,202],
  redstone_acid:['e1282e','ff6253',7,6,1.01,221],
  resin:['a46023','dc9440',0,3,0.61,237]
};

function liquid(t,sheet,key,flow) {
  const [color,glow,bubbles,bands,bend,seed]=liquids[key];
  const molten=key==='hot_metal',resin=key==='resin',opaque=molten||key==='concrete';
  const bounce=!flow&&(molten||resin);
  const count=bounce?(resin?16:20):32;
  const draw=t.use('fluid');
  const strip=sheet(frames(count,i=>[draw({
    color,glow,flow,bubbles,seed,bands:flow?bands+2:bands,bend:flow?bend*0.53:bend,depth:molten?25:14,
    opacity:opaque?1:resin?0.65:flow?0.72:0.77,phase:i/(bounce?count*2:count)
  })]));
  const animation={};
  if(resin)animation.frametime=3;
  if(['plantoil','creosote'].includes(key)||(!flow&&['potion','redstone_acid','hot_metal'].includes(key))) {
    animation.frametime=2;
  }
  if(key==='concrete'&&flow)animation.frametime=4;
  if(bounce)animation.frames=frames(count,i=>i).concat(frames(count-2,i=>count-2-i));
  if(flow&&!molten&&key!=='potion') {
    strip.w*=2;
    strip.h*=2;
    strip.body=t.group('scale(2)',strip.body);
  }
  return {...strip,mcmeta:{animation}};
}

function fire(t,index) {
  let body='';
  const clock=index*Math.PI/16;
  const tongues=[[6,12,1],[12.4,8,3],[2.2,9,6],[8.8,6,9]];
  for(const [tone,alpha,radius,scale] of [['acacac',0.62,3.44,1],['dedede',0.88,2.88,0.79],['ffffff',1,2.4,0.58]]) {
    for(const [x,height,phase] of tongues) {
      const sway=2.4*Math.sin(clock+phase),curl=1.6*Math.cos(2*clock+phase);
      const length=scale*(height+1.9*Math.cos(clock+phase));
      const path=[[-1,0],[-0.9,0.3],[-0.47,0.58],[-0.4,0.77],[0,1],[0.15,0.72],[0.49,0.52],
        [0.43,0.34],[0.82,0.51],[0.93,0.22],[1,0]];
      const point=([u,v])=>[x+u*radius+v*sway+curl*Math.sin(v*Math.PI*2),16-length*v];
      body+=t.facet(path.map(point),tone,alpha);
    }
  }
  return body;
}

function hemp(t,key) {
  const {line,facet,shade}=t;
  const upper=key==='top0',potted=key==='potted',mature=upper||key==='bottom4'||potted;
  const height=upper||potted?15.9:[8,10,14,16,16][Number(key.at(-1))];
  let body='';
  function leaf(x,y,dx,dy,color) {
    const shape=[[0,0],[0.26,-0.19],[0.39,-0.12],[0.4,-0.21],[0.65,-0.14],
      [1,0],[0.7,0.14],[0.69,0.09],[0.52,0.19],[0.48,0.12],[0.26,0.17]];
    const point=([u,v])=>[x+u*dx-v*dy,y+u*dy+v*dx];
    body+=facet(shape.map(point),shade(color,-21))+facet(shape.slice(0,6).map(point),shade(color,13))+
      line([[x,y],point([0.7,0])],0.14,shade(color,27));
  }
  for(const [root,lean] of potted?[[6,-1],[10,1],[8,0]]:[[5,-1],[11,1],[8,0]]) {
    const top=(upper||key==='bottom3'?1.9:0.32)*Math.abs(lean)+16-height;
    const tip=root+(mature&&!upper&&!potted?0:lean);
    const points=[[root,16],[root-lean*0.45,14],[root+0.42,(top+16)/2],[tip,top+0.8]];
    if(key==='bottom4')points.push([root,0]);
    body+=line(points,0.88,'23411e')+line(points,0.44,mature?'7a9030':'4d932b');
    const leaves=Math.floor(height/3);
    for(let i=0;i<leaves;i++) {
      const v=i/leaves,y=(14-4*potted)*(1-v)+(top+0.8)*v;
      const x=root+(tip-root)*v+0.1;
      const length=(4.7-v*(upper?2.15:1.04))*(potted?0.82:1);
      for(const sign of [-1,1]) {
        const color=mature?(sign>0?'39652a':'678432'):(sign>0?'22703a':'37963e');
        const phase=i*1.87+sign*root+(upper?1.5:0);
        const size=sign*length*(1+0.17*Math.sin(phase));
        const lift=1.48*Math.cos(phase)+0.4-v*2.34-(upper?0.82:0);
        leaf(x,y,size,lift,color);
        if(i%2===1||mature)leaf(x,y,size*(upper?0.6:0.72),lift-1.63,shade(color,5));
      }
    }
    if(key!=='bottom4')leaf(tip,top+2.4,0.14,-2.4,mature?'879534':'49a336');
  }
  return body;
}

module.exports=function motion(add,atlas) {
  atlas('conveyor',casing,{16:['casing_full','casing_side','casing_top','casing_walls','colour','redstone',
    'split_wall']});
  for(const key of ['conveyor','dropper','vertical','split']) {
    const count=key==='split'?8:16;
    add('conveyor/'+(key==='conveyor'?'':key+'_')+'off',t=>belt(t,key,count/2));
    add('conveyor/'+key,(t,{sheet})=>({
      ...sheet(frames(count,index=>[belt(t,key,index)])),mcmeta:{animation:{frametime:1}}
    }));
  }
  for(const key of Object.keys(liquids))for(const flow of [true,false]) {
    add('fluid/'+key+(flow?'_flow':'_still'),(t,{sheet})=>liquid(t,sheet,key,flow),
      key==='hot_metal'||key==='concrete'?'opaque':'translucent');
  }
  add('shaders/greyscale_fire',(t,{sheet})=>({
    ...sheet(frames(32,i=>[fire(t,i)])),mcmeta:{animation:{frames:frames(32,i=>(16+i)%32)}}
  }),'cutout');
  for(const key of ['bottom0','bottom1','bottom2','bottom3','bottom4','potted','top0']) {
    add('hemp/'+key,t=>hemp(t,key),'cutout');
  }
};
