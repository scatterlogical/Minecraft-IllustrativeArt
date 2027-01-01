'use strict';
const stone={
  andesite:'8b898b',asurine:'465777',calcite:'e2dedf',crimsite:'833342',deepslate:'535158',diorite:'c3c1bf',
  dripstone:'887065',granite:'a46d5a',limestone:'c1b9a5',ochrum:'ac8051',scorchia:'303439',scoria:'4b3833',
  tuff:'707268',veridium:'246357'
};
const timber={
  oak:'aa824e',spruce:'69492e',dark_oak:'533527',birch:'ccb380',jungle:'a66a45',warped:'307971',
  crimson:'7b374e',acacia:'b65d36',mangrove:'8c3d32',cherry:'d9988d',bamboo:'ccaf44'
};
const industrial='545258',ornate='87847d',weathered='695142',glass='a8cfd0';

function dress({use},finish,color) {
  const {shade,rectangle,bevel}=use('core');
  const mortar=shade(color,-37);
  if(finish==='cut'||finish==='polished')return use('cut')({color,width:finish==='cut'?12:5,
    depth:finish==='cut'?22:11,chipping:finish==='cut'?0.7:0.22});
  if(finish==='indented')return use('cut')({color,finish:'coffer'});
  if(finish==='brick'||finish==='small_brick'||finish==='slab') {
    const small=finish==='small_brick';
    return use('masonry')({color,mortar,rows:small?4:2,columns:small?2:1,edge:small?4:6,
      joint:1.6,bounded:true,stagger:finish==='slab'?0:0.5});
  }
  // Square fields of paired stretchers, a four-stone pinwheel, and the 2:1 herringbone.
  let body=rectangle(0,0,128,128,mortar);
  function block(x,y,w,h) {
    const face=shade(color,((x+3*y)%5-2)*3);
    body+=bevel(x+1,y+1,w-2,h-2,4,4,face,19);
  }
  if(finish==='basketweave') {
    for(let x=0;x<128;x+=64)for(let y=0;y<128;y+=64) {
      for(const d of [0,32])if(x===y)block(x+d,y,32,64);else block(x,y+d,64,32);
    }
  } else if(finish==='bond') {
    block(0,0,96,32);block(96,0,32,96);block(32,96,96,32);block(0,32,32,96);
    block(32,32,64,64);
  } else if(finish==='herring') {
    for(let y=-3;y<8;y++)for(let x=-3;x<8;x++) {
      const d=(x+y+16)%4;
      if(d===0)block(x*16,y*16,32,16);
      if(d===2)block(x*16,y*16,16,32);
    }
  } else throw Error('Unknown stone finish '+finish);
  return body;
}

function column({use,sheet},finish,color,layout) {
  const {rectangle,shade,polygon,turn}=use('core');
  const {connected}=use('legacy/rolling-stock');
  const pillar=finish==='pillar';
  const base=pillar?use('cut')({finish,color,bands:4,depth:18}):
    use('rock')({color,depth:11,count:11,stretch:finish==='cap'?1:2.1});
  function draw(mask) {
    let body=base;
    for(let i=0;i<4;i++) {
      if(mask&(1<<i)) {
        if((mask&(1<<((i+1)%4)))&&!(mask&(16<<i))) {
          body+=turn(i*90,polygon([[108,0],[128,0],[128,19],[114,15]],shade(color,-19)));
        }
        continue;
      }
      const d=i===0||i===3?1:-1;
      const w=finish==='cap'?23:pillar&&i%2?5:12;
      body+=turn(90*i,rectangle(0,0,128,w+3,shade(color,-28))+
        rectangle(0,0,128,w,shade(color,5*d))+rectangle(0,0,128,3,shade(color,20*d))+
        polygon([[6,w],[22,w-5],[27,w-8],[29,w-3],[122,w-4],[128,w]],shade(color,-17*d)));
    }
    return body;
  }
  return layout?connected(sheet,layout,draw):draw(0);
}

