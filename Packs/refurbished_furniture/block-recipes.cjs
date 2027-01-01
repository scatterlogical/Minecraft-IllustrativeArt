'use strict';
const kit=require('./atlas.cjs');
const furniture=require('./joinery.cjs');
const fixtures=require('./ceramics.cjs');
const soft=require('./upholstery.cjs');
const electrical=require('./electronics.cjs');
const overlays=['misc/electricity_nodes','misc/powerable_area','misc/unpowerable_area'];
const keys=require('../../Backlog/wave3b.json').refurbished_furniture.filter(k=>
  k.startsWith('block/')||overlays.includes(k));
const woods={oak:'806037',dark_oak:'463525',spruce:'594027',acacia:'b45f3f',birch:'c5a975',jungle:'955d3c',
  mangrove:'773339',cherry:'eaa6a0',warped:'22756e',crimson:'71354a'};
const paints={white:'e8e3de',orange:'db7631',magenta:'c457b2',light_blue:'57a7d5',yellow:'e6ba37',
  lime:'84bf40',pink:'da859f',gray:'514e55',light_gray:'97938e',cyan:'27848c',purple:'79469d',
  blue:'384d9d',brown:'79523b',green:'5a7834',red:'ae3530',black:'322f38'};
const cases={light:'b8bacc',dark:'393840',plastic:'807e7a'};
const finishes={...woods,...paints,...cases};
const prefixes=Object.keys(finishes).sort((a,b)=>b.length-a.length);
function draw({use},key) {
  if(overlays.includes(key))return electrical(kit(use,key.slice(5)));
  const name=key.slice(6);
  const finish=prefixes.find(color=>name.startsWith(color+'_'));
  const part=finish?name.slice(1+finish.length):name;
  const tools=kit(use,part,finishes[finish],!!woods[finish]);
  if(part==='particle') {
    if(woods[finish])return use('timber')({color:woods[finish],boards:2});
    if(cases[finish])return tools.pack(16,16,tools.metal(0,0,16,16,cases[finish])+
      tools.vents(2,3,12,10,5,cases[finish]));
    return use('textile')({color:paints[finish],depth:13});
  }
  for(const paint of [electrical,furniture,fixtures,soft]) {
    const art=paint(tools);
    if(art)return art;
  }
  throw Error('Missing Refurbished Furniture design '+key);
}
module.exports=keys.map(key=>({key,composition:true,draw,
  alpha:key.endsWith('_particle')||key==='misc/electricity_nodes'?'opaque':'cutout'}));
