'use strict';

const {shade,rectangle,polygon,bevel,group,move,random}=require('../core.cjs');
const {regular}=require('../surface.cjs');

function dirt(use,stage) {
  // The three stages are translucent deposits on an existing log face.
  const roll=random(296);
  const {ring}=use('ribbon').carving(59,0.91);
  let body='';
  for(let i=0;i<[0,9,23,38][stage];i++) {
    const x=i<6?24+roll()*94:roll()*128;
    const y=i<6?roll()*20:roll()*128;
    const r=8+roll()*7;
    const color=shade(i%4?'77441e':'664732',roll()*40-22);
    body+=polygon(ring(x,y,r,5),shade(color,-25),0.68)+polygon(ring(x-1,y-2,r*0.86,5),color,0.65);
  }
  return '<g opacity="0.86">'+body+'</g>';
}

function solar(name) {
  const frame={
    advanced:'4f62ac',hardened:'8b9181',leadstone:'585573',redstone:'d2444e',
    resonant:'219784',signalum:'d36b31',ultimate:'7c41ad'
  }[name];
  let body=bevel(0,0,128,128,0,4,frame,23)+rectangle(6,6,116,116,'101335');
  for(let x=0;x<3;x++)for(let y=0;y<3;y++) {
    const left=8+38*x,top=8+38*y;
    body+=bevel(left,top,36,36,5,2,'161641',13);
    body+=polygon([[left+3,top+4],[left+20,top+4],[left+2,top+22]],'424678',0.36);
  }
  return body;
}

function chargedSymbol(use,index) {
  // Castle glyphs are dyed by the game. Keep the marks isolated and pale.
  const {ribbon,ring}=use('ribbon').carving(index+13,0.68);
  const stroke=path=>ribbon(path,8.5).band(-1,1,'ffffff');
  const point=(x,y)=>polygon(ring(x,y,6,5),'fafaff');
  const loop=(x,y,r)=>ribbon(ring(x,y,r,5),7,{closed:true}).band(-1,1,'ffffff');
  switch(index) {
    case 0:return point(60,30)+stroke([[39,47],[79,48],[77,69],[58,82],[54,97,0.36]]);
    case 1:return stroke([[42,40],[44,69],[41,85]])+stroke([[81,51],[79,73]]);
    case 2:return loop(47,48,18)+loop(80,79,17)+stroke([[53,52],[73,74]]);
    case 3:return point(64,64)+[0,1,2,3].map(i=>group('rotate('+90*i+' 64 64)',
      stroke([[34,48],[34,33],[48,32]]))).join('');
    case 4:return stroke([[53,33],[74,34]])+stroke([[38,73],[36,92]])+stroke([[88,74],[91,93]]);
    case 5:return loop(72,63,18)+stroke([[36,55],[34,74]]);
    case 6:return stroke([[31,35],[97,34]])+stroke([[31,54],[96,52]])+
      stroke([[53,55],[52,90]])+stroke([[76,56],[79,91]]);
    case 7:return point(51,33)+point(77,32)+stroke([[32,55],[68,57],[96,55]])+stroke([[39,84],[89,85]]);
  }
}

function vegetable(use,species,index) {
  const stage=[0,2,5,7][index];
  const [color,bloom,seed]={
    rice:['437c30','efce7d',12],wasabi:['458e28','bbc345',93],cucumber:['599330','6b9027',57],
    soy:['5d872a','96a335',75],sesame:['3d8525','fff6ea',44]
  }[species];
  if(species==='rice') {
    const leaf=use('vegetation')({plant:'grass',seed,color,stage:Math.max(1,stage-2),density:9,bend:0.94});
    const grain=use('vegetation')({plant:'crop',seed,color,bloom,stage,density:6});
    return leaf+group('translate(12 0) skewX(-5.35)',grain);
  }
  if(species==='sesame') {
    const stem=use('vegetation')({plant:'flower',seed,color,bloom,stage,heart:'cb8836',petals:5});
    const side=use('vegetation')({plant:'flower',seed:34,color,bloom,stage,heart:'c19831',petals:5});
    return group('translate(67 33) scale(-0.74 0.75)',side)+
      group('translate(49 28) scale(0.75 0.79)',side)+stem;
  }
  const {ribbon,ring}=use('ribbon').carving(seed,0.74);
  const lean=species==='cucumber'?7:species==='wasabi'?-5:4;
  const t=0.49+0.51*index/3;
  const branch=[[64,132],[69,100],[60,70],[66+lean,26]];
  const stem=ribbon(branch,7);
  let body=stem.band(-1,1,shade(color,-41))+stem.band(-0.5,0.38,color);
  if(species==='cucumber')body=bevel(58,2,13,126,2,3,'856145')+body;
  for(let i=0;i<4+index;i++) {
    const side=i%2?1:-1;
    const x=64+lean*i/6,y=117-12*i;
    const size=species==='wasabi'?1.31:species==='soy'?1.4:1.23;
    const leaf=polygon([[0,0],[-3,-22],[8,-35],[21,-38],[26,-20],[16,-7]],shade(color,-38))+
      polygon([[2,-3],[0,-22],[10,-31],[20,-35],[22,-20],[15,-9]],shade(color,7*i-10))+
      polygon([[1,-5],[2,-22],[18,-33],[10,-20]],shade(color,34));
    body+=move(x,y,group('scale('+side*size+' '+size+') rotate(22)',leaf));
    if(index===3&&species==='cucumber'&&i>1) {
      const fruit=ribbon([[x+side*18,y-19,0.7],[x+side*20,y+3],[x+side*17,y+12,0.52]],9);
      body+=fruit.band(-1,1,'395717')+fruit.band(-0.64,0.53,'778f27');
    } else if(index===3&&species==='soy'&&i>0) {
      body+=polygon(ring(x+side*12,y-9,6,6),bloom);
    }
  }
  return move(64,128,group('scale('+t+') translate(-64 -128)',body));
}

