'use strict';
// DnDecorBlocks binds the connected surfaces. The base sprite is the isolated tile.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
module.exports=function connected(use,key,layout,color) {
  const {surface,connect,edge}=use('decor/topology');
  const {rectangle,bevel,move,turn,shade,group,polygon}=use('core');
  const {bolt,tube,strap}=use('hardware');
  const has=s=>key.includes(s);
  const light=shade(color,25),rim=shade(color,-16),dark=shade(color,-37);
  const diagonal=(width,paint)=>turn(45,bevel(-32,64-width/2,192,width,1,1.7,paint,25));
  const solid=rectangle(0,0,128,128,color);
  const glint=polygon([[0,92],[92,0],[117,0],[0,117]],light,.48)+
    polygon([[36,128],[128,36],[128,42],[42,128]],light,.47);
  if(has('metal_support_side')||has('/girder_pole_side/')) {
    const support=tube(32,0,64,128,color,37)+rectangle(34,0,6,128,dark)+rectangle(88,0,6,128,dark);
    const cap=strap(32,0,64,13,light,24)+bolt(43,6,4,color)+bolt(85,6,4,color);
    if(!layout&&has('metal_support'))return {w:64,h:128,body:move(-32,0,support+cap+turn(180,cap))};
    return connect(layout,{support,cap},(mask,get)=>get('support')+(!(mask&1)?get('cap'):'')+
      (!(mask&2)?turn(180,get('cap')):''));
  }
  if(has('catwalk')) {
    // The same full profile supplies all three edge strips, including their square corners.
    if(has('_side'))return rectangle(0,0,128,24,rim)+strap(0,0,128,24,color,31)+
      bolt(11,11,5,light)+bolt(117,11,5,light);
    const tone=has('bottom')?rim:has('inner')?dark:color;
    const mesh=repeat(4,i=>move(0,i*32+1,rectangle(0,0,128,10,shade(tone,-31))+
      rectangle(0,0,128,2,shade(tone,21))))+
      repeat(4,i=>move(i*32+7,0,rectangle(0,0,11,128,tone)+rectangle(0,0,3,128,shade(tone,27))+
        repeat(2,j=>move(-7,j*64+(i%2)*32,bevel(0,1,32,10,1,2,tone,31)))));
    return surface(layout,mesh,tone,{width:10});
  }
  if(has('ornate_grate')) {
    const unit=repeat(4,i=>group('rotate('+i*90+' 32 32)',
      polygon([[2,30],[25,7],[32,7],[32,16],[11,35]],rim)+polygon([[2,30],[25,7],[32,7],[25,12]],light)));
    const rail=repeat(4,i=>move(i%2*64,Math.floor(i/2)*64,unit));
    if(has('inside'))return rail;
    return surface(layout,rail+diagonal(9,dark)+turn(90,diagonal(9,dark))+bolt(64,64,9,light),color);
  }
  if(has('ornate_iron_glass')) {
    if(has('pane_top'))return tube(56,0,16,128,color,26);
    const pane=polygon([[12,63],[12,39],[48,9],[61,9]],'e2fcff',.93)+
      polygon([[74,113],[121,62],[121,75],[84,113]],'d7f2fe',.87);
    const corners=repeat(4,i=>turn(90*i,polygon([[6,42],[35,8],[46,8],[10,54]],light)));
    return surface(layout,pane+(has('_end')?corners:diagonal(7,rim)+turn(90,diagonal(7,rim))),color,{width:8});
  }
  if(has('beam/')) {
    // Joined webs use the 0..11 or 5..16 vertical slice. Only the opposite flange survives.
    const top=has('beam_down')?0:40,bottom=has('beam_up')?128:88;
    const web=rectangle(0,top,128,bottom-top,dark)+rectangle(0,top+6,128,bottom-top-6,rim)+
      rectangle(0,bottom-8,128,4,color)+rectangle(0,bottom-4,128,4,dark);
    const body=solid+strap(0,0,128,40,color,27)+strap(0,88,128,40,color,27)+web;
    const crown=solid+rectangle(0,19,128,90,rim)+rectangle(0,32,128,64,color)+glint;
    const field=has('top_z')?turn(90,crown):has('top_x')?crown:body;
    return surface(layout,field,rim,{width:9});
  }
  if(has('sheet_metal')||has('industrial_plating')) {
    const rib=rectangle(0,0,32,128,rim)+rectangle(4,0,24,128,color)+rectangle(5,0,5,128,light);
    const ribs=repeat(4,i=>move(i*32,0,rib));
    const cap=solid+glint+bevel(36,36,56,56,6,5,rim,-23)+bolt(64,64,10,light);
    return surface(layout,has('top')?cap:has('side')?turn(90,ribs):ribs,rim,{width:10});
  }
  if(has('large_girder')||has('diagonal_metal_support_top')) {
    const top=has('top');
    const field=top?solid+glint:tube(0,0,128,128,color,29);
    return surface(layout,field,dark,{width:top?11:9,rivets:!top});
  }
  if(has('small_deepslate_tiles')) {
    const stone=use('decor/geometry');
    const tiles=stone.pave(stone.ramp('474551'),'square_paving');
    const trim=repeat(4,i=>bevel(i*32,0,32,22,3,3,color,24));
    return surface(layout,tiles,color,{trim,corner:bevel(106,0,22,22,3,3,color,24)});
  }
  if(has('zinc_checker')) {
    const checker=solid+rectangle(0,0,64,64,dark)+rectangle(64,64,64,64,dark)+glint;
    return surface(layout,checker,rim,{rivets:false});
  }
  if(has('stone_metal')) {
    const stone=use('rock')({color:shade(color,-7),openPlanes:true,count:17,depth:12,seed:14});
    return surface(layout,stone+glint,color,{rivets:false});
  }
  if(has('dark_metal'))return surface(layout,solid+glint,rim,{width:13});
  if(has('/stone_types/')) {
    const flutes=repeat(4,i=>move(32*i,0,rectangle(2,0,7,128,dark)+rectangle(9,0,5,128,light)));
    const layer=has('layered');
    const body=has('_pillar')?solid+flutes:layer?solid+rectangle(0,60,128,4,rim):
      solid+bevel(29,29,70,70,9,7,color,-28);
    const trim=edge(color,13,false);
    return surface(layout,body,color,{trim,side:layer?'':edge(color,10,false),rivets:false});
  }
  throw Error('Unknown connected role '+key);
};
