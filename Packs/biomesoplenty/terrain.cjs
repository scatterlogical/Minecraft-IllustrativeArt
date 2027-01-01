'use strict';
const paint=require('./paint.cjs');
const sands={black:'27252a',orange:'df9f5c',white:'f7f1df'};

// Sand models rotate in quarter turns. Carry all six dune intersections onto the next face
// at the same stations, with reflection symmetry across the edge.
function dunes(ctx,color) {
  const {rectangle,shade,path,turn}=paint(ctx);
  const depth=color===sands.black?7:12;
  const band='M0 23C27 17 16 34 32 44S56 46 54 68S76 87 85 94S85 106 105 128';
  const other='C65 126 90 109 70 104S38 90 40 73S16 57 17 49S9 41 0 41Z';
  const corner='M0 87C16 84 13 108 27 109S39 112 41 128H23C26 112 4 126 0 105Z';
  return rectangle(0,0,128,128,color)+path(band+'H87'+other,shade(color,-depth))+
    turn(180,path(band+'H87'+other,shade(color,-depth)))+path(corner,shade(color,-depth))+
    turn(180,path(corner,shade(color,-depth)));
}

// Salt and brimstone have independently rotated neighbours, too. The same edge crystals
// meet brushed stone on all four sides. Their centres and widths are symmetric along each edge.
function deposits(ctx,color,seed,depth,top=false) {
  const {polygon,turn,shade,rectangle,regular,random}=paint(ctx);
  const roll=random(seed);
  const size=top?14:22;
  let body=rectangle(0,0,128,128,shade(color,-depth));
  const deposit=(x,y,r,c,phase)=>{
    const shell=regular(x,y,r,top?5:7,phase);
    return polygon(shell,c)+polygon(shell.map(([u,v])=>[x+(u-x)*0.67,y+(v-y)*0.69]),shade(c,depth*0.69));
  };
  let side='';
  for(const x of top?[14,34,54]:[22,48]) {
    const c=shade(color,depth*Math.sin(x));
    const r=size*0.84;
    const chip=polygon([[x-r,-1],[x+r,-1],[x+r,5],[x+r*0.23,r],[x-r,9]],c)+
      polygon([[x-r+4,-1],[x+r-3,-1],[x+r-3,2],[x,r*0.61],[x-r+5,5]],shade(c,depth));
    side+=chip+'<g transform="translate(128 0) scale(-1 1)">'+chip+'</g>';
  }
  for(let i=0;i<4;i++)body+=turn(i*90,side);
  const count=top?6:4;
  const step=98/count;
  for(let i=0;i<count;i++)for(let j=0;j<count;j++) {
    const x=15+(i+0.25+roll()*0.5)*step,y=15+(j+0.25+roll()*0.5)*step;
    body+=deposit(x,y,size*(0.79+0.31*roll()),shade(color,depth*(roll()-0.5)),roll()*5);
  }
  return body;
}

