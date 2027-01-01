'use strict';
const slots=require('./face-slots.json');
const school={air:'e4ce53',water:'476ac1',earth:'48c961',manipulation:'e38935',fire:'db4237',
  transmutation:'8dbe42',spell:'ae73e2',basic:'9368bf'};
const beds={red:'a13939',yellow:'d6c452',blue:'567dbc',purple:'a35ebd',orange:'ce8454',green:'4db778'};
const aliases={
  mana_relay:'source_relay',mana_splitter:'source_splitter',alakarkinos_tophat:'alakarkinos_hat',
  planarium:'planarium_dimension',polished_sourcestone_sconce:'sourcestone_sconce',
  potion_jar:'potion_jar/potion_jar_0',source_jar:'source_jar/source_jar0',wixie_cauldron:'wixie_cauldron_empty'
};
function model(key) {
  if(key.endsWith('_sbed'))return 'blue_sbed';
  if(key.startsWith('storage_catalog'))return 'storage_catalog';
  if(key.startsWith('scryers_eye_'))return 'scryers_eye';
  if(key.startsWith('whirlisprig_'))return 'whirlisprig_blossom';
  if(key.endsWith('_turret')&&!slots[key])return 'basic_spell_turret';
  return aliases[key]||key;
}

function device(ctx,key) {
  const {bevel,polygon,rectangle,shade,spiral}=ctx.use('core');
  const {fill,trim}=ctx.use('surface');
  const {prism,socket}=ctx.use('pilot/flux');
  const {paint,casting}=ctx.use('composition/islands');
  const {ribbon}=ctx.use('ribbon').carving(81,0.46);
  const gold='dca947',lemon='ffde79',slate='40314e',amethyst='ac79eb',wood='776a76';
  const iron='595364',paper='eadabe',glass='b6d8e3',ink='241732',rose='c574b2';
  function eye(state) {
    const blink=state==='sleeping'||state==='closed';
    const h={idle:32,alert:47,squinting:16,occupied:39}[state];
    let body=ctx.use('cut')({color:'ac87de',width:10,depth:26});
    if(blink)return body+ribbon([[6,56],[27,69],[63,75],[94,72],[122,55,0.5]],13).band(-1,1,ink);
    const outline=d=>[[4,64],[25,64-d*0.7],[60,64-d],[93,64-d*0.82],[123,60],[96,64+d*0.69],
      [61,64+d],[26,64+d*0.76]];
    body+=polygon(outline(h+10),ink)+polygon(outline(h),'65dbc8')+polygon(outline(h*0.84),'285877');
    return body+polygon([[52,65-h],[76,65-h],[84,65],[71,64+h],[52,65+h],[44,65]],ink)+
      prism(48,54,11,'bffbe6')+polygon([[76,64+h*0.49],[95,68],[80,64+h*0.85]],'64cfc9');
  }
  if(key.startsWith('scry_crystal')) {
    return fill('8664ae')+ctx.use('extension/uv').place([[0,0,6,6],[0,6,6,12]],index=>
      index?ctx.use('cut')({color:'a57acb',width:14}):eye(key.split('_')[2]));
  }
  const layout=model(key);
  if(!slots[layout])throw Error('No model '+key);
  const glaze=(tone,symbol=false)=>ctx.use('cut')({color:tone,width:10,depth:20})+
    (symbol?spiral(64,70,48,46,1.8,6,shade(tone,-23))+spiral(64,63,48,46,1.8,6,shade(tone,28)):'');
  const gem=tone=>fill(shade(tone,-41))+prism(64,63,75,tone,6);
  const grain=(tone,vertical=false)=>ctx.use('timber')({color:tone,boards:3,angle:vertical?90:0,depth:15,grain:1});
  const plates=paint(slots[layout],s=>{
    const {bone:b,side,index:i,w,h}=s,top=side==='up',front=side==='north',broad=Math.min(w,h)>9;
    const band=(c=gold,d=33)=>casting(s,c,d);
    const plinth=(c=slate)=>broad?glaze(c,top)+trim({color:gold,width:6,depth:25}):band(c,22)+
      rectangle(0,9,128,13,gold)+rectangle(0,20,128,5,lemon);
    const cap=()=>glaze('543650')+bevel(12,12,104,104,8,8,gold)+bevel(21,21,86,86,7,6,'754769')+
      prism(64,64,25,'f9d19b',5);
    const filigree=()=>band(slate)+[13,105].map(x=>bevel(x,4,10,120,4,3,gold)).join('')+
      bevel(16,34,96,60,7,7,'b6749e')+bevel(22,39,84,49,6,7,'8f4c69');
    const pane=()=>band(glass,19)+polygon([[0,31],[34,0],[52,0],[0,57]],'f6fdf8')+
      polygon([[82,98],[99,67],[99,82]],'ecfbff');
    const inlay=(c=amethyst)=>band(slate)+bevel(11,35,106,58,11,8,c)+polygon([[16,36],[68,36],[19,53]],'f3d9ff');
    if(layout.includes('turret')) {
      const tone=school[key.split('_')[0]];
      if(b==='spell_turret')return i===1?(front?socket(64,64,68,tone,gold)+prism(64,65,21,ink):band(gold)):
        gem(tone)+(top?spiral(63,64,42,42,1.72,6,shade(tone,49)):'');
      if(b==='key')return band('ac6e2d')+rectangle(0,18,128,20,lemon);
      if(b==='gem')return gem(amethyst);
      return h>w?band():band(gold)+bevel(17,15,94,92,12,10,shade(tone,-27));
    }
    if(layout==='blue_sbed') {
      const c=beds[key.split('_')[0]];
      if(i===0&&top)return ctx.use('textile')({fabric:'canvas',color:c,density:6})+
        spiral(61,66,49,49,1.65,7,shade(c,-24))+spiral(61,61,49,49,1.65,7,shade(c,20));
      return band(shade(c,i===0?-21:0),19)+ribbon([[0,94],[24,89],[49,97],[98,87],[128,94]],5)
        .band(-1,1,shade(c,26));
    }
    if(layout==='whirlisprig_blossom'||layout==='decor_blossom') {
      const [petal,stem,pollen]=key.includes('winter')?['94dcea','40477d','cbecff']:
        key.includes('spring')?['e4d954','cd4834','ffe394']:key.includes('autumn')?['ce862f','843d27','ffcd5b']:
        layout==='decor_blossom'?['bb4daa','602058','ffbe62']:['98cf3c','3c8e29','f2e861'];
      if(b==='pistil')return band(pollen);
      if(!b.startsWith('petal')&&!b.startsWith('propeller'))return band(stem);
      const tone=b.startsWith('propeller')?pollen:petal;
      return band(tone,23)+polygon([[59,128],[23,66],[53,84],[71,9],[78,93],[101,64],[74,128]],
        shade(tone,28))+polygon([[54,127],[61,72],[77,46],[67,118]],shade(tone,-32));
    }
    switch(layout) {
      case 'scryers_eye':
        if(b==='eye')return front?eye(key.slice(12)):glaze('a685d9');
        return i?band():plinth('a9639e');
      case 'advanced_prism':
        if(b==='core')return glaze('eee4cf',front);
        if(i<4)return band('766e74');
        return band(iron)+((w>h)?rectangle(0,0,15,128,lemon)+rectangle(113,0,15,128,gold):
          rectangle(0,0,128,15,lemon)+rectangle(0,113,128,15,gold));
      case 'source_relay':case 'source_warp':case 'source_splitter':case 'source_collector':case 'source_deposit':
        if(b==='gem')return gem(amethyst);
        return broad?band()+bevel(21,19,86,90,12,9,key.startsWith('mana')?'603964':'8e4f7e'):
          band()+rectangle(0,24,128,31,'a3657b');
      case 'redstone_relay':
        if(b==='gem')return gem('e7e5ea');
        return b.startsWith('redstone')?band('92344a'):band();
      case 'book_wyrm_lectern':
        if(b==='head')return i===7&&front?band('494645')+prism(23,46,13,lemon)+prism(105,46,13,lemon):
          band(i===7?'514952':gold);
        if(b==='ledger')return i===0?band(paper)+rectangle(58,4,9,120,'89683a')+
          [20,37,54,71,88].map(y=>rectangle(14,y,36,4,'88694c')+rectangle(78,y,31,4,'88694c')).join(''):
          band(gold);
        if(b.endsWith('wing'))return band('635970')+rectangle(0,6,128,20,gold);
        return broad?grain('504959',!top):band('514957');
      case 'repository':
        if(b==='shelf')return broad?grain(wood,!top):band(wood)+rectangle(0,5,128,10,gold);
        if(top)return band(paper);
        return band(['955068','53816b','455c98','9051a2','ac652e','43889a'][i%6])+
          rectangle(5,12,118,7,gold)+rectangle(5,90,118,10,lemon);
      case 'storage_catalog':
        if(b.startsWith('drawer'))return front&&w===h?band(wood)+
          bevel(13,20,102,57,7,9,ink)+(key.endsWith('_filtered')?rectangle(26,28,76,33,lemon):'')+
          bevel(34,69,60,23,5,5,gold):band('534753');
        return i===0&&front?glaze('463e49'):grain(wood,side==='east'||side==='west');
      case 'scribes_table':case 'alteration_table':
        if(b==='quill')return band('ddd0af')+polygon([[1,117],[78,39],[121,0],[45,89]],'866338');
        if(b==='cap'||b==='quill_holder')return band();
        if(b==='inkpot')return band('37305a')+(top?prism(64,64,37,ink):'');
        if(b==='parchment')return band(paper)+[20,34,48,62,76].map((y,n)=>
          rectangle(18,y,n===4?43:89,3,'866246')).join('');
        if(b==='legs')return band(wood)+rectangle(0,78,128,11,gold);
        if(b==='platform')return band(iron);
        if(b!=='bb_main')return inlay();
        if(top&&broad)return grain(wood)+rectangle(8,0,81,128,'5e2c7d')+rectangle(9,0,4,128,gold)+
          rectangle(85,0,4,128,lemon)+spiral(48,65,35,49,1.73,6,lemon);
        return band(wood,14)+rectangle(0,11,128,10,gold);
      case 'starbuncle_plush':
        if(i===2)return band('673b26');
        if(i>=9&&i<13)return band('845123');
        if(i>=3&&i<=8)return band('7b8ec9');
        if(i===1&&front)return band('d69b38')+polygon([[0,78],[26,85],[68,98],[106,80],[128,78],
          [128,128],[0,128]],'f2d398')+[27,100].map(x=>bevel(x-9,31,18,36,7,3,ink)+
          bevel(x-6,37,7,8,3,1,'fff6b5')).join('');
        if(i===0&&side==='south')return band('db9d35')+spiral(64,64,57,55,2,6,'946224');
        return band(i===13?'87a2d5':i===0?'c4852f':'e2ab4b');
      case 'alakarkinos_hat':
        if(top&&i===0)return band('c8ad80')+bevel(17,17,94,94,8,10,'493126',-30)+bevel(28,28,72,72,6,4,ink);
        return i?band('826841')+rectangle(0,56,128,15,paper):band('ae9269');
      case 'arcane_core':case 'enchanting_apparatus':
        if(b==='gem')return gem(amethyst);
        if(b.startsWith('cap'))return top&&broad?cap():plinth();
        return band()+bevel(24,10,80,109,9,6,slate)+bevel(41,22,46,86,6,5,amethyst);
      case 'arcane_platform':return i===0&&top?cap():i<2?plinth():band();
      case 'arcane_pedestal':return i===0&&top?cap():i<4?plinth():i%3===2?filigree():band();
      case 'imbuement_chamber':return i===0?plinth('696270'):i===1||b==='cage'?band(iron):
        i<6?gem(amethyst):band();
      case 'alteration_apparatus':return b.startsWith('cap')?plinth('696270'):
        band(b==='ring_mid'?gold:'b77e32')+rectangle(1,40,126,16,'fff2ac');
      case 'source_condenser':return b==='master'?(i===0?pane():band(iron)):b==='gem'?gem(amethyst):band();
      case 'brazier_relay':
        if(i===0)return top?glaze(ink):band(slate);
        return band('573b66')+rectangle(0,38,128,21,amethyst)+
          (w>h?[5,96].map(x=>bevel(x,11,27,79,5,6,'bbb3f5')).join(''):'');
      case 'ritual_brazier':
        if(i===0)return top?glaze(ink):inlay();
        if(i===1)return filigree();
        if(i===2||i===10)return band(slate)+bevel(14,6,69,89,9,9,amethyst);
        if([4,5,12,13].includes(i))return band()+bevel(21,8,86,106,8,7,'a46270');
        return band();
      case 'agronomic_sourcelink':case 'alchemical_sourcelink':case 'fluid_sourcelink':
      case 'mycelial_sourcelink':case 'vitalic_sourcelink':case 'volcanic_sourcelink': {
        const [base,accent,posts]={
          agronomic_sourcelink:['503448','c886ca',[0,1,3,7,11,15]],
          alchemical_sourcelink:['523852','f7a3da',[0,1,3,6,9,12]],
          fluid_sourcelink:['3b2e51','a884f4',[0,1,2,4,5,7,9,12,13,15,18]],
          mycelial_sourcelink:['482846','b65fc5',[0,1,2,3,7,8,11,12,13,17,18,21,22]],
          vitalic_sourcelink:['3e2a46','cb82db',[1,2,3,5,6,8,9,11,12]],
          volcanic_sourcelink:['422943','e1a5ff',[0,1,3,4,7,8,11,12,15,16]]
        }[layout];
        if(layout==='vitalic_sourcelink'&&i===0)return gem(rose);
        if(layout==='vitalic_sourcelink'&&[2,5,6,8,11,12].includes(i))return band()+
          bevel(22,12,84,102,8,7,'8d5366')+bevel(27,16,74,96,9,7,lemon);
        if(layout==='volcanic_sourcelink'&&[3,4,7,8,11,12,15,16].includes(i))return band()+
          bevel(22,18,84,98,8,6,'945065');
        if(layout==='mycelial_sourcelink'&&i>=3&&i!==12&&i!==22)return band();
        if(!posts.includes(i))return band()+((i%2===0&&broad)?prism(64,64,30,accent):'');
        if(i<2)return broad?glaze(base,top)+
          (top&&layout==='mycelial_sourcelink'?prism(64,64,30,lemon):''):plinth(base);
        if(layout==='mycelial_sourcelink'&&[2,7,12,17].includes(i))return filigree();
        return band(base,23)+polygon([[35,4],[70,4],[64,49],[49,81],[52,39]],accent);
      }
      case 'drygmy_stone':return broad?ctx.use('rock')({color:'747982',depth:22,seed:18}):
        band(i>15?'477240':'6a7176',14);
      case 'magelight_torch':return i===0?gem('f3da9f'):band(i===2||i===6?'a1885c':gold);
      case 'sconce':case 'archwood_sconce':case 'sourcestone_sconce': {
        const c={sconce:gold,archwood_sconce:wood,polished_sourcestone_sconce:'63425e',sourcestone_sconce:slate};
        return i===0?glaze(c[key],front):band(c[key]);
      }
      case 'fluid_jar':case 'mob_jar':case 'source_jar/source_jar0':case 'potion_jar/potion_jar_0':
        if((i===1&&key!=='fluid_jar')||(i===2&&['fluid_jar','potion_jar'].includes(key))) {
          return pane();
        }
        if(i===0&&top)return band(iron)+socket(64,64,34,lemon,gold);
        if((key==='source_jar'||key==='potion_jar')&&i>=4&&w>h)return band()+
          bevel(8,10,112,80,5,8,'b88238')+bevel(11,15,105,68,5,6,lemon)+bevel(41,0,46,128,6,5,'d0cad1');
        if(key==='fluid_jar'&&i>=4)return band('596478');
        return band(i===0||i===3?'605667':i===2?'7f7155':gold);
      case 'wixie_cauldron_empty':
        if(i===0)return glaze('403447');
        if(i<=5)return band('3c3444')+(w>h?[21,49,77,104].map(x=>prism(x,51,17,'b33282')).join(''):'');
        return band('493a4b')+prism(60,55,22,rose);
      case 'item_detector':return i===0?plinth('665362'):pane();
      case 'potion_diffuser':return i===0?(top?bevel(0,0,128,128,0,16,gold)+bevel(18,18,92,92,8,10,ink):
        band()):glaze('7e748a',top)+rectangle(0,89,128,19,gold)+
        [28,64,100].map(x=>bevel(x-7,23,14,71,7,4,ink)).join('');
      case 'potion_melder':return i===1?glaze(slate,true):band(i<6?slate:gold);
      case 'potion_stirrer':return i?band():band(wood)+rectangle(7,0,19,128,'9d8e93');
      case 'planarium_dimension':
        if(i<5)return pane();
        if(i<9)return band(wood)+rectangle(0,78,128,10,gold);
        return i===17?plinth():i<13?band('79717a'):band(gold);
      default:throw Error('Unassigned surface '+layout);
    }
  });
  return fill(slate)+plates;
}
module.exports={device,model};
