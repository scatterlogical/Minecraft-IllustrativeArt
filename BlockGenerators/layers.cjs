const {compose,regular,trim,fill}=require('./surface.cjs');
const {polygon,turn,shade}=require('./core.cjs');
const rock=require('./rock.cjs');
const timber=require('./timber.cjs');
const panel=require('./panel.cjs');
const masonry=require('./masonry.cjs');
const ceramic=require('./ceramic.cjs');
const glass=require('./glass.cjs');
const fluid=require('./fluid.cjs');
const soil=require('./soil.cjs');
const ore=require('./ore.cjs');
function material(name,color,seed) {
  switch(name) {
    case 'stone':return rock({color,seed});
    case 'planks':return timber({color,seed});
    case 'iron':return panel({color,studs:2});
    case 'brick':return masonry({color,seed,columns:2,rows:4,edge:3});
    case 'glaze':return ceramic({color,seed,pattern:'knot',glaze:shade(color,54)});
    case 'glass':return glass({color,glazing:'stained',opacity:0.42,shine:0.16});
    case 'lava':return fluid({color,seed});
    case 'earth':return soil({color,seed});
    case 'vein':return ore({color,seed,host:''});
    case 'empty':return '';
    default:return fill(color);
  }
}
function layers({base='brick',overlay='lava',color='716760',accent='f57b20',seed=23,
  shape='arch',reverse=false,opacity=1,angle=0,inset=18}={}) {
  const w=128-2*inset;
  const masks={
    arch:'M0 128V48Q64 -35 128 48V128Z',
    gem:'M'+regular(64,64,64,5).map(p=>p.join(' ')).join('L')+'Z',
    sash:'M0 0H128L0 128Z M128 128H60L128 60Z',
    vent:'M8 10H29V118H8Z M53 10H75V118H53Z M99 10H120V118H99Z',
    face:'M0 14L14 0H114L128 14V114L114 128H14L0 114Z'
  };
  const mask=masks[shape]?.replace(/(-?\d+\.?\d*)/g,n=>Number(n)*w/128+inset);
  return compose(material(base,color,seed),{body:turn(angle,material(overlay,accent,seed)),opacity,mask,reverse});
}
module.exports=layers;
module.exports.material=material;
