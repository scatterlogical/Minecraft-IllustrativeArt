'use strict';
const metalloids={ferricore:'aeecdc',blazegold:'c76444',celestigem:'28d3c7',eclipsealloy:'283548',
  coal_t1:'84b7b5',coal_t2:'9e462c',coal_t3:'219f83',coal_t4:'304c59'};
const soils=['719f9f','d2884c','2dcac4','344653'];
const plasma=['827488','c42209','007668','083142'];
const glows=['edddca','ffae29','4ce6b6','1b93b3'];
const spent=['645868','7a3631','125548','0a202a'];

function spires(ctx,stone) {
  const {polygon,shade,rectangle,move}=ctx.use('core');
  const base=metalloids[stone];
  function facet(x,y,width,height,bias) {
    const w=8*width,h=8*height;
    const col=shade(base,bias),d=shade(col,-36);
    return move(x*8,y*8,rectangle(0,0,w,h,d)+
      polygon([[0,0],[w,0],[w*0.78,0.32*h],[0.41*w,0.44*h],[0,h*0.2]],shade(col,24))+
      polygon([[0,0.2*h],[w*0.41,h*0.44],[w*0.26,h],[0,h]],col)+
      polygon([[w*0.41,h*0.44],[0.78*w,0.32*h],[w*0.65,0.88*h],[w*0.26,h]],shade(col,-14))+
      polygon([[0.04*w,0.07*h],[0.7*w,0.1*h],[w*0.46,0.25*h],[0.17*w,0.3*h]],shade(col,65)));
  }
  // JAR UV ranges of the common six-cuboid deposit, including the mirrored caps.
  let body=facet(0,0,5,5,-18)+facet(5,0,3,3,9)+facet(8,0,3,3,25)+facet(5,3,2,2,-7)+facet(5,5,2,2,18);
  body+=facet(0,5,2,3,-6)+facet(0,8,2,2,19)+facet(2,5,2,2,-11)+facet(2,7,2,2,21);
  return body+facet(12,0,2,6,8)+facet(14,0,2,6,-9)+facet(14,6,2,2,32);
}

function compound(ctx,name,tier) {
  const {shade,turn,polygon}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  const material=name.split('_block')[0];
  if(name==='celestigem_block')return ctx.use('crystal')({habit:'jewel',color:metalloids[material],glint:'e6fffc'});
  if(name==='charcoal')return ctx.use('rock')({color:'242124',depth:12,count:18,stretch:1.8});
  if(name.startsWith('coalblock')) {
    let body=ctx.use('rock')({color:'17191f',depth:15,count:12,openPlanes:false,gap:0.12});
    const color=metalloids['coal_t'+tier];
    for(const [x,y,r]of [[18,17,13],[68,32,17],[116,18,11],[30,79,16],[89,89,23],[72,117,10]]) {
      body+=disk(x,y,r,shade(color,-53),6,-13)+disk(x,y-2,r*0.82,shade(color,-28),6,30)+
        polygon([[x-r/2,y],[x-2,y-r*0.7],[x+r*0.6,y-3],[x+2,y+1]],shade(color,35));
    }
    return body;
  }
  const color=metalloids[material];
  if(!color)throw Error(name);
  const {strap}=ctx.use('hardware');
  let body=ctx.use('panel')({color,rim:12,corner:3,depth:27,studs:1,shine:0.12});
  const line=strap(22,30,84,12,shade(color,8),25);
  return body+line+turn(180,line)+strap(22,58,84,12,shade(color,6),25);
}

