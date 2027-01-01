const {atlas,neighbours,layouts}=require('./layouts.cjs');
const {growth,track,casing,bonds}=require('./world.cjs');
const {door,cabinet}=require('./furniture.cjs');
const {pair,profiles}=require('./uv.cjs');
const basic={color:'796147',trim:'514639',accent:'eacc87',depth:27,seed:23};
const entries=[];
function add(family,field,names,colors,params,fields,draw,custom=()=>({})) {
  names.forEach((name,index)=>{
    const p={...basic,...params,[field]:name,...custom(index)};
    if(colors) [p.color,p.trim,p.accent]=colors[index].split(' ').concat([p.trim,p.accent]).slice(0,3);
    entries.push({family,name,p,fields:[field,...fields.split(' ')],draw});
  });
}
const pattern=['111','101','110'];
add('Connected atlas','layout',['Create','Full','Vertical','Horizontal','Athena','Simple'],
  ['976640 68665b d5ccaa','698691 484f55 b7cbc9','514952 28242e a99d95','996634 523214 c59843',
    '837770 544942 e6cdae','54958c 27453c e9c066'],{width:12},
  'surface color trim accent width depth seed',p=>({tiles:atlas(p),view:neighbours(p,pattern)}),
  i=>({surface:['planks','smoke','plate','window','brick','plate'][i]}));
add('Continuous doors','style',['Manor','Barn','Gothic','Prison','Glazed','Lodge'],
  ['95734a 71634e','915334 483930','553a2a b78748','828783 b9bcb0','b58d58 53402b','54351f 312922'],
  {boards:5,flip:false},'color trim depth boards seed flip',p=>({tiles:door(p)}));
add('Growth','species',['Grain','Berries','Orchard','Crystal','Root','Flower'],
  ['a68a3f 584933 ffd05c','326036 34493f d01c2a','648239 56281c f7a72e','70488a 796647 a478dc',
    '588037 736139 ce5126','649239 745032 d783a2'],{stage:7,density:7},
  'stage color accent density seed depth',p=>({tiles:[[growth(p)]],sequence:()=>[
    Array.from({length:8},(_,stage)=>growth({...p,stage}))]}));
add('Cabinetry','style',['Twin','Drawers','File','Apothecary','Slatted','Cupboard'],
  ['78492d b89f70','ae8451 5e4940','57645e ac9361','63402b d19448','a95f3c 683022','675139 999278'],
  {open:false,rows:3,boards:4},'color trim depth seed boards rows open',p=>({tiles:[[cabinet(p)]],
    sequence:()=>[[cabinet({...p,open:false}),cabinet({...p,open:true})]]}));
add('Rail beds','style',['Straight','Curve','Powered','Detector','Activator','Freight'],
  ['57453b 99968d e7b444','57453b 99968d e7b444','5f4434 d89c35 f62b12','634b38 908981 d52c1d',
    '594636 8c8881 ef6a22','493832 6a7375 d48422'],{angle:0,gauge:70,ties:5,active:true},
  'color trim accent gauge ties depth angle active seed',p=>({tiles:[[track(p)]],
    sequence:()=>[[0,90],[270,180]].map(row=>row.map(angle=>track({...p,angle,style:'Curve'})))}));
add('Bond patterns','bond',['Running','Herring','Basket','Flemish','Stack','Ashlar'],
  ['98523e','ae7842','cc9a52','a3644c','688b81','817c77'],{wear:0.74,variation:31},
  'color grout depth wear variation wood seed',p=>({tiles:[[bonds(p)]]}),
  i=>({wood:i===1||i===2,grout:['bc9885','56341e','744825','ccb89e','344844','4a4546'][i]}));
add('Multiblock shells','port',['Inlet','Outlet','Vent','Gauge','Lamp','Switch'],
  ['616669 303338 50cdd2','616669 303338 ef8244','583e35 332622 d08e46','90724a 543d2d f1cc70',
    '326762 204440 7defd5','67634f 3b352c d6341a'],{width:15,active:true},
  'color trim accent depth width active',p=>({tiles:casing(p)}));
const lamps=['Infuser','Separator','Mixer','Planter','Observer','Console'];
function inspect(p) {
  return {tiles:[pair(p)],uv:profiles[p.profile]};
}
add('UV placement','profile',lamps,null,{color:'535454',trim:'a69777',fault:'Correct'},
  'color trim accent depth threshold',inspect,i=>({accent:['3dea84','4dd3ef','f7b549','8fc746','e53a26','ef8a4a'][i],
    threshold:12}));
add('State checks','fault',['Correct','Identical','Misplaced','Spill','Missing','Partial'],null,
  {color:'5a534b',trim:'af9767',accent:'4ae98a',threshold:12},'profile accent threshold',inspect,
  i=>({profile:['Infuser','Mixer','Separator','Planter','Console','Infuser'][i]}));
module.exports={entries,layouts,profiles};
