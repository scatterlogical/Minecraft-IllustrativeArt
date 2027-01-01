'use strict';

const woods={acacia:'a45d39',birch:'bb9a60',dark_oak:'432f1f',jungle:'986448',oak:'745735',spruce:'573e27',
  cactus:'c8cd86',crimson:'763655',warped:'206b67'};
const materials=Object.keys(woods);

function paper({use},fibre='cbd2d2') {
  const {polygon,shade,rectangle}=use('core');
  const {scatter}=use('surface');
  const fibres=scatter(23,38,r=>{
    const x=9+r()*27,y=x*(r()-0.5);
    const tint=shade(fibre,r()>0.45?7:-7);
    return polygon([[-x/2,-y/2],[1,-1],[x/2,y/2],[2,1]],tint,0.68);
  });
  return rectangle(0,0,128,128,fibre)+fibres;
}

function beam({use},color,length,width) {
  const {polygon,rectangle,shade}=use('core');
  const lip=Math.min(3,width*0.18);
  return rectangle(0,0,length,width,shade(color,-29))+
    polygon([[0,lip],[length,lip],[length,width-lip],[length*0.63,width-lip],[length*0.49,width-2*lip],
      [length*0.45,width-1.7*lip],[0,width-lip]],color)+
    polygon([[0,0],[length,0],[length,lip],[length*0.24,lip],[length*0.29,lip*2.1],[length*0.1,lip],[0,lip]],
      shade(color,24))+
    polygon([[0,width-lip],[length*0.4,width*0.45],[length*0.27,width*0.78]],shade(color,-12));
}

function screen(ctx,color,edge) {
  const {rectangle,group,move,polygon}=ctx.use('core');
  const {compose}=ctx.use('surface');
  const lathe=(x,y,length,width)=>move(x,y,group('rotate(90)',beam(ctx,color,length,width)));
  if(edge)return lathe(72,0,128,16);
  const frame=lathe(8,0,128,8)+lathe(128,0,128,16)+beam(ctx,color,128,8)+move(0,112,beam(ctx,color,128,16));
  // The thin upper and left rails leave the paper offset by half a source unit.
  // The centre and each shadow margin have different transparency, including their corners.
  const fibre=paper(ctx,'eef1ef')+polygon([[13,49],[48,12],[55,12],[17,54]],'fcffff',0.59)+
    polygon([[53,106],[99,58],[104,59],[58,106]],'ced6d2',0.21);
  const sheet=compose({body:fibre,opacity:217/255});
  const shadeBand=rectangle(8,8,104,8,'526565',0.18)+rectangle(8,104,104,8,'526565',0.18)+
    rectangle(8,8,8,104,'526565',0.18)+rectangle(104,8,8,104,'526565',0.18);
  return sheet+shadeBand+frame;
}

function framing(ctx,color,name) {
  const {move,turn,rectangle,group,shade,bevel,polygon}=ctx.use('core');
  const {compose}=ctx.use('surface');
  const beamWidth=16;
  let body=paper(ctx);
  const span=beam(ctx,color,128,beamWidth);
  const frame=['framedside','horizontalplain','timberframetop','doublecrossedside','plainframeside',
    'onecrossedsidelr','onecrossedsiderl'].includes(name);
  const timberCap=name==='timberframetopbottom';
  const corners=name==='timberframetop';
  if(timberCap) {
    for(let i=0;i<4;i++)body+=turn(90*i,rectangle(0,0,21,21,'747370',0.32)+
      bevel(0,0,16,16,0,3,color,29)+polygon([[3,5],[11,5],[12,8],[6,11]],shade(color,-17)));
    return body;
  }
  if(name.startsWith('horizontal')) {
    body+=rectangle(0,52,128,34,'5b5147',0.33)+move(0,48,beam(ctx,color,128,32));
  }
  if(name==='plainframeside')body+=turn(90,rectangle(0,46,128,38,'5b5147',0.28)+move(0,48,beam(ctx,color,128,32)));
  if(name.includes('crossedside')) {
    const diagonal=move(64,64,group('rotate(45)',rectangle(-90,-6,181,24,'595048',0.38)+
      move(-91,-11,beam(ctx,color,182,22))));
    const up=name==='doublecrossedside'||name.endsWith('rl');
    const down=name==='doublecrossedside'||name.endsWith('lr');
    const pair=(up?turn(90,diagonal):'')+(down?diagonal:'');
    body+=compose({body:pair,mask:'M9 9H119V119H9Z'});
  }
  const top=frame||name==='gateframedside',bottom=frame||name==='downgateside';
  body+=rectangle(0,0,21,128,'4e443e',0.26)+rectangle(107,0,21,128,'4e443e',0.26);
  if(top)body+=rectangle(0,0,128,22,'4e443e',0.24)+span;
  if(bottom)body+=rectangle(0,106,128,22,'4e443e',0.24)+move(0,112,span);
  body+=turn(90,span)+turn(270,span);
  // Keep continuous posts at the open end, with a shallow mortise where a rail meets its post.
  for(const y of [top?8:null,bottom?120:null])if(y!==null) {
    for(const x of [8,120]) {
      body+=polygon([[x-5,y-4],[x+4,y-5],[x+6,y+2],[x-3,y+5]],shade(color,-17))+
        polygon([[x-4,y-3],[x+4,y-4],[x+1,y+2],[x-3,y+2]],shade(color,16));
    }
  }
  if(corners)for(let i=0;i<4;i++)body+=turn(i*90,bevel(0,0,16,16,0,3,shade(color,4),24));
  return body;
}

