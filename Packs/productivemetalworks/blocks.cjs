// The mod supplies its own model, controller state and capacitor fill geometry.
const masonry=require('../../BlockGenerators/masonry.cjs');
const machinery=require('../../BlockGenerators/machinery.cjs');
const {compose,cell}=require('../../BlockGenerators/surface.cjs');
const {bevel,rectangle,move,group,shade}=require('../../BlockGenerators/core.cjs');
const {bolt,strap}=require('../../BlockGenerators/hardware.cjs');

const clays={
  black:'302c33',blue:'334988',brown:'715442',cyan:'68aaa5',gray:'686467',green:'455e43',
  light_blue:'57a2cb',light_gray:'a09b95',lime:'43924f',magenta:'a34891',orange:'954320',
  pink:'d794ab',purple:'532978',red:'732c29',white:'d9d6cb',yellow:'c1a441'
};

function bricks(dye) {
  const color=clays[dye];
  if(!color) throw Error('Unknown refractory clay '+dye);
  return masonry({rows:4,columns:2,color,mortar:shade(color,-42),edge:3.5,corner:4,
    joint:2,variation:13,depth:21,seed:37});
}

function capacitor(dye) {
  // RenderHelper centres a six-unit display from y=2 to y=14 on a 16-unit face.
  let body=bricks(dye)+bevel(30,5,68,118,7,5,'564c47',31)+bevel(35,11,58,106,3,5,'948779',-39);
  body+=rectangle(40,16,48,96,'271d21');
  for(let i=0;i<6;i++) body+=rectangle(40,18+16*i,48,12,'3c3032');
  for(const x of [35,93]) for(const y of [12,116]) body+=bolt(x,y,4,'baa483');
  return body;
}

function powerLevel() {
  // UVs start at the sprite origin. The renderer consumes the first 6 x 12 units, bottom up.
  let body=rectangle(0,0,128,128,'721718');
  for(let row=0;row<8;row++) body+=strap(-4,row*16,56,15,'ed4128',47,0.65)+
    rectangle(4,row*16+3,7,9,'ffae48');
  return body;
}

function controller(lit,frame=0) {
  const pulse=Math.round(24*Math.sin(frame*Math.PI/8));
  const face=machinery({machine:'smelter',mode:lit?'powered':'idle',color:'5d5958',
    trim:'aaa599',accent:shade('ed8729',pulse)});
  // The front layer covers only the central fitting. Expose the model's dyed backing.
  return move(20,22,group('scale(0.6875 0.65625)',compose({body:face,
    mask:'M0 10L10 0H118L128 10V118L118 128H10L0 118Z'})));
}

module.exports=function blocks(key) {
  const matched=/^block\/(.+)_(fire_bricks|foundry_capacitor_front)$/.exec(key);
  if(matched) return matched[2]==='fire_bricks'?bricks(matched[1]):capacitor(matched[1]);
  if(key==='block/power_level') return powerLevel();
  if(key==='block/foundry_controller_front_off') return controller(false);
  if(key==='block/foundry_controller_front_on') {
    const frames=Array.from({length:16},(_,index)=>cell(controller(true,index),0,index));
    return {body:frames.join(''),w:128,h:2048,mcmeta:{animation:{frametime:5}}};
  }
  return null;
};
