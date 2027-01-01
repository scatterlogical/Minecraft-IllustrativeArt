'use strict';
module.exports=function locometal({use,sheet},paint,style) {
  const {rectangle,shade,turn,bevel,polygon}=use('core');
  const {bolt,disk,strap,tube}=use('hardware');
  const {dyes,brass,copper,rolled,surround,connected,bearing}=use('legacy/rolling-stock');
  const color=dyes[paint],edge=style.startsWith('iron_')?'b3b1ac':style.startsWith('copper_')?
    copper:style.includes('wrapped')?brass:shade(color,9);
  if(!color) throw Error('Locometal paint '+paint);
  const linked=style.endsWith('_connected');
  const base=style.replace(/_connected$/,'');
  if(base.endsWith('boiler_side')) {
    // OBJ unwraps 13 units around each facet and a full 16 along the boiler.
    const draw=mask=>{
      let body=tube(0,0,104,128,color,22);
      if(!(mask&2))body+=tube(0,0,104,12,edge,33)+rectangle(0,10,104,5,'25131e',0.56);
      if(!(mask&8))body+=tube(0,116,104,12,edge,33)+rectangle(0,113,104,4,'25131e',0.56);
      for(const y of [28,100])body+=bolt(52,y,4.6,shade(color,19));
      return body;
    };
    return linked?connected(sheet,'boiler',draw):draw(0);
  }
  if(base==='smokebox_door'||base==='boiler_gullet') {
    let body=disk(128,128,138,color,8,34,10,Math.PI/8)+disk(128,128,109,shade(color,-17),8,-28,10,Math.PI/8);
    for(let i=0;i<8;i++) {
      const a=i*Math.PI/4;
      body+=bolt(128+113*Math.sin(a),128+113*Math.cos(a),7,shade(edge,18));
    }
    if(base==='boiler_gullet') {
      for(const [x,y] of [[128,56],[76,90],[180,90],[76,166],[180,166],[128,200]])body+=bearing(x,y,30,edge);
      body+=bearing(128,128,31,edge);
    } else {
      body+=disk(128,128,92,color,10,26,10);
      for(const y of [84,144])body+=strap(45,y,166,27,edge,25)+bolt(199,y+13,8,color);
      body+=disk(128,128,39,shade(edge,-10),8,25,8)+bolt(128,128,22,shade(edge,18));
    }
    return {w:256,h:256,body};
  }
  if(base==='tank_side')return tube(0,0,128,128,color,27)+tube(0,0,128,14,edge,40)+
    rectangle(0,12,128,4,'1e1927',0.63)+bolt(64,32,5,edge);
  if(base==='smokebox_tank_top')return rolled(color)+surround(0,edge)+bevel(21,38,86,52,5,6,color,-38)+
    strap(30,53,68,23,edge,33)+bolt(64,64,7,shade(edge,17));
  if(base==='sheeting')return [0,64].map(y=>tube(0,y,128,64,color,22)+
    rectangle(0,y+58,128,6,shade(color,-35))+strap(0,y+4,128,11,edge,26)).join('');
  if(base==='riveted_pillar_side')return tube(0,0,128,128,color,24)+surround(245,edge);
  if(base==='riveted_pillar_top')return rolled(color)+surround(0,edge)+
    disk(64,64,47,color,8,32,6,Math.PI/8)+disk(64,64,34,shade(color,-16),8,-19,5);
  if(!/(slashed|riveted)$/.test(base))throw Error('Unknown coachwork '+style);
  const draw=mask=>{
    let body=rolled(color);
    if(base.endsWith('riveted')) {
      for(const x of [17,49,81,113])for(const y of [16,48,80,112]) {
        body+=bolt(x,y,4.3,shade(color,13));
      }
    } else {
      for(const x of [-128,0,128])body+=polygon([[x+1,128],[x+129,0],[x+146,0],[x+18,128]],'130c18',0.103)+
        polygon([[x+19,128],[x+147,0],[x+150,0],[x+22,128]],'fff8cc',0.091);
    }
    if(base.startsWith('annexed'))return body;
    if(base.endsWith('slashed'))for(let i=0;i<4;i++) {
      if(!(mask&1<<i))body+=turn(90*i,bolt(34,17,4.8,shade(color,25)));
    }
    return body+surround(mask,edge,11);
  };
  return linked?connected(sheet,'omni',draw):draw(0);
};