function pane({use,sheet},type,color,layout,variant=0,end=false) {
  const {polygon,bevel,rectangle,shade,turn}=use('core');
  const {strap,tube,bolt}=use('hardware');
  const {surround,connected}=use('legacy/rolling-stock');
  function draw(mask) {
    const tinted=type==='weathered';
    const steel=type==='industrial'||tinted;
    const leaded=type.endsWith('glass');
    let body='';
    const horizontal=(x,y,w,h)=>strap(x,y,w,h,color,22);
    const vertical=(x,y,w,h)=>tube(x,y,w,h,color,22);
    if(tinted||type==='birch') {
      const glassColor=tinted?['5d6c38','808287','45708b','bfb783'][(variant+mask%7)%4]:'f5efd5';
      body+=rectangle(0,0,128,128,glassColor,tinted?0.55:0.89);
    }
    if(type==='mangrove')body+=rectangle(0,0,128,37,color)+rectangle(0,91,128,37,color)+
      horizontal(0,22,128,13)+horizontal(0,94,128,13)+vertical(0,30,35,68)+vertical(93,30,35,68);
    if(type==='warped') {
      const points=[[62,64],[61,55],[73,50],[84,61],[82,79],[60,89],[37,77],[31,50],[51,28],[86,29],
        [105,53],[101,94],[69,113],[30,106],[12,80]];
      for(const [width,tone] of [[15,shade(color,-32)],[11,color],[4,shade(color,24)]]) {
        body+='<polyline points="'+points.join(' ')+'" fill="none" stroke="#'+tone+'" stroke-width="'+width+'"/>';
      }
    }
    if(type==='crimson'||type==='cherry'||type==='ornate') {
      for(let i=0;i<4;i++) {
        if(type==='ornate'&&!end&&(i===1||i===2||mask&1))continue;
        const y=type==='cherry'?37:type==='crimson'?14:0;
        body+=turn(90*i,polygon([[0,y+57],[y+57,0],[y+77,0],[0,y+77]],shade(color,-22))+
          polygon([[0,y+57],[y+57,0],[y+69,0],[0,y+69]],color)+
          polygon([[0,y+57],[y+57,0],[y+61,0],[0,y+61]],shade(color,20)));
      }
      if(type==='cherry') {
        for(let i=0;i<4;i++)body+=turn(90*i,polygon([[0,0],[54,0],[0,54]],shade(color,8)));
        body+=bevel(54,54,20,20,5,4,color);
      }
      if(type==='ornate'&&(end||!(mask&1)))body+=horizontal(0,19,128,8);
    }
    if(type==='bamboo'||type==='acacia') {
      for(const x of type==='acacia'?[27,59,91]:[26,92]) {
        body+=x===59?vertical(56,0,16,128):vertical(x,0,10,128);
      }
      for(const y of type==='acacia'?[38]:[27,91])body+=horizontal(0,y,128,10);
    }
    if(type==='oak'||type==='jungle'||type==='birch'||type==='vertical_glass'||type==='tiled_glass'||
      (steel&&!end)){
      const full=type==='oak'||type==='jungle'||type==='industrial';
      body+=tube(full?56:59,0,full?16:10,128,type==='oak'?glass:color,22);
    }
    if(type==='horizontal_glass'||type==='tiled_glass')body+=horizontal(0,59,128,10);
    if(!['warped','cherry','acacia','birch','bamboo','crimson'].includes(type)) {
      const x=type==='mangrove'?41:type==='ornate'?36:23,y=x+(steel?14:0);
      for(const a of [0,180])body+=turn(a,polygon([[x,y+17],[x+15,y],[x+21,y-1],[x+21,y+6],
        [x+6,y+19]],'e7fffc',tinted?0.26:0.79)+polygon([[x+10,y+22],[x+21,y+11],[x+20,y+18]],'fcfffa',0.84));
    }
    if(steel&&!end&&!(mask&1)) {
      body+=horizontal(0,0,128,22)+polygon([[0,16],[39,16],[14,45],[0,45]],shade(color,-17))+
        polygon([[128,16],[89,16],[114,45],[128,45]],shade(color,-17));
      for(const x of [20,108])body+=bolt(x,11,6,shade(color,15));
    }
    if(!leaded&&!steel&&!['warped','crimson','ornate','bamboo','acacia'].includes(type)) {
      body+=surround(mask,glass,15,false);
    }
    if(type==='spruce')for(const i of [0,1,2,3])if(!(mask&(i%3===0?1:4))) {
      body+=turn(i*90,polygon([[0,0],[35,0],[17,17],[0,35]],color));
    }
    return body+surround(mask,color,leaded?10:steel?9:12,false);
  }
  return layout?connected(sheet,layout,draw):draw(0);
}

