'use strict';
module.exports=function stock(use,key,step) {
  const {polygon,move,shade,group,turn,rectangle,spiral}=use('core');
  const {plate,pane,eye,repeat,radial,frame,sheen,band}=use('decor/instruments');
  const {bolt,disk,corners,tube,strap}=use('hardware');
  const {fill,path}=use('surface');
  const iron='93959a',steel='565361',dark='292735';
  const bricks=(color,rows=4,columns=2,mortar=shade(color,-32))=>use('masonry')({color,mortar,rows,columns,edge:4});
  const rock=(color,depth=16)=>use('rock')({color,depth,count:18});
  const part=key.match(/^(.+?)_(iron_tank|steel_tank|strengthened_glass|post)(?:_(.*))?$/);
  if(part) {
    const [,dye,kind,name='']=part;
    const steelTank=kind==='steel_tank';
    const paint=use('decor/geometry').dyes[dye];
    if(!paint)throw Error(key);
    const c=shade(paint,steelTank?(dye==='black'?-14:-35):0);
    if(kind==='post')return fill(c)+tube(48,0,32,128,c,32)+
      rectangle(0,0,128,3,shade(c,22))+rectangle(0,21,128,3,shade(c,-20));
    if(name.startsWith('wall')||name.startsWith('valve')) {
      const bottom=name.endsWith('front')||name.endsWith('side');
      const ribs=repeat(3,i=>move(0,22+38*i,band(shade(c,-4),6)));
      const face=plate(c,6)+(bottom?ribs:sheen('fffff7',.06))+corners(steelTank?steel:iron,6,11);
      if(name.startsWith('wall'))return face;
      const trim=shade(c,-38);
      return face+disk(64,64,43,trim,10)+disk(64,64,33,dark,10,-31)+radial(4,bolt(64,27,5,iron))+
        radial(4,turn(bottom?45:0,strap(59,37,10,27,trim,31)))+bolt(64,64,12,shade(c,26));
    }
    const complete=name==='top'||name==='gauge_top';
    const gauge=name.includes('gauge');
    const trim=steelTank?steel:iron;
    const width=steelTank?15:11;
    const end=band(c,width)+repeat(2,i=>move(i*128,0,group('scale('+(i?-1:1)+' 1)',
      polygon([[0,0],[36,0],[34,12],[10,34],[0,34]],shade(c,-18))+bolt(12,12,6,trim))));
    const sides=tube(0,0,width,128,c,27)+tube(128-width,0,width,128,c,27);
    const ticks=gauge?repeat(6,i=>rectangle(width-2,22+i*16,i%2?10:17,3,trim)):'';
    const reflection=polygon([[36,61],[64,32],[75,32],[36,72]],'e0f6fb',.87)+
      polygon([[71,88],[90,69],[97,69],[75,93]],shade(c,48));
    return sides+(complete||name.endsWith('_top')?end:'')+(complete||name.endsWith('_bottom')?turn(180,end):'')+
      reflection+ticks;
  }
  if(key.startsWith('chimney')) {
    const soot='44424c';
    if(key==='chimney_interior')return rock('292730',7);
    if(key==='chimney_side')return bricks(soot,4,2)+move(0,112,band(soot,16));
    return plate(soot)+pane(12,12,104,104,key==='chimney_top'?'252630':'393840',5,-19);
  }
  const color={lead:'86819d',tin:'d4d4d9',zinc:'a4accc',silver:'d6d2bb',brass:'dea33c',bronze:'b56231',
    invar:'cdcfb0',steel:'686677',nickel:'c2ad61',sulfur:'ffe066',saltpeter:'eee5bd',coal_coke:'585376'};
  if(key.endsWith('_ore')) {
    const deep=key.startsWith('deepslate'),element=key.replace('deepslate_','').slice(0,-4);
    const fire=element==='firestone',salt=element==='saltpeter';
    const host=salt?use('granular')({color:'d5bf85',grit:24}):rock(fire?'7f3528':deep?'49464d':'827c7a');
    const mineral=fire?shade('d96524',step*4-26):color[element];
    if(!mineral)throw Error(key);
    return use('ore')({host,color:mineral,glint:shade(mineral,55),count:fire?11:8,
      aspect:fire?1.4:1,tilt:fire?-36:0,seed:fire?84:91});
  }
  if(key.endsWith('_block')) {
    const c=color[key.slice(0,-6)];
    if(key==='coal_coke_block')return rock(c)+frame(shade(c,-26),7);
    if(!c)throw Error(key);
    return plate(c)+pane(10,10,108,108,shade(c,7),7,-24)+sheen('fffbd2',.17);
  }
  if(key.includes('abyssal')||key.includes('quarried')) {
    const c=key.includes('abyssal')?'323038':'d2cdca';
    if(key.endsWith('bricks'))return bricks(c,2,1);
    if(key.endsWith('paver'))return bricks(c);
    if(key.endsWith('cobblestone'))return use('rock')({color:c,openPlanes:false,count:21,rounded:.28,gap:.06});
    if(key.startsWith('polished'))return rock(c,7)+frame(c,5);
    if(key.startsWith('chiseled'))return plate(c)+spiral(66,68,58,56,2.5,5,shade(c,-29))+
      spiral(62,62,58,56,2.5,5,shade(c,23));
    if(key.startsWith('etched'))return plate(c)+path('M22 28H50V57H22Z M78 28H106V57H78Z '+
      'M50 57H78V71H94V104H77V89H51V104H34V71H50Z',shade(c,-29));
    return rock(c);
  }
  if(key==='crushed_obsidian')return use('granular')({color:'392856',segmented:true,stones:42,depth:21});
  if(key.includes('steel_anvil')) {
    if(key==='steel_anvil')return plate('2b2932',4);
    const crack=path('M44 0H57L64 28L59 46L73 60L50 51L55 29Z','100f18');
    return pane(24,0,80,128,'39333d',7)+(key.startsWith('steel')?'':crack)+
      (key.startsWith('damaged')?turn(180,crack):'');
  }
  if(key.includes('world_spike')) {
    const c=key.startsWith('personal')?'66d650':'c33134';
    const rim=use('rock')({color:'26213a',count:18,openPlanes:false})+radial(4,eye(c,15,15,13));
    const art=rim+(key.endsWith('top')?eye('159187',64,64,37):
      polygon([[50,21],[78,21],[64,115]],'e5a833')+eye(c,64,31,19));
    return key==='personal_world_spike_side'?{body:group('scale(.9375 1)',art),w:120,h:128}:art;
  }
  if(key.startsWith('frame')) {
    const c='975849';
    if(key==='frame_side')return frame(c)+radial(4,turn(45,strap(57,-20,14,88,c,28)))+disk(64,64,28,c,8);
    return plate(c)+corners(shade(c,-17),7,15)+(key.endsWith('powered')?
      polygon([[75,28],[38,69],[59,66],[55,99],[93,53],[72,58]],'ffd549')+eye('b42224',64,64,10):'');
  }
  return null;
};
