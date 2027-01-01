'use strict';
const paint=require('./paint.cjs');
const sequence=n=>Array.from({length:n},(_,i)=>i);
const timings={
  anomaly:[16,1],blood_flow:[16,3],blood_still:[20,6,true,[...sequence(20),...sequence(18).map(i=>18-i)]],
  liquid_null_flow:[16,3],liquid_null_still:[9,4,false,[0,1,2,3,4,4,4,4,4,4,3,2,1,0,5,6,7,8,8,8,8,8,8,7,6,5]],
  eyebulb_bottom:[26,3,true],eyebulb_top:[26,3,true],
  hair:[12,2],pus_bubble:[4,2,false,[0,1,2,3,2,1,...Array(14).fill(0)]],
  flesh:[3,16,true,[0,1,0,2,0,1,2,1]],flesh_alt:[3,24,true,[2,1,2,0,1,0,2,0]],porous_flesh:[2,32,true,[0,1]]
};

// The magenta checker is intentional. The null overlays on end stone are complementary.
function voidPattern(ctx,name,frame) {
  const {rectangle,wrap,group,move}=paint(ctx);
  const plant=name.startsWith('null_plant');
  const black=rectangle(0,0,64,64,'000000')+rectangle(64,64,64,64,'000000');
  const magenta=rectangle(0,64,64,64,'f800f8')+rectangle(64,0,64,64,'f800f8');
  if(name.startsWith('null_overlay'))return name.endsWith('_alt')?magenta:black;
  const tile=black+magenta;
  if(plant)return name.endsWith('_alt')?rectangle(16,80,48,48,'f800f8')+
    rectangle(64,80,48,48,'000000'):move(16,32,group('scale(.75)',tile));
  if(name==='liquid_null_flow')return wrap(0,8*frame,tile,128);
  const phase=frame<5?frame:4-frame;
  return wrap(8*phase,-8*phase,tile,128);
}

function eyes(ctx,name,frame) {
  const {disk,polygon,move,cane,regular,shade}=paint(ctx);
  const closed=name.endsWith('closed');
  const skin='963b34';
  let face=cane([[56,267,1.4],[71,217],[43,170],[54,123],[31,65]],15,'832c24')+
    cane([[109,260,1.4],[93,195],[103,154],[103,116],[85,51],[102,-5]],12,'77231e')+
    cane([[22,261],[18,191],[34,167],[21,139],[22,104],[39,88]],8,'6e211d');
  for(const [i,[x,y,r]] of [[45,58,38],[97,96,20],[52,186,28],[32,244,16]].entries()) {
    const angle=Math.floor(frame/5)*1.43+i+0.08*Math.sin(frame*Math.PI/13);
    const dx=Math.cos(angle)*r*0.24,dy=Math.sin(angle)*r*0.28;
    face+=disk(x,y,r*1.17,'6d211e',9,42,r*0.31)+disk(x,y,r,skin,10,25,r*0.21);
    if(closed) {
      face+=cane([[x-r*0.86,y-4,0.2],[x,y+2],[x+r*0.87,y-2,0.23]],6,'6f2419');
    } else {
      const bulb=regular(x,y,r*0.8,10);
      face+=polygon(bulb,'d77864')+polygon(regular(x+dx,y+dy,r*0.44,8),'a02315')+
        polygon([[x+dx,y+dy-r*0.46],[x+dx+r*0.18,y+dy],[x+dx,y+dy+r*0.46],[x+dx-r*0.22,y+dy]],'351010')+
        polygon(regular(x-r*0.29,y-r*0.32,r*0.18,5),'ffc5ab');
    }
  }
  return name.includes('bottom')?move(0,-128,face):face;
}

