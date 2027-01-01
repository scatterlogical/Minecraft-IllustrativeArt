'use strict';
const iron='777983',cherry='bc7273',oak='825832',slate='494855',copper='b75f40',red='c31b28',blue='2759a6';
function fixture(ctx,key,i) {
  const {rectangle,polygon,turn,bevel,shade,move}=ctx.use('core');
  const {strap,tube,bolt,disk}=ctx.use('hardware');
  const {fill,compose}=ctx.use('surface');
  const {cap,lip,slots,lamp,window,ring}=ctx.use('composition/workcase');
  const {radial,prism,socket}=ctx.use('pilot/flux');
  const {frame,shoji,boards,brace}=ctx.use('composition/openings');
  const {leaf,branch}=ctx.use('composition/grove');
  const {floret}=ctx.use('composition/fieldcrops');
  const {bars,lattice}=ctx.use('composition/architectural');
  if(key.startsWith('magnet_')) {
    const [,direction,on,overlay]=key.split('_');
    const active=on==='on';
    const hue=c=>active?c:shade(c,-72);
    const side=direction==='side';
    const c=hue(direction==='north'?red:blue);
    const ends=side?slots(2,k=>turn(k*180,slots(2,j=>bevel(101*j,0,27,26,2,4,hue(k?red:blue))))):
      radial(bevel(0,0,27,27,1,4,c));
    const center=side?turn(90,slots(2,k=>bevel(36+k*28,37,28,54,1,3,hue(k?red:blue)))):prism(64,64,34,c,6);
    const base=overlay?'':cap('7f7f83')+ring(48,slate);
    return base+ends+center;
  }
  if(key.startsWith('crafter_')) {
    const [,side,state]=key.split('_');
    const c=state==='triggered'?'b82f39':state==='crafting'?'f26b42':'53262a';
    const body=cap(iron);
    if(side==='bottom')return body+window(16,16,96,96,slate)+brace(slate,false);
    if(side==='top')return body+bevel(14,14,100,100,1,4,c)+slots(3,j=>slots(3,k=>
      bevel(20+30*j,20+30*k,28,28,2,3,'d8cac6',-29)));
    if(side==='south')return body+window(18,20,92,88,'5b4134')+slots(2,j=>tube(43+29*j,26,13,77,iron,29))+
      strap(22,49,84,15,c,27);
    if(side==='north')return body+window(17,17,94,92,oak)+strap(20,22,88,19,c,27)+
      tube(48,47,32,58,iron,33)+bolt(64,81,14,slate);
    const sign=side==='west'?-1:1;
    const y=state==='crafting'?42:30;
    return body+window(10,16,108,94,oak)+boardsBand()+strap(13,y,102,14,iron,32)+
      bevel(51+sign*(state==='triggered'?15:28),16,26,76,3,5,slate)+lamp(64+sign*(state==='triggered'?15:28),33,c);
    function boardsBand() {
      return slots(2,j=>strap(17,56+20*j,94,17,'ad8151',26));
    }
  }
  if(key.includes('_furnace_')) {
    const c=key.startsWith('deepslate')?'494751':'302636';
    const body=ctx.use('rock')({color:c,depth:15,count:14});
    if(key.endsWith('top'))return body;
    if(key.endsWith('side'))return body+bevel(19,18,90,90,11,6,c,-18);
    const lit=key.includes('front_on');
    const grate=ctx.use('pilot/machining').grate;
    const glow=key.endsWith('soul')?'61dcf0':'ff9b22';
    return body+lip(15,14,98,32,c)+grate(13,55,102,64,4,false)+(lit?
      slots(4,j=>move(21+21*j,110,polygon([[-1,0],[1,-21],[8,-43+(j%3)*9],[14,-22],[20,-29],[21,0]],glow)+
        polygon([[4,0],[9,-23],[15,0]],'fff5af'))):'');
  }
  if(key.startsWith('paper_')) {
    const flower=key.endsWith('sakura');
    const paper=shoji('513323',0,0,128,128,key==='paper_wall'?2:1,key==='paper_wall'?3:1);
    const blossom=branch(18,[[4,97],[50,74],[81,35],[125,18]],5,oak)+leaf(67,46,'b16b74',61,1.1)+
      floret(63,55,cherry,'ecb788',2)+floret(46,80,'d58c93','f6bb97',1.21);
    switch(key) {
      case 'paper_wall':case 'paper_wall_big':case 'paper_wall_sakura':
        return paper+frame('583622',128,7)+(flower?blossom:'');
      case 'paper_wall_top':return fill(oak)+tube(56,0,16,128,oak,25);
      case 'paper_lantern_inside':return fill('ac5626')+tube(48,0,32,80,'593d27',29)+
        bevel(48,56,32,24,1,4,'ffdd6b')+bevel(56,112,16,16,1,3,'ebcc7b');
      case 'paper_lantern_side':case 'paper_lantern_side_sakura':
        return paper+slots(4,j=>rectangle(16,21+26*j,96,4,'bb9978',0.41))+(flower?blossom:'');
      case 'paper_lantern_top_bottom':return fill('efe6d7')+bevel(16,16,96,96,0,5,'dccfc5')+lip(42,42,44,44,oak);
      default:throw Error(key);
    }
  }
  switch(key) {
    case 'blaze_lantern':case 'duskbound_lantern': {
      const blaze=key==='blaze_lantern';
      const glow=shade(blaze?'ffd83e':'4794aa',14*i);
      return ctx.use('lighting')({fixture:'ocean',color:blaze?'f7af33':'604579',trim:slate,accent:glow});
    }
    case 'stone_lamp':case 'stone_brick_lamp':return (key==='stone_lamp'?ctx.use('rock')():
      ctx.use('masonry')({rows:4,columns:2,edge:4}))+socket(64,64,48,'ffd96b',iron)+
      tube(57,60,14,68,oak,26)+prism(64,54,18,'ffab39');
    case 'dyed_item_frame':return cap('b4b3b2')+bevel(12,12,104,104,1,4,'dedede',-25);
    case 'chute_top':return boards(oak)+frame(oak)+lip(46,46,36,36,slate);
    case 'chute_bottom':return boards(oak)+window(17,17,94,94,'30231f');
    case 'chute_side':return fill('56371e')+strap(0,0,128,48,oak,24)+strap(32,48,64,48,oak,25)+tube(48,96,32,32,oak,24);
    case 'crate':case 'crate_open':return (key==='crate'?boards(oak)+brace(oak):fill('382117'))+frame(oak);
    case 'ender_watcher':case 'ender_watcher_on':return cap('483634')+
      socket(64,64,49,key.endsWith('_on')?'dc2834':'276756','332530')+tube(58,39,12,50,'231b22',21);
    case 'pipe_connectors':return fill(copper)+bevel(32,32,64,64,0,7,copper)+bevel(46,46,36,36,0,5,'733824',-30)+
      radial(strap(32,0,64,16,copper,30));
    case 'pipe_structure':return fill(copper)+slots(2,j=>tube(40+40*j,0,8,128,copper,26))+
      slots(2,j=>strap(0,40+j*40,128,8,copper,25))+bolt(64,64,5,'97ceed');
    case 'gold_bars':return bars('dfa335');
    case 'gold_bars_but_its_actually_just_one':return fill('d7a347')+bars('ebbd50',true);
    case 'grate':return slots(4,n=>tube(8+n*32,0,16,128,'585963',36))+
      slots(4,n=>strap(-6,8+n*32,140,16,'737279',29));
    case 'iron_rod':return fill('4a4a58')+tube(0,0,16,128,iron,24)+bevel(16,0,16,16,0,2,iron);
    case 'monster_box':return lattice('67202a')+frame('491a28',128,9)+prism(64,64,16,'b31f26');
    case 'mud_brick_lattice':return lattice('956449');
    case 'randomizer_off':case 'randomizer_on_left':case 'randomizer_on_right': {
      const selected=key.endsWith('left')?0:key.endsWith('right')?1:-1;
      return cap('a49d93')+socket(64,64,35,selected<0?'276955':'77e7d5',iron)+
        slots(2,j=>lamp(29+j*70,57,selected===j?'f51d2b':'612221'))+lamp(64,96,selected<0?'4a1919':'ce2e33');
    }
    case 'rope':return bevel(0,0,32,32,0,5,'a96f42',27)+tube(48,0,32,128,'7b4924',26)+
      slots(5,j=>move(48,32*j,polygon([[-3,-13],[0,-16],[36,3],[33,18],[-3,0]],'734423')+
      polygon([[0,-13],[32,3],[32,16],[0,0]],'b57a47')+polygon([[0,-13],[32,3],[31,7],[1,-8]],'d29d59')));
    case 'trough_bottom':return boards(oak,false)+frame(oak,128,14);
    case 'trough_side':return boards(oak,false)+strap(0,0,128,17,oak,22)+strap(0,111,128,17,oak,22);
    case 'trough_side_inner':return boards('5f3b24',false);
    case 'trough_top':return fill('6f4127')+frame(oak,128,16);
    default:throw Error('Missing fixture '+key);
  }
}
module.exports=fixture;