function pattern(ctx,name) {
  const {rectangle,polygon,move}=ctx.use('core');
  const {ripples,compose}=ctx.use('surface');
  if(name==='goorender_blank')return rectangle(0,0,128,128,'45384d',0);
  const body=ripples('55485f',15,3,0.74);
  if(name==='goorender_full'||name==='goopatterblock_bottom')return body;
  if(name==='goopatterblock_top') {
    const lobes=[[3,7],[26,3],[69,4],[103,15],[113,53],[111,99],[62,103],[10,95],[3,49]];
    return lobes.map(([x,y],i)=>move(x,y,polygon([[0,0],[10+i%4,-2],[17,5],[15,12],[7,17],[-1,9]],
      i%2?'55465c':'68576f'))).join('');
  }
  const stage=Number(name.slice(-1));
  // Keep the previous stage entirely filled while the new leading edge advances.
  const heights=[5,11,22,33,14,6,12,43,52,27,10,5];
  const points=heights.map((h,i)=>{
    const t=stage/8;
    return [i*128/11,Math.max(-1,128-h-(129-h)*t-6*t*(1-t)*Math.sin(i*2.3))];
  });
  const mask='M0 128L'+points.map(p=>p.join(' ')).join('L')+'L128 128Z';
  return compose({body,mask});
}

function environment(ctx,name,i) {
  const tier=Number(name.match(/tier(\d)/)?.[1])-1;
  const {shade,rectangle}=ctx.use('core');
  if(name.startsWith('goopatterns/'))return pattern(ctx,name.split('/')[1]);
  if(name.startsWith('goofarmland')) {
    const moist=name.endsWith('_moist');
    return ctx.use('granular')({color:shade(soils[tier],moist?-42:0),depth:moist?23:17,
      stones:48,segmented:true,grit:0,seed:31});
  }
  if(name.startsWith('goosoil'))return ctx.use('rock')({color:soils[tier],count:34,depth:17,roughness:0.32});
  if(name.startsWith('gooblock')) {
    const dead=name.endsWith('_dead');
    const {polygon,wrap}=ctx.use('core');
    const {ripples}=ctx.use('surface');
    const c=dead?spent[tier]:plasma[tier],hot=dead?shade(c,24):glows[tier];
    let body=ripples(c,dead?12:26,3,0.63,i*0.35);
    const drops=[[28,44,13],[77,118,18],[110,50,10],[58,61,8],[91,34,6],[5,11,7],[36,106,9]];
    for(const [j,[x,y,r]] of drops.entries()) {
      const n=r+(dead?0:2*Math.sin(i*0.73+j));
      const drop=(a,b)=>polygon([[-n,0],[-n*0.37,-n*0.69],[n*0.67,-n],[n,-n*0.34],[n*0.41,n*0.53],
        [-n*0.55,n*0.86]],a,b);
      const shine=polygon([[-n,0],[-n*0.37,-n*0.69],[n*0.67,-n],[0,-n*0.28]],shade(hot,26),0.9);
      body+=wrap(x+i*1.8,y-i,drop(hot,0.72)+shine,n*2);
    }
    return body;
  }
  if(name==='portal_shader')return ctx.use('surface').ripples('119717',45,4,0.68);
  if(name==='eclipsegateblock')return rectangle(0,0,128,128,'000000',0);
  if(name.startsWith('fluid_'))return ctx.use('fluid')({color:'bebebe',glow:'e4e4e4',bands:4,bend:0.8,
    phase:i/32,opacity:180/255,depth:name==='fluid_overlay'?5:15,bubbles:0,flow:name==='fluid_flowing'});
  if(name.startsWith('time_crystal_cluster')) {
    const size={small:0,medium:1,large:2}[name.split('_').at(-1)]??3;
    return ctx.use('crystal')({height:[46,67,91,116][size],spread:13+size*6,seed:41,
      count:3,color:'8ee334',glint:'fbffb0'});
  }
  if(name.startsWith('time_crystal_')) {
    const dormant=name.includes('state');
    const color=dormant?['467346','3357b4','eb8027'][Number(name.at(-1))]:'2bc22c';
    let body=ctx.use('crystal')({habit:'matrix',color,bands:4,glint:shade(color,28)});
    if(name!=='time_crystal_block') {
      const {disk}=ctx.use('hardware');
      const {polygon}=ctx.use('core');
      body+=disk(64,64,26,shade(color,-43),9,-31)+disk(64,64,20,shade(color,9),9,18)+
        polygon([[60,46],[66,49],[66,61],[76,67],[73,72],[59,65]],shade(color,-50));
    }
    return body;
  }
  throw Error(name);
}
module.exports={environment,spires,compound};