function barrel({use},face) {
  const {rectangle,polygon,shade,turn}=use('core');
  const {disk}=use('hardware');
  const wood=use('timber')({color:'79522e',boards:5,grain:1,depth:17,angle:face==='bottom'?0:90,groove:3});
  if(face==='side') {
    let side=wood;
    for(const y of [23,88]) {
      side+=rectangle(0,y+3,128,19,'291c18',0.58)+rectangle(0,y,128,17,'251f1b')+
        rectangle(0,y+3,128,10,'463c34')+polygon([[0,y+3],[42,y+3],[53,y+6],[85,y+3],
          [128,y+3],[128,y+6],[0,y+6]],'64574b');
    }
    return side;
  }
  const well=rectangle(0,0,128,25,'31201b',0.28);
  let deck=wood;
  for(let i=0;i<4;i++)deck+=turn(90*i,well);
  deck=use('frame')({fill:deck,color:'755132',plates:0,width:17,chipping:0.45});
  if(face==='top')deck+=disk(36,74,12,'493424',6,-28)+disk(36,73,9,'675f55',6,33,3);
  else deck+=rectangle(18,55,92,21,shade('79522e',-14))+rectangle(18,55,92,3,'926b41');
  return deck;
}

function cactus(ctx,part,open) {
  const {rectangle,polygon,move,shade,turn,group}=ctx.use('core');
  const {compose}=ctx.use('surface');
  const color=open?'c0c983':'d3d99c';
  if(part==='planks')return ctx.use('timber')({color,boards:2,groove:5,depth:18,seed:21,grain:2});
  const trap=part==='trapdoor',height=trap?128:256,green='6a8640';
  const leaves=ctx.use('timber')({color:green,angle:90,boards:4,seed:87,grain:1,depth:15,groove:4});
  let fill=leaves+(trap?'':move(0,128,leaves));
  const bar=beam(ctx,color,height,18);
  const sash=beam(ctx,color,128,20);
  fill+=sash+move(0,height-20,sash)+move(18,0,group('rotate(90)',bar))+move(128,0,group('rotate(90)',bar));
  const cap=polygon([[12,16],[116,16],[116,76],[96,53],[64,35],[33,53],[12,76]],shade(color,-22))+
    polygon([[13,15],[115,15],[115,67],[95,48],[64,29],[31,48],[13,67]],color);
  fill+=cap;
  const eyes='M37 56L54 59L55 75L38 72Z M73 59L91 55L90 73L74 75Z';
  const mouth='M43 98L43 81L56 81L59 73H69L72 81H85V98L75 95L73 89H55L53 95Z';
  const design=eyes+' '+mouth;
  const raised=compose({body:rectangle(0,0,128,128,'f7f4d6'),mask:design});
  const {bolt}=ctx.use('hardware');
  fill+=bolt(114,trap?67:134,7,'827942');
  if(part==='lower')return move(0,-128,fill);
  return open?compose({body:fill,mask:design,reverse:true}):fill+raised;
}

module.exports=function joinery(add) {
  const shapes=['doublecrossedside','downgateside','framedside','gateframedside','horizontalnocapside',
    'horizontalplain','onecrossedsidelr','onecrossedsiderl','plainframeside','sideframedside','timberframetop',
    'timberframetopbottom'];
  for(const material of materials.slice(0,6))for(const shape of shapes) {
    add('timberframe/'+material+'/block'+shape,ctx=>framing(ctx,woods[material],shape));
  }
  add('timber_frame_paper',ctx=>paper(ctx,'f1f1ef'));
  for(const wood of materials)for(const edge of [true,false]) {
    const draw=ctx=>screen(ctx,woods[wood],edge),alpha=edge?'cutout':'translucent';
    add('paperwall/'+wood+(edge?'_edge':'_pane'),draw,alpha);
    if(['warped','crimson'].includes(wood))add('paperwall/paperwall_'+wood+(edge?'_top':'_white'),draw,alpha);
  }
  for(const face of ['top','bottom','side'])add('barrel_dec/barrel_'+face,ctx=>barrel(ctx,face));
  for(const [classic,current,part] of [['door_upper','_door_upper','upper'],['door_lower','_door_lower','lower'],
    ['plank','_planks','planks'],['trapdoor','_trapdoor','trapdoor']]) {
    add('cactus/blockcactus'+classic,ctx=>cactus(ctx,part,true),['upper','trapdoor'].includes(part)?'cutout':'opaque');
    add('cactus/cactus'+current,ctx=>cactus(ctx,part,false));
  }
};