function creature(ctx,name,frame=0) {
  const {cane,disk,polygon,regular,rectangle,wrap,random,shade,group,move,compose,spiral,bevel}=paint(ctx);
  if(name.includes('null'))return voidPattern(ctx,name,frame);
  if(name.startsWith('eyebulb'))return eyes(ctx,name,frame);
  if(name==='anomaly') {
    const colors=['9285b6','4c575d','9dabb1','5e7379','885777','becac0'];
    const roll=random(721+frame*307);
    let page=rectangle(0,0,128,128,'787679');
    for(let i=0;i<58;i++) {
      const w=4+roll()*33,h=2+roll()*9;
      page+=wrap(128*roll(),128*roll(),polygon([[0,0],[w,0],[w-5,h],[7,h],[2,2]],
        colors[Math.floor(roll()*colors.length)],0.7),42);
    }
    return page;
  }
  if(name==='wispjelly') {
    return ctx.use('fluid')({color:'bdedec',glow:'edffff',bands:4,bubbles:0,opacity:64/255,depth:16});
  }
  if(name.startsWith('blood')) {
    const flow=name.endsWith('flow');
    return ctx.use('fluid')({color:'87252a',glow:'af4843',flow,depth:19,bubbles:0,bands:4,
      opacity:name.endsWith('underwater')?1:200/255,phase:frame/(flow?16:20)});
  }
  if(name==='hair') {
    let tuft='';
    for(const [i,x] of [17,48,79,107].entries()) {
      const sway=Math.sin(frame*Math.PI/6+i*2.1);
      tuft+=cane([[x,132],[x,98],[x-8*sway,55],[x+12*sway,15+11*i,0.18]],8,'db9978',0.38,i)+
        cane([[x,132],[x,103],[x-4*sway,80,0.71]],10,'ae493c');
    }
    return tuft;
  }
  if(name==='pus_bubble') {
    let body='';
    for(const [x,r] of [[42,12],[92,9],[70,18]]) {
      const radius=r+frame*2;
      body+=disk(x,128,radius,'b15037',10,48,5)+disk(x-5,128-radius*0.59,4,'ffbc8f',6,30);
    }
    return body;
  }
  if(['flesh','flesh_alt','porous_flesh'].includes(name)) {
    // Distend the centres of the same lobes without moving the border or shifting the whole surface.
    const porous=name==='porous_flesh';
    const dark=porous?'71241e':'872521';
    const roll=random(name==='flesh_alt'?651:375);
    let body=rectangle(0,0,128,128,dark);
    for(let i=0;i<16;i++) {
      const x=(i%4+roll()*0.72)*32,y=(Math.floor(i/4)+roll()*0.77)*32;
      const r=22+roll()*6+2*Math.sin(i*3.2+frame*2.1);
      const color=shade('9c322a',roll()*17-10+frame*4);
      let lobe=disk(0,0,r,color,9,20,6)+polygon(regular(-7,-9,6,7),'ec9580',0.21);
      if(porous&&i%2)lobe+=disk(1,1,r*0.65,'611910',8,-34,6);
      body+=wrap(x,y,lobe,36);
    }
    return body;
  }
  if(name.startsWith('spider_egg')) {
    const side=name.endsWith('side'),bottom=name.endsWith('bottom');
    const x=64,y=side?69:64;
    const eggshell=disk(x,y,bottom?53:61,'f1eadb',10,39,11)+spiral(x,y,43,45,2.6,10,'d8ceb8');
    if(bottom)return eggshell;
    let body=eggshell;
    const cleft=side?[[35,39],[83,50],[99,86],[40,97]]:[[64,64]];
    for(const [u,v] of cleft) {
      const r=side?10:22;
      body+=disk(u,v,r,'840e10',6,-43,4)+polygon(regular(u-3,v-2,5,5),'fa3322');
    }
    for(let i=0;i<6;i++) {
      const v=i*21+12;
      body+=cane([[14,v+5],[48,v-7],[79,v+4],[110,v-5]],6,'f7f4ed',0.47,i);
    }
    return body;
  }
  if(name==='barnacles') {
    // Each front and all four one-pixel returns share a single cuboid's footprint.
    return [[0,1,4],[10,0,4],[11,9,4],[5,6,4],[1,11,4],[6,2,3],[13,5,3],[7,13,3]].map(([u,v,w])=>{
      const x=u*8,y=v*8,r=w*4;
      return bevel(x,y,r*2,r*2,0,4,'b5b5ad',42)+disk(x+r,y+r,r*0.69,'635f56',7,-38,4)+
        disk(x+r,y+r,r*0.38,'2d2930',6,21);
    }).join('');
  }
  throw Error(name);
}

