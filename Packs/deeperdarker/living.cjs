'use strict';

function door(ctx,echo,part,color) {
  const {shade,bevel,rectangle,polygon,move}=ctx.use('core');
  const {compose,trim,path}=ctx.use('surface');
  const {bolt,strapFace}=ctx.use('hardware');
  const trap=part==='trapdoor',top=part==='door_top';
  const iron=echo?'64616f':'234247';
  let body=ctx.use('timber')({color,seed:61,boards:4,angle:90,depth:13,groove:4});
  if(echo) {
    const aperture=trap?'M19 27H55V49H19Z M73 27H109V49H73Z M19 69H55V93H19Z M73 69H109V93H73Z':
      top?'M21 31L31 22H93L106 30V56L25 58L21 52Z M23 69H104L101 92L89 99H33L24 91Z':
      'M41 70L50 49L72 41L87 60L82 76L63 90L49 84Z';
    body+=move(0,4,path(aperture,shade(color,29)))+move(0,-4,path(aperture,shade(color,-36)));
    body=compose({body,mask:aperture,reverse:true});
    if(!top&&!trap) {
      for(const y of [20,94])body+=strapFace(6,y,116,14,color,17);
    }
  } else {
    for(const x of [16,69])for(const y of [15,68]) {
      body+=bevel(x,y,42,43,5,6,shade(color,-22),-27)+bevel(x+8,y+9,26,27,4,4,color,15);
    }
  }
  body+=trim({color:echo?iron:color,width:8,depth:21,edges:[top||trap,true,!top,true]});
  const y=top?14:97;
  for(const x of (trap?[12,87]:[0])) {
    body+=strapFace(x,y,29,12,iron,19)+bolt(x+8,y+6,4,iron);
  }
  if(!trap&&!top)body+=polygon([[106,5],[121,2],[123,23],[111,28],[105,22]],iron)+bolt(114,14,7,'ab8c52');
  return body;
}

function pottedStem(ctx) {
  const {rectangle,bevel,polygon}=ctx.use('core');
  function box(from,to,wall,cap,end,cull) {
    const faces={};
    for(const side of ['north','south','west','east'])faces[side]={texture:'#stem',uv:wall};
    faces.up={texture:'#stem',uv:cap};
    faces.down={texture:'#stem',uv:end};
    faces[cull].cullface=cull;
    return {from,to,faces};
  }
  const model={textures:{stem:'deeperdarker:block/blooming_stem_thin',particle:'block/flower_pot'},elements:[
    box([5,0,5],[11,6,11],[9,9,15,15],[9,2,15,8],[9,9,15,15],'down'),
    box([6,5,6],[10,16,10],[0,5,4,16],[4,5,8,9],[4,5,8,9],'up')
  ]};
  const body=rectangle(0,40,32,88,'082e36')+bevel(0,40,32,88,0,5,'124451',17)+
    polygon([[7,43],[17,65],[11,75],[23,104],[9,89],[5,69],[12,64]],'1d5761')+
    bevel(32,40,32,32,0,5,'316675')+bevel(72,72,48,48,0,4,'a95339')+bevel(72,72,48,11,0,3,'c57252')+
    bevel(72,16,48,48,0,4,'bb6744')+bevel(77,21,38,38,2,4,'53312a',-18);
  return {body,models:{potted_blooming_stem:model}};
}

function petals(ctx,x,y,r,pad=false) {
  const {polygon,move,group,shade}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  const count=pad?7:5;
  let body='';
  for(let k=0;k<count;k++) {
    const c=shade(pad?'1b98b2':'49d9e5',Math.cos(6.28*k/count)*21);
    body+=group('rotate('+(k*360/count+13)+') scale('+(k%3===1?.85:1)+')',
      polygon([[-1,3],[-9,-11],[-6,-18],[3,-22],[9,-15],[6,-5]],shade(c,-43))+
      polygon([[0,1],[-7,-11],[-5,-17],[3,-20],[8,-14],[5,-7]],c)+
      polygon([[0,0],[-7,-11],[-5,-17],[3,-20],[-1,-12]],shade(c,47)));
  }
  body+=disk(0,0,pad?5:8,pad?'82eef7':'ffb222',6,42);
  return move(x,y,group('scale('+r/22+')',body));
}

function shoot(ctx,{dark=false,tendril=false,roots=false,berries=false,tip=false,frame=0}) {
  const {polygon,move,shade,group}=ctx.use('core');
  const {carving,carved}=ctx.use('ribbon');
  const {disk}=ctx.use('hardware');
  const stem=roots?'585267':dark?'0b2d39':'44d6d1';
  const glow=roots?(frame?'7dffea':'30bec7'):dark?'118491':'affdf1';
  let body='';
  for(const x of (tendril?[64]:[35,93])) {
    const dir=x===93?-1:1;
    const anchor=x===93?(tip?-10:9):-4;
    const end=tip?(x===93?56:78):117;
    const a=x+dir*(roots?10:17),b=x-dir*11;
    const nodes=[[x,-10],[x,9],[a,29+anchor,.85],[a-dir*4,36+anchor,.64],[b,end*.62,1.1],
      [x,end,tip?.18:1]];
    if(!tip)nodes.push([x,138]);
    body+=carved(carving(x,.63).ribbon(nodes,tendril?13:roots?7:10,{edge:true}),stem,dark?12:29);
    const spurs=[[a,29+anchor,dir],[b,end*.62,-dir]];
    if(!tip)spurs.push([x-dir*5,94,dir]);
    for(const [j,[u,v,side]] of spurs.entries()) {
      const pulse=tip?[[87,0],[36,18],[0,87],[0,12]]:[[87,3,0],[4,87,3],[0,3,87],[0,0,13]];
      const light=tendril?shade(glow,pulse[frame][j]):glow;
      const blade=polygon([[-2,-3],[11,-9],[20,-6],[17,2],[6,7],[0,3]],shade(stem,-12))+
        polygon([[0,0],[11,-9],[18,-6],[10,0]],light)+polygon([[0,1],[18,-6],[11,4]],shade(light,-25));
      body+=move(u,v,group('scale('+side+' 1)',blade));
      if(roots&&j===1)body+=disk(u+side*13,v-3,4,frame?'ffcf50':'ff9322',5,22,1.5);
      if(berries&&((x===93&&j!==1)||(x===35&&j===1)))body+=disk(u+side*11,v+7,10,'ff9724',6,48,3);
    }
  }
  return roots?group('translate(0 128) scale(1 -1)',body):body;
}