function terrain(ctx,name) {
  const {rectangle,polygon,shade,bevel,move,mask,regular,disk,spiral,trim,turn,group}=paint(ctx);
  const rock=options=>ctx.use('rock')({seed:97,roughness:0.2,count:16,openPlanes:false,chipping:0.26,...options});
  const cover=options=>ctx.use('cover')({seed:17,height:29,thickness:13,...options});
  const mineral=name.match(/^(cut_|chiseled_)?(black|white|orange)_(sand|sandstone)(?:_(bottom|top))?$/);
  if(mineral) {
    const [,finish,type,family,face]=mineral;
    const base=sands[type];
    if(family==='sand')return dunes(ctx,base);
    const color=shade(base,-4);
    const depth=face==='top'||finish==='cut_'?8:16;
    let slab=rock({color,count:face==='bottom'?26:12,gap:0.055,depth});
    if(finish==='chiseled_') {
      const deep=shade(color,-25);
      slab+=trim({color,width:9,depth:20})+bevel(11,11,106,106,6,5,color,-25);
      const face=polygon([[25,38],[48,39],[58,61],[46,65]],deep)+
        polygon([[103,38],[80,39],[70,61],[82,65]],deep);
      slab+=face+move(-2,-4,polygon([[25,38],[45,39],[46,46]],shade(color,26))+
        polygon([[103,38],[80,39],[82,46]],shade(color,26)));
      slab+=polygon([[41,98],[41,77],[53,76],[58,65],[71,65],[76,76],[88,76],[88,98],
        [78,94],[76,86],[52,86],[48,95]],deep);
    } else if(!face&&!finish) {
      slab+=rectangle(0,0,128,13,shade(color,-11))+rectangle(0,4,128,6,shade(color,17))+
        polygon([[0,113],[38,113],[58,110],[68,115],[128,113],[128,128],[0,128]],shade(color,-8));
    }
    return slab;
  }
  if(name.startsWith('thermal_calcite')) {
    const tones=['ecc446','eda13e','ef8130','ee6328','df4921'];
    const stone=color=>rock({color,seed:83,count:21,depth:17,rounded:0.12,stretch:1.52,bevel:0.31});
    if(name.endsWith('inventory')) {
      return tones.map((c,i)=>mask(stone(c),'M0 '+Math.floor(i*25.6)+'h128v27H0Z','layer'+i)).join('');
    }
    const color=tones[(Number(name.slice(-1))||1)-1];
    const stack=stone(color);
    if(!name.includes('vent'))return stack;
    return stack+disk(64,64,41,shade(color,15),9,22,7)+disk(64,64,32,color,9,-49,8)+
      disk(64,64,24,shade(color,-103),9,-28,7);
  }
  const buds={small_rose_quartz_bud:36,medium_rose_quartz_bud:47,large_rose_quartz_bud:70,rose_quartz_cluster:114};
  if(buds[name])return ctx.use('crystal')({height:buds[name],color:'da2d64',glint:'ffddb3',spread:39});
  if(name==='rose_quartz_block')return rock({color:'e04567',count:13,depth:37,coreLight:34,variation:38});
  if(name==='dried_salt')return deposits(ctx,'928862',17,15);
  if(name==='brimstone')return deposits(ctx,'c58120',34,32);
  if(name==='brimstone_bricks')return ctx.use('masonry')({color:'c67b22',mortar:'8b410e',depth:29});
  if(name==='chiseled_brimstone_bricks')return bevel(0,0,128,128,0,8,'d49228',36)+
    bevel(14,14,100,100,4,6,'ad6316',-34)+spiral(64,64,48,48,2.35,6,'793312')+
    spiral(61,59,48,48,2.35,6,'ebac39');
  if(name==='brimstone_fumarole')return bevel(32,32,64,64,0,8,'8b3e0c',-37)+
    disk(64,64,25,'521805',8,-44,6)+disk(64,64,17,'2a0602',8,21,4);
  if(name==='brimstone_fumarole_side')return rock({color:'b1701c',depth:31,coreLight:19})+
    rectangle(0,0,128,55,'76330a',0.42)+polygon([[0,36],[46,47],[69,34],[95,43],[128,36],[128,0],[0,0]],'7f3307',0.62);
  if(name.startsWith('origin_grass_block')) {
    const snow=name.endsWith('snow');
    return cover({color:snow?'d8edf4':'83bf42',ground:'6a472f',top:name.endsWith('_top'),growth:snow?'snow':'grass'});
  }
  if(name==='mossy_black_sand_top')return deposits(ctx,'a3a3a3',14,19,true);
  if(name.startsWith('mossy_black_sand')) {
    const moss=cover({color:'a3a3a3',growth:'moss',overlay:true,height:32,thickness:21});
    if(name.endsWith('side'))return moss;
    return dunes(ctx,sands.black)+move(0,5,'<g opacity="0.28">'+moss+'</g>');
  }
  if(name.startsWith('algal_end_stone')) {
    const options={color:'be8428',growth:'moss'};
    if(name.endsWith('side'))return rock({color:'f4f6bf',gap:0.12,depth:23})+
      cover({...options,overlay:true,height:36,thickness:26});
    return cover({...options,top:true});
  }
  if(name==='glowing_moss_block')return cover({top:true,color:'1c668d',growth:'moss'});
  if(name==='glowshroom_block_inside')return rock({color:'669cd1',count:51,depth:18,rounded:0.11});
  if(name==='glowshroom_block'||name==='toadstool_block') {
    const blue=name.startsWith('glow');
    return ctx.use('organic')({tissue:'cap',color:blue?'3773c1':'bb5829',accent:blue?'6fa9e1':'e08a48',density:4});
  }
  if(name==='bramble')return ctx.use('organic')({tissue:'scales',color:'8f2a23',density:3,depth:36});
  throw Error('Unknown terrain '+name);
}
module.exports=terrain;
