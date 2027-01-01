'use strict';
const {dyes}=require('../../BlockGenerators/pilot/drapery.cjs');
const entries=[];
function add(key,alpha,draw,checks={}) {
  entries.push({key:'block/'+key,alpha,draw,...checks});
}

function glass({use},color,part) {
  const {turn,polygon,rectangle,shade}=use('core');
  const {compose}=use('surface');
  if(part==='pane_top')return rectangle(56,0,16,128,color,108/255);
  // Inner and outer corner models are independent translucent faces.
  let body=use('glass')({color,glazing:'stained',opacity:1,shine:0.19});
  if(part==='out'||part==='in') {
    for(let i=0;i<4;i++)body+=turn(i*90,polygon([[0,0],[41,0],[29,6],[6,30],[0,41]],
      shade(color,part==='in'?-23:33)));
  }
  if(part==='rot')body=turn(90,body);
  const mask='M8 8H120V120H8Z';
  return compose({body,mask,opacity:110/255},{body,mask,reverse:true,opacity:130/255});
}

function shingles({use},color) {
  const {shade,polygon,move,random}=use('core');
  const c=use('pilot/upholstery').tint(color,0.48);
  const roll=random(97);
  let body=use('surface').fill(shade(c,-26));
  let overlap='';
  // A course laps over the fasteners on the row below. Alternate rows end in two half shingles.
  for(let y=3;y>=0;y--) {
    const step=(y+4)%4;
    for(let x=0;x<3;x++) {
      const tone=shade(c,6-roll()*12);
      const point=17+roll()*7;
      const shingle=polygon([[0,0],[42.7,0],[42,30],[37,38],[point,42],[5,38],[0,34]],shade(tone,-21))+
        polygon([[1,0],[42,0],[41,29],[35,34],[point,38],[6,35],[1,30]],tone)+
        polygon([[2,0],[9,0],[6,22],[18,34],[7,34],[1,29]],shade(tone,17))+
        polygon([[35,4],[36,19],[28,25],[40,21],[40,30],[34,34]],shade(tone,-12));
      const left=128*(x-step%2*0.5)/3;
      if(step===3) {
        overlap+=move(left,-32,shingle);
        if(left<0)overlap+=move(left+128,-32,shingle);
      }
      body+=move(left,step*32,shingle);
      if(left<0)body+=move(left+128,step*32,shingle);
    }
  }
  return body+overlap;
}

function glazed({use},color,part) {
  const {shade,turn,polygon}=use('core');
  const glaze=shade(color,37);
  const body=use('ceramic')({color,glaze,depth:14,pattern:part==='centered'?'petal':'star'});
  if(part==='centered'||part==='pillar_top')return body;
  let side=use('cut')({finish:'pillar',color,bands:4,depth:12});
  for(const angle of [0,180])side+=turn(angle,polygon([[18,0],[34,0],[65,32],[94,0],
    [110,0],[65,47]],glaze));
  return part==='pillar_side'?turn(90,side):side;
}

const partial=new Set(['aquamarine','bubblegum','cherenkov','fluorescent','lavender','maroon','mint','peach',
  'persimmon']);
