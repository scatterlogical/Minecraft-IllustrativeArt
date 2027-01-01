'use strict';

function incise(t,points,width=12,color='858383',settings={edge:true}) {
  return t.cut(points,width+5,t.shade(color,-47),20,settings)+t.cut(points,width,color,24,settings);
}

function aged(t,state) {
  if(!state)return '';
  if(state==='_mossy') {
    const creeper=[[44,-6],[38,11],[20,19],[17,34],[24,42],[21,55,0.18]];
    const leaf=[[0,0],[5,-8],[16,-9],[11,1],[4,4]];
    const sprig=t.cut(creeper,8,'536939')+t.cut([[20,21],[5,21],[1,31,0.3]],5,'566837');
    let moss=sprig;
    for(const [x,y,angle] of [[39,10,3],[29,14,106],[20,24,-4],[23,43,116],[18,32,120]]) {
      moss+=t.move(x,y,t.rotate(angle,0,0,t.facets(leaf,leaf.map(([a,b])=>[a*0.65,b*0.72]),'718448',21)));
    }
    return moss+t.turn(150,t.move(15,-11,moss))+t.turn(90,t.move(4,-7,sprig));
  }
  const split=(points,width)=>t.move(2.7,0,t.cut(points,width,'9d9d99',13))+t.cut(points,width,'4c4b49',11);
  return split([[18,0],[35,33],[49,40],[54,60],[51,77,0.5],[63,92,0.06]],6)+
    split([[47,39],[73,30],[87,39,0.2]],3.8)+
    split([[128,60],[108,69],[99,85],[88,88],[73,99],[59,98,0.15]],6.7)+
    split([[99,85],[98,103],[106,119,0.12]],3.8);
}
const limestone=t=>t.use('rock')({color:'737172',depth:10,chipping:0.86,seed:91});
function etched(t,side) {
  const hook=incise(t,[[0,51],[30,51],[47,38],[46,16],[23,11],[11,20],[14,33],[28,33],[31,24,0.33]],10);
  const wedge=t.facets([[8,70],[56,74],[60,82],[60,122],[15,91]],
    [[20,77],[48,79],[54,85],[53,109],[23,90]],'878586',22);
  const both=hook+wedge+t.turn(180,hook+wedge);
  if(side==='left')return both;
  if(side==='right')return t.group('translate(128) scale(-1 1)',both);
  const bend=incise(t,[[50,0],[50,34],[38,48],[14,43],[11,20],[28,13],[37,27],[26,34,0.4]],10);
  const pattern=bend+wedge+t.turn(180,bend+wedge);
  return side==='up'?pattern:t.group('translate(128) scale(-1 1)',pattern);
}
function pillar(t,variant) {
  if(variant==='end') {
    const sockets=t.bevel(5,5,35,35,6,7,'828180',31)+t.inset(11,11,23,23,'686563',5);
    return [0,90,180,270].map(a=>t.turn(a,sockets)).join('')+
      t.disk(64,64,19,'737273',6,11);
  }
  const stem=incise(t,[[11,0],[11,128]],13)+incise(t,[[26,0],[26,128]],5,'626262');
  const arrow=t.facets([[34,9],[92,61],[90,68],[34,119],[37,81],[43,63],[38,45]],
    [[43,30],[78,59],[81,66],[42,97],[47,80],[52,62],[46,47]],'999796',33);
  const figure=arrow+t.cut([[49,42],[68,60],[49,79]],7,'797574');
  return stem+t.turn(180,stem)+(variant==='alt'?t.group('translate(128) scale(-1 1)',figure):figure);
}
function serpent(t,part) {
  const bed=limestone(t);
  const band=(p,w=12)=>incise(t,p,w,'878482');
  const eye=(x,y,r)=>t.disk(x,y,r,'4a4948',6,-40)+t.jewel(x+1,y+1,r*0.56,'95918e');
  const rail=(y,w)=>band([[0,y],[128,y]],w);
  const curls=band([[0,16],[17,16],[24,28],[47,27],[54,13],[57,14],[71,25],[91,23],[106,14],[128,16]],9);
  const scales=rail(4,8)+rail(37,8)+curls;
  const belly=rail(121,10)+rail(96,14)+rail(61,13);
  const segment=scales+belly;
  // Along a turn the order of the ridges at the exit depends on both axes.
  // Flipping the whole face also flips its entry, breaking the join with a horizontal body.
  function elbow(left,down) {
    const bands=[[4,8],[16,9],[37,8],[61,13],[96,14],[121,10]];
    return bands.map(([y,width],i)=>{
      const [x,endWidth]=bands[left===down?5-i:i];
      const a=left?1:-1,b=down?1:-1;
      const k=Math.min(13,0.41*(left?x:128-x),0.41*(down?128-y:y));
      const nodes=[[left?0:128,y],[x-a*k,y],[x,y+b*k],[x,down?128:0]];
      if(i===1&&k===13)nodes.splice(1,0,[left?18:110,y],[left?27:101,y+7],[left?40:88,y+6]);
      const end=endWidth/width;
      nodes.at(-1).push(end);
      nodes.at(-2).push(end);
      return band(nodes,width);
    }).join('');
  }
  const cap=band([[0,4],[104,4],[123,19],[123,117]],8)+band([[0,37],[90,37],[106,53],[105,128]],8)+
    band([[0,16],[17,16],[24,28],[47,27],[54,13],[75,14],[91,22],[103,24]],9)+
    band([[0,61],[65,61],[87,78],[87,109]],14)+band([[0,96],[51,96],[66,103],[66,122]],13)+rail(121,9);
  const mirror=body=>t.group('translate(128) scale(-1 1)',body);
  if(part==='long_side')return bed+segment;
  if(part==='long_vertical')return bed+t.turn(-90,segment);
  if(part==='tip_left')return bed+mirror(cap);
  if(part==='tip_right')return bed+cap;
  if(part==='tip_down')return bed+t.turn(90,cap);
  if(part==='tip_up')return bed+t.turn(90,mirror(cap));
  if(/^(left|right)_/.test(part))return bed+elbow(part.startsWith('left'),part.endsWith('down'));
  if(part==='cross_section')return bed+t.edge('8e8988',8,24)+t.inset(13,13,102,102,'706d6a',8)+eye(64,64,12);
  const cheek=band([[11,117],[11,25],[26,9],[110,9],[119,14],[119,102]],11);
  const lip=band([[16,90],[51,90],[62,104],[85,104],[91,96],[128,96]],7);
  const face=cheek+eye(42,69,16)+lip+band([[21,28],[43,33],[59,47],[70,49,0.4]],10)+
    t.clip(108,0,20,128,t.turn(90,scales));
  if(part==='face_left')return bed+face;
  if(part==='face_right')return bed+mirror(face);
  if(part==='face_front')return bed+cheek+eye(37,66,14)+eye(91,66,14)+
    band([[18,93],[45,92],[62,103],[76,95],[110,93]],8)+
    t.polygon([[38,96],[52,96],[48,111]],'b7b2aa')+t.polygon([[80,98],[95,95],[85,110]],'b7b2aa')+
    band([[21,41,0.4],[41,42],[63,56],[85,42],[106,39,0.4]],9);
  if(part.startsWith('bottom')) {
    let ribs=rail(10,10)+rail(117,10);
    for(let x=14;x<=114;x+=25)ribs+=band([[x,22],[x+3,58],[x,105]],10);
    if(part==='bottom_tip')ribs+=t.turn(90,rail(115,11));
    return bed+ribs;
  }
  const spot=(x,y)=>t.inset(x-18,y-17,36,34,'878380',6);
  if(part==='turn_top')return bed+t.disk(64,64,28,'858281',7,-24)+
    [0,90,180,270].map(a=>t.turn(a,band([[40,19],[61,15],[85,18]],7))).join('');
  const crown=spot(38,64)+spot(89,64)+band([[50,34],[65,32],[80,34]],7)+band([[49,95],[62,97],[76,95]],8);
  if(part==='top_tip')return bed+crown+cheek;
  if(part==='tip_long')return bed+crown;
  throw Error('Unknown serpent face '+part);
}
module.exports=add=>{
  for(const age of ['','_mossy','_weathered']) {
    for(const dir of ['left','right','up','down'])add('etched_nagastone_'+dir+age,t=>
      limestone(t)+etched(t,dir)+aged(t,age));
    add('nagastone_bare'+age,t=>limestone(t)+aged(t,age));
    for(const end of ['end','side','alt']) {
      const k=end==='alt'?'side':end;
      add('nagastone_pillar_'+k+age+(end==='alt'?'_alt':''),t=>limestone(t)+pillar(t,end)+aged(t,age));
    }
    add('stone_tiles'+age,t=>t.use('masonry')({color:'848281',mortar:'565454',rows:2,columns:2,stagger:0,
      depth:22,bounded:true,weather:age==='_mossy'?0.8:0,cracks:age==='_weathered'?1:0}));
  }
  for(const part of ['bottom_long','bottom_tip','cross_section','face_front','face_left','face_right',
    'left_down','left_up','long_side','long_vertical','right_down','right_up','tip_down','tip_up',
    'tip_left','tip_long','tip_right','top_tip','turn_top'])add('nagastone_'+part,t=>serpent(t,part));
};
