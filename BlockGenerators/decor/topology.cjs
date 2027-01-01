'use strict';
const {group,move,turn,rectangle,bevel,shade,polygon}=require('../core.cjs');
const {bolt,tube}=require('../hardware.cjs');
// Only the neighbourhood maps are shared with Workshop. The 47 reachable omni slots are
// the ones selected by Create 6.0.10 AllCTTypes. HORIZONTAL_KRYPPERS uses the across map.
const {layouts}=require('../../Workshop/connections.cjs');
const sides=[1,8,2,4],corners=[16,128,64,32];
const ref=name=>'<use xlink:href="#'+name+'"/>';
function connect(layout,parts,arrange,visible=()=>true) {
  if(!layout)return arrange(0,k=>parts[k],0);
  const masks=layouts[layout];
  if(!masks)throw Error('Unknown connection map '+layout);
  const count=Math.sqrt(masks.length);
  const clip='<clipPath id="cell"><rect width="128" height="128"/></clipPath>';
  const defs=Object.entries(parts).map(([k,v])=>'<g id="'+k+'">'+v+'</g>').join('');
  const tiles=masks.map((mask,i)=>{
    if(layout==='omni'&&i!==0&&!mask||!visible(i))return '';
    const art=arrange(mask,ref,i);
    return move(128*(i%count),128*Math.floor(i/count),'<g clip-path="url(#cell)">'+art+'</g>');
  }).join('');
  const body='<g xmlns:xlink="http://www.w3.org/1999/xlink"><defs>'+clip+defs+'</defs>'+tiles+'</g>';
  return {body,w:count*128};
}

function edge(color,w=11,rivets=true) {
  return rectangle(0,0,128,w+1,shade(color,-45))+bevel(0,0,128,w,2,Math.min(4,w*.42),color,31)+
    (rivets?bolt(16,w/2,w*.31,shade(color,25))+bolt(112,w/2,w*.31,shade(color,25)):'');
}

function surface(layout,body,color,options={}) {
  const {width=11,rivets=true,trim=edge(color,width,rivets),corner,side=trim}=options;
  const join=corner??(polygon([[111,0],[128,0],[128,17],[119,16],[112,10]],shade(color,-19))+
    (rivets?bolt(121,7,4,shade(color,15)):''));
  return connect(layout,{field:body,trim,join,side},(mask,get)=>{
    let cell=get('field');
    sides.forEach((bit,j)=>{
      if(!(mask&bit))cell+=turn(90*j,get(j%2?'side':'trim'));
      const adjacent=bit|sides[(j+1)%4];
      if(layout==='omni'&&(mask&adjacent)===adjacent&&!(mask&corners[j]))cell+=turn(90*j,get('join'));
    });
    return cell;
  });
}

function container(color,face,size,vault) {
  const front=face==='front',dye=shade(color,face==='bottom'?-36:face==='side'?-12:0);
  const rim=shade(color,vault?-43:-20);
  const light=shade(dye,14),shadow=shade(dye,-35);
  const handle=x=>tube(x,0,7,128,'bfb7a8',54)+bevel(x-2,22,11,10,1,2,'6c6b72')+
    bevel(x-2,97,11,10,1,2,'6c6b72');
  const sheet=rectangle(0,0,128,128,shadow)+[0,32,64,96].map(y=>
    rectangle(0,y,128,30,dye)+rectangle(0,y,128,3,light)+rectangle(0,y+26,128,4,shade(dye,-19))).join('');
  const reflection=polygon([[0,74],[74,0],[100,0],[0,100]],'fff8d1',.095)+
    polygon([[74,128],[128,74],[128,94],[94,128]],'fff8d1',.075);
  const parts={skin:sheet+reflection,rail:edge(rim,10),stile:edge(rim,14),handle:handle(44),
    latch:bevel(20,55,49,15,3,3,shade(dye,-30))+bolt(48,62,5,'c4b18c'),
    small:rectangle(0,0,128,128,dye)+bevel(21,26,86,76,6,6,shadow,-24)+bevel(28,35,72,58,5,3,dye),
    joint:rectangle(0,0,5,128,shadow)+rectangle(5,0,2,128,light)};
  const layout=size==='small'?null:'rectangle';
  const visible=i=>{
    const x=i%4,y=Math.floor(i/4);
    if(front)return size==='medium'?[1,3,9,11,12].includes(i):x!==0&&y!==3;
    return x!==(size==='medium'?2:0);
  };
  return connect(layout,parts,(mask,get)=>{
    const isolated=!layout||mask===0;
    let cell=get(isolated?'small':'skin');
    if(front) {
      if(isolated)cell+=tube(23,0,8,128,'c5baa8',52)+tube(97,0,8,128,'c5baa8',52);
      else if(!(mask&4))cell+=get('handle')+get('latch');
      else if(!(mask&8))cell+=group('translate(128 0) scale(-1 1)',get('handle')+get('latch'));
      if(size==='large'&&(mask&12)===12)cell+=move(61,0,get('joint'));
    }
    sides.forEach((bit,j)=>{
      if(!(mask&bit))cell+=turn(90*j,get(j%2?'stile':'rail'));
    });
    return cell;
  },visible);
}
module.exports={connect,edge,surface,container};