function strands(ctx,name) {
  const {cane,polygon,disk,move}=paint(ctx);
  const strand=name.includes('strand'),alt=name.endsWith('_alt');
  let body='';
  if(name.startsWith('glowworm_silk')) {
    for(const [i,x] of [14,37,62,88,109].entries()) {
      const end=strand?133:[35,62,121,78,50][i];
      body+=cane([[x,-4],[x,10],[x+4,end*0.58],[x,end-6],[x,end,strand?1:0.32]],5,'4ebde8')+
        disk(x,end-(strand?16:9),4,'d5ffff',6,33,1);
    }
  } else if(name.startsWith('flesh_tendons')) {
    for(const [i,x] of [14,47,84,109].entries()) {
      const end=strand?134:[93,118,74,103][i];
      body+=cane([[x,-6],[x,12],[x+(alt?-9:9),55,alt?1.2:1],[x,end-15],[x,end,strand?1:0.09]],
        17,'92302a',0.53,i);
    }
    if(!strand||alt)body+=cane([[18,39],[32,79],[58,91],[86,57]],14,'8d251d');
  } else {
    const thread=(...points)=>cane(points,3.4,'f4f5f7',0.08);
    if(name.startsWith('stringy_cobweb')) {
      body=thread([-1,129],[38,89],[88,40],[129,-1]);
      if(alt)body+=thread([58,69],[74,65],[88,77]);
      if(name.endsWith('top'))body+=thread([0,0],[84,44])+thread([0,0],[38,89])+thread([47,26],[28,62]);
      if(name.endsWith('bottom'))body+=thread([128,128],[45,83])+thread([128,128],[89,39])+thread([77,101],[104,79]);
    } else if(name==='webbing') {
      for(let i=-2;i<=2;i++) {
        body+=thread([i*45-10,0],[i*45+39,64],[i*45+118,128])+
          thread([128+i*45,0],[i*45+65,49],[i*45,128]);
      }
    } else if(name.startsWith('hanging_cobweb')) {
      const single=name.endsWith('single'),broken=name.endsWith('broken');
      for(const x of [16,112]) {
        const end=strand?134:broken?58:single?85:109;
        body+=thread([x,-6],[x,8],[x+4,end*0.49],[x,end-12],[x,end]);
      }
      if(!broken)body+=thread([18,14],[43,42],[86,53],[113,16])+thread([18,47],[55,69],[86,53]);
      if(!single&&!broken)body+=thread([17,93],[76,24],[113,17])+thread([17,47],[66,7],[112,87]);
      if(broken)body+=thread([18,26],[49,42],[57,86])+thread([112,13],[94,33],[84,61]);
    } else throw Error('Unassigned strand '+name);
  }
  return body;
}

function animate(ctx,name) {
  const [count,frametime,interpolate,frames]=timings[name];
  const animation={frametime};
  if(interpolate)animation.interpolate=true;
  if(frames)animation.frames=frames;
  const flow=name.endsWith('flow');
  const art=ctx.sheet(sequence(count).flatMap(i=>{
    const frame=creature(ctx,name,i);
    return flow?[[frame,frame],[frame,frame]]:[[frame]];
  }));
  return {...art,mcmeta:{animation}};
}
module.exports={timings,creature,strands,animate};