module.exports=function living(face) {
  for(const echo of [true,false]) {
    const k=echo?'echo_':'bloom_',color=echo?'b6bc98':'7599a0';
    face(k+'planks','opaque',ctx=>ctx.use('timber')({seed:39,color,boards:4,depth:16,groove:4}));
    for(const part of ['door_top','door_bottom','trapdoor']) {
      face(k+part,echo?'cutout':'opaque',ctx=>door(ctx,echo,part,color));
    }
  }
  for(const stripped of [false,true]) {
    const prefix=stripped?'stripped_':'';
    face(prefix+'echo_log','opaque',ctx=>ctx.use('timber')({seed:18,bark:true,angle:90,boards:stripped?3:6,
      depth:stripped?9:18,color:stripped?'afb590':'615e73',grain:stripped?1:3}));
    face(prefix+'echo_log_top','opaque',ctx=>ctx.use('timber')({seed:18,color:stripped?'b6bc98':'989d80',
      endgrain:true,depth:18,turns:4.1})+(stripped?'':ctx.use('surface').trim({color:'5a5869',width:12})));
    face(prefix+'blooming_stem','cutout',ctx=>{
      const {bevel,shade}=ctx.use('core');
      const color=stripped?'7e9b9c':'053341';
      return ctx.use('surface').fill(shade(color,-12))+bevel(40,0,48,128,0,7,color,13)+
        bevel(0,40,128,48,0,6,color,12)+bevel(40,40,48,48,3,7,shade(color,7),18);
    });
  }
  face('blooming_stem_thin','cutout',pottedStem);
  face('echo_leaves','cutout',(ctx,i)=>ctx.use('foliage')({form:'spear',seed:63,
    size:.92,density:7,color:i?'7660c9':'543390',variation:44}));
  face('echo_sapling','cutout',ctx=>{
    const {polygon,group,move,shade}=ctx.use('core');
    const {carving,carved}=ctx.use('ribbon');
    const {ribbon}=carving(56,.56);
    let body=carved(ribbon([[58,132,1.3],[66,89],[58,71],[71,24,.3]],13),'635871',21);
    for(const [x,y,angle,scale] of [[66,41,-16,1.1],[60,69,-62,1.34],[61,74,54,1.38],
      [53,66,-33,1.04],[67,56,44,1.08],[67,86,72,.86],[60,80,-69,.82],[60,67,10,.97]]) {
      const color=shade('6a45ce',angle/4);
      const leaf=polygon([[0,5],[-11,-9],[-9,-24],[0,-35],[9,-22],[13,-8]],shade(color,-52))+
        polygon([[0,3],[-10,-10],[-7,-23],[0,-32],[9,-19],[10,-8]],color)+
        polygon([[0,2],[-10,-10],[-7,-23],[0,-32],[-2,-14]],shade(color,40))+
        polygon([[0,1],[-3,-12],[0,-19]],'b69aff');
      body+=move(x,y,group('rotate('+angle+') scale('+scale+')',leaf));
    }
    return body;
  });
  face('glowing_flowers_stem','cutout',ctx=>ctx.use('core').bevel(0,32,8,24,0,2,'a9b3b6',28));
  face('glowing_flowers','cutout',ctx=>[[98,97,20],[34,55,24],[43,100,13],[68,29,12],[108,52,11]]
    .map(args=>petals(ctx,...args)).join(''));
  face('ice_lily','cutout',ctx=>petals(ctx,64,64,62,true));
  face('lily_flower','cutout',ctx=>ctx.use('vegetation')({plant:'flower',color:'145670',bloom:'48ecef',
    heart:'ffb12e',petals:5}));
  face('gloomy_grass','cutout',ctx=>ctx.use('vegetation')({plant:'grass',color:'ef7620',stage:6,density:9}));
  face('glowing_grass','cutout',ctx=>{
    const {polygon}=ctx.use('core');
    const {disk}=ctx.use('hardware');
    return [[19,71],[47,24],[67,48],[104,64]].map(([x,y])=>
      polygon([[x-6,128],[x-8,y+26],[x,y],[x+4,y+35],[x+7,128]],'188488')+
      polygon([[x,128],[x-6,y+26],[x,y],[x+2,y+48]],'47e3da')+disk(x,y,10,'ffb42f',5,38,3)).join('');
  });
  for(const [name,params] of Object.entries({glowing_roots:{roots:true},glowing_vines:{},sculk_vines:{dark:true},
    sculk_tendrils:{dark:true,tendril:true}})) {
    for(const tip of [false,true])face(name+(tip?'':'_plant'),'cutout',(ctx,frame)=>shoot(ctx,{...params,tip,frame}));
  }
  face('glowing_vines_plant_berries','cutout',ctx=>shoot(ctx,{berries:true}));
};