function minerals({use,tile},name) {
  const host=name.endsWith('kivi')?tile('stone',{color:'302e34',depth:11}):
    tile(name.endsWith('deepslate')?'deepslate':'stone');
  if(name.startsWith('aluminum')) return use('ore')({host,color:'c9d7d7',glint:'ffffff',count:7,seed:85});
  // The gaps in xychorium expose the separately rendered crystal layer.
  const {ring}=use('ribbon').carving(54,0.88);
  let cut='M0 0H128V128H0Z';
  for(const [x,y,r] of [[32,38,21],[89,32,17],[77,66,16],[41,90,20],[100,99,15]]) {
    cut+='M'+ring(x,y,r,6).map(([u,v])=>u.toFixed(2)+' '+v.toFixed(2)).join('L')+'Z';
  }
  return '<defs><clipPath id="ore"><path clip-rule="evenodd" d="'+cut+'"/></clipPath></defs>'+
    '<g clip-path="url(#ore)">'+host+'</g>';
}

module.exports=function detail(context,{ns,key,solid,color}) {
  const {use,tile}=context;
  const name=key.split('/').at(-1);
  if(ns==='sabletrees'&&/^chopping_block_dirt_[123]$/.test(name))return dirt(use,Number(name.at(-1)));
  if(ns==='rootsclassic') {
    const flowers={flare_orchid:['f87827','ffdf64',5],midnight_bloom:['412c89','b8aeff',8],
      radiant_daisy:['f4eefb','d9b647',9]};
    if(flowers[name]) {
      const [bloom,heart,petals]=flowers[name];
      const bloomArt=use('vegetation')({plant:'flower',bloom,heart,petals,seed:22*petals,stage:7});
      return group('translate(-32 0) scale(1.5 1)',bloomArt);
    }
  }
  if(ns==='rftoolsutility'&&key==='block/effects/floatingsphere') {
    let body='';
    for(let i=10;i>0;i--)body+=polygon(regular(64,64,9+4*i,13),'ffffff',0.07+(10-i)*0.015);
    return body+polygon([[64,2],[69,56],[125,64],[71,69],[64,126],[57,70],[2,64],[57,58]],'ffffff',0.81);
  }
  if(ns==='solargeneration'&&name.startsWith('particle_'))return solar(name.slice(9));
  if(ns==='starbunclemania') {
    if(name==='stonecutter_side')return bevel(0,55,128,73,0,6,'493e59')+
      bevel(21,78,86,14,3,3,'686875')+bevel(0,55,17,73,0,3,'67616a')+bevel(111,55,17,73,0,3,'67616a');
    if(name==='stonecutter_top')return tile('steel',{color:'534362',rim:10})+bevel(14,54,100,20,4,4,'353440',-35);
  }
  if(ns==='sushigocrafting') {
    if(/^avocado_log_(top|bottom)$/.test(name))return tile('oak',{color:'907344',endgrain:true,seed:27});
    const crop=/^(rice|cucumber|wasabi|soy|sesame)_stage_([0-3])$/.exec(name);
    if(crop)return vegetable(use,crop[1],Number(crop[2]));
  }
  if((ns==='tfc'||ns==='twilightforest')&&name.startsWith('standard_track_crossing_')&&solid) {
    return tile('oak',{color,seed:[...name].reduce((v,c)=>v+c.charCodeAt(0),0),endgrain:true});
  }
  if(ns==='torchmaster'&&name==='feral_flare_lantern') {
    return rectangle(0,0,128,128,'323138')+bevel(7,8,49,80,6,7,'ffa822')+
      bevel(74,10,42,41,5,4,'ffc634')+bevel(74,71,43,46,6,5,'3f3940',-27);
  }
  if(ns==='twilightforest'&&/^castleblock_magic_[0-7]$/.test(name))return chargedSymbol(use,Number(name.at(-1)));
  if(ns==='xycraft_machines'&&name.startsWith('compressed_cobblestone')&&solid) {
    const large=name.endsWith('_single')||!key.includes('/connected/');
    const seed=[...name].reduce((n,c)=>n+c.charCodeAt(0),0);
    return use('rock')({seed,aggregate:true,count:large?15:34,color,depth:28,variation:35,gap:0.08});
  }
  if(ns==='xycraft_world'&&/^(aluminum|xychorium)_ore_(stone|deepslate|kivi)$/.test(name)) {
    return minerals(context,name);
  }
};