for(const [dye,color] of Object.entries(dyes)) {
  const fabric=(method,...args)=>({use})=>use('pilot/upholstery')[method](color,...args);
  const decor=(method,...args)=>({use})=>use('pilot/ornaments')[method](color,...args);
  const furniture='another_furniture/';
  const variants=['closed_bottom','closed_top','middle','open_bottom','open_top'];
  for(const part of variants)add(furniture+'curtain/'+dye+'_'+part,part==='closed_top'?'opaque':'cutout',
    ({use})=>use('pilot/drapery').hanging(color,part));
  for(const part of ['side','top']) {
    add(furniture+'lamp/'+dye+'_'+part,'cutout',fabric('lamp',part));
    add(furniture+'stool/'+dye+'_'+part,part==='top'?'opaque':'cutout',fabric('stool',part));
    add('furnish/paper/'+dye+'_paper_lamp_'+part,'cutout',decor('paper',part==='top'));
    add('create/seat/'+part+'_'+dye,part==='top'?'opaque':'cutout',fabric('seat',part==='side'));
  }
  add(furniture+'tall_stool/'+dye+'_top','cutout',fabric('stool','tall'));
  const pieces=['back','seat_back','seat_back_1','seat_back_2','seat_corner','seat_edge','seat_front',
    'seat_inner','seat_middle','seat_side','seat_single'];
  for(const part of pieces)add(furniture+'sofa/'+dye+'_'+part,
    part.includes('back')||part==='seat_side'?'cutout':'opaque',fabric('sofa',part));

  for(const part of ['bottom','middle','top','top_end']) {
    add('bumblezone/string_curtain/'+dye+'_'+part,'cutout',decor('strands',part));
  }
  const candle='bumblezone/super_candle/candle_';
  add(candle+dye,'cutout',decor('candle',false));
  add(candle+'lit_'+dye,'cutout',decor('candle',true),{maskLike:'block/'+candle+dye,distinct:['block/'+candle+dye]});
  add('ceramics/porcelain/'+dye,'opaque',({use})=>use('ceramic')({color,depth:8,pattern:'clay'}));
  add('create/sail/canvas_'+dye,'opaque',fabric('sail'));
  add('elevatorid/elevator/'+dye,'opaque',({use})=>{
    const {shade,polygon,turn}=use('core');
    const body=use('textile')({color,depth:7})+use('surface').trim({color,width:10,depth:19});
    const chevron=polygon([[31,47],[63,25],[97,47],[88,48],[63,35],[42,49]],shade(color,23));
    return body+chevron+turn(180,chevron);
  });
  for(const part of ['front','sides','top'])add('furnish/amphora/'+dye+'_amphora_'+part,'cutout',decor('amphora',part));
  const panels=['closed','closed_bottom'];
  for(const s of ['left','right'])for(const part of ['bottom','compact','middle','top'])panels.push('open_'+s+'_'+part);
  for(const part of panels)add('furnish/curtain/'+dye+'_curtain_'+part,part==='closed'?'opaque':'cutout',
    ({use})=>use('pilot/drapery').furnish(color,part));
  add('furnish/plate/'+dye+'_plate_top','cutout',decor('plate'));
  add('handcrafted/cushion/'+dye+'_cushion','cutout',fabric('pillow'));
  for(const part of ['bottom','side','top']) {
    add('productivebees/petrified_honey/'+dye+'_'+part,'translucent',decor('honey',part));
  }
  add('quark/framed_glass/'+dye,'translucent',({use})=>{
    const {tint}=use('pilot/upholstery');
    return use('glass')({color,trim:tint(color,0.74),glazing:'leaded',width:5,opacity:0.53,shine:0.13});
  });
  add('quark/shingles/'+dye,'opaque',context=>shingles(context,color));
  add('regions_unexplored/'+dye+'_painted_planks','opaque',({use,tile})=>tile('oak',{
    color:use('pilot/upholstery').tint(color,0.71),boards:4,depth:17,grain:2,seed:15
  }));
  add('sleep_tight/hammocks/'+dye,'opaque',fabric('hammock'));
  for(const part of ['bottom','closed','front','open','top']) {
    add('suppsquared/sacks/'+dye+'_sack_'+part,'cutout',decor('sack',part));
  }
  if(!partial.has(dye))continue;
  for(const part of ['centered','pillar','pillar_side','pillar_top']) {
    const suffix=part==='centered'?'centered_glazed_terracotta':'glazed_terracotta_'+part;
    add('glazedresymmetry/'+dye+'_'+suffix,'opaque',context=>glazed(context,color,part));
  }
  for(const part of ['','in','out','pane_top','rot']) {
    add('oreganized/'+dye+'_crystal_glass'+(part?'_'+part:''),'translucent',context=>glass(context,color,part));
  }
  for(const part of ['bottom','inside','side','top','trapped']) {
    add('supplementaries/presents/present_'+part+'_'+dye,'cutout',decor('present',part));
  }
}
module.exports=entries;