module.exports=function architecture(add) {
  const prefix='palettes/stone_types/';
  for(const [material,color] of Object.entries(stone)) {
    const cut=material+'_cut';
    for(const finish of ['cut','slab','brick','small_brick','polished','indented','herring','basketweave','bond']) {
      const alternative=['indented','herring','basketweave','bond'].includes(finish);
      const path=prefix+(alternative?'alternatives':finish)+'/'+cut+(finish==='cut'?'':'_'+finish);
      add(path,ctx=>dress(ctx,finish,color));
    }
    for(const [finish,layout] of [['cap','omni'],['layered','boiler'],['pillar','rectangle']]) {
      const path=prefix+finish+'/'+cut+'_'+finish;
      add(path,ctx=>column(ctx,finish,color));
      add(path+'_connected',ctx=>column(ctx,finish,color,layout),layout==='omni'?'sheet':'opaque',
        layout==='omni'?{layout:'Create',borders:true}:{});
    }
  }
  for(const name of ['limestone','scoria','scorchia'])add(prefix+name,({use})=>
    use('rock')({color:stone[name],count:name==='limestone'?8:19,depth:14,stretch:1.35}));
  add(prefix+'cap/ochrum_template_cap',ctx=>{
    const {rectangle}=ctx.use('core');
    const cap=column(ctx,'cap',stone.ochrum);
    const field=ctx.use('rock')({color:stone.ochrum,stretch:1.3,count:9,depth:13});
    const capEdge=field+rectangle(0,0,128,13,'c49963')+rectangle(0,13,128,7,'906640');
    return ctx.sheet([[cap,field,capEdge,ctx.use('core').turn(-90,capEdge)],
      [field,ctx.use('core').turn(180,capEdge),cap,ctx.use('core').turn(90,capEdge)]]);
  });
  for(const material of ['asurine','crimsite','ochrum','veridium'])for(let i=0;i<4;i++) {
    add(prefix+'natural/'+material+'_'+i,({use})=>{
      const color=use('core').shade(stone[material],6-i*6);
      const stretch={asurine:1,crimsite:0.66,ochrum:1.7,veridium:1.2}[material];
      return use('rock')({color,stretch,count:14,depth:32-i*5,bevel:0.37,seed:137});
    });
  }
  for(const [wood,color] of Object.entries(timber)) {
    const name='palettes/'+wood+'_window',alpha=wood==='birch'?'translucent':'cutout';
    add(name,ctx=>pane(ctx,wood,color),alpha);
    add(name+'_connected',ctx=>pane(ctx,wood,color,'vertical'),alpha);
  }
  for(const [name,layout] of [['framed','omni'],['vertical_framed','vertical'],['horizontal_framed','boiler'],
    ['tiled',null]]) {
    const key='palettes/'+name+'_glass',type=name.replace('_framed','')+'_glass';
    add(key,ctx=>pane(ctx,type,glass),'cutout');
    if(layout)add(key+'_connected',ctx=>pane(ctx,type,glass,layout),layout==='omni'?'sheet':'cutout',
      layout==='omni'?{layout:'Create'}:{});
  }
  for(const [type,color] of Object.entries({ornate,industrial,weathered,glass})) {
    const key='palettes/'+(type==='glass'?'framed_glass':type+'_iron_window');
    add(key+'_pane_top',({use})=>use('hardware').tube(56,0,16,128,color,20),'cutout');
    if(type==='glass')continue;
    const alpha=type==='weathered'?'translucent':'cutout';
    add(key,ctx=>pane(ctx,type,color),alpha);
    for(const variant of type==='weathered'?[1,2,3,4]:[0]) {
      const prefix=key+(variant?'_'+variant:'');
      add(prefix+'_end',ctx=>pane(ctx,type,color,null,variant,true),alpha);
      add(prefix+'_connected',ctx=>pane(ctx,type,color,type==='ornate'?'vertical':'rectangle',variant),alpha);
    }
  }
  add('palettes/limesand',({use})=>use('rock')({count:33,depth:9,color:'cfc8af'}));
  add('palettes/natural_scoria',({use})=>use('rock')({color:'452e21',stretch:1.65,count:12,depth:15}));
  for(const thick of [false,true])add('palettes/'+(thick?'overgrown':'mossy'),({use})=>
    use('foliage')({color:'909090',size:0.53,density:thick?6:4}),'cutout');
  for(const small of [false,true])add('palettes/'+(small?'small_':'')+'rose_quartz_tiles',({use})=>
    use('masonry')({color:'de4269',depth:45,rows:small?4:2,columns:small?4:2,mortar:'89234e',
      stagger:0,joint:1,edge:small?5:8,bounded:true}));
  for(const top of [true,false])add('palettes/rose_quartz_'+(top?'top':'side'),({use})=>
    use('rock')({color:'e35271',stretch:top?1:0.56,depth:44,coreLight:14,openPlanes:false,count:11}));
};
