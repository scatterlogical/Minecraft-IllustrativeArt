'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const source=require('./model-inputs.json');
const wood=require('./wood.json');
const foliage=require('./foliage.json');
const blossom=require('./blossoms.json');
const palette=require('./orchard-colors.json');
const {glazing,opacity}=require('./openings.json');
const regions=require('./fruit-uv.json');
const seedOf=text=>[...text].reduce((n,c)=>(Math.imul(31,n)+c.charCodeAt(0))>>>0,47);

function tone(key,i) {
  return Array.isArray(palette[key])?palette[key][i]:palette[key];
}

function windowed(ctx,key,drawing) {
  const {compose}=ctx.use('surface');
  const {rectangle,polygon}=ctx.use('core');
  if(glazing[key]) {
    const [a,x,y,u,v,n,m,shape]=glazing[key];
    const hatch=key.startsWith('trapdoor');
    const left=Math.min(81,Math.max(hatch?11:21,x*8));
    const top=Math.min(81,Math.max(hatch?18:14,y*8));
    const right=Math.max(left+12,Math.min(hatch?117:105,u*8));
    const bottom=Math.max(top+12,Math.min(hatch?110:114,v*8));
    const cols=Math.min(n,Math.max(1,Math.floor((right-left)/15)));
    const rows=Math.min(m,Math.max(1,Math.floor((bottom-top)/15)));
    const w=(right-left+6)/cols-6,h=(bottom-top+6)/rows-6;
    const hue=wood[key.split('/')[1].replace(/_(bottom|top)$/,'')];
    const {bevel,move}=ctx.use('core');
    let mask='';
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++) {
      const dx=left+i*(w+6),dy=top+j*(h+6);
      const arch=shape==='arch'&&!j?Math.min(h*0.35,w*0.44):1.6;
      drawing+=move(dx,dy,bevel(-3,-3,w+6,h+6,2,2,hue,-27));
      const apex='l'+(w*0.21)+' -'+(arch*0.67)+' L'+(dx+w*0.55)+' '+dy+
        ' L'+(dx+w*0.84)+' '+(dy+arch*0.4)+' L'+(dx+w)+' '+(dy+arch);
      mask+='M'+dx+' '+(dy+arch)+apex+'V'+(dy+h)+'H'+dx+'Z';
    }
    const glass=rectangle(0,0,128,128,'9ad0d9',a/255)+
      polygon([[0,75],[78,0],[101,0],[0,99]],'f6fafa',0.26)+
      polygon([[74,128],[128,73],[128,86],[86,128]],'deffff',0.36);
    drawing=compose({body:drawing,mask,reverse:true})+(a?compose({body:glass,mask}):'');
  }
  return opacity[key]<255?compose({body:drawing,opacity:opacity[key]/255}):drawing;
}

function timber(ctx,key,i) {
  const [part,slug]=key.split('/');
  const {shade,rectangle,bevel,polygon}=ctx.use('core');
  const species=slug.replace(/_(top|bottom)$/,'');
  const seed=seedOf(species);
  const animated=source.motion?.[key];
  const paired='door/'+species+'_bottom';
  const sync=part==='door'&&animated&&source.motion[paired].count===animated.count;
  const color=animated?tone(sync?paired:key,i):wood[species];
  const trim='70554a';
  if(part==='door') {
    const open=glazing['door/'+species+'_top']||glazing['door/'+species+'_bottom'];
    const style=open?'Manor':['Manor','Barn','Lodge'][seed%3];
    const panels=ctx.use('extension/furniture').door({
      color,seed,trim,boards:4,depth:21,style,handleX:open?116:99
    });
    return rectangle(0,0,128,128,color)+panels[slug.endsWith('_top')?0:1][0];
  }
  if(part==='trapdoor') {
    const {bolt}=ctx.use('hardware');
    const deck=ctx.tile('oak',{color,seed,angle:90,boards:4,grain:1});
    let body=deck+ctx.use('surface').trim({color,width:8,seed});
    for(const y of [3,111]) {
      body+=bevel(0,y,128,14,2,3,shade(color,-13));
      for(const x of [10,118])body+=bolt(x,y+7,4,trim);
    }
    if(!glazing[key])body+=polygon([[6,108],[98,18],[119,18],[28,109]],shade(color,12));
    return body;
  }
  const endgrain=part==='log_top'||slug.endsWith('_top')&&part==='stripped';
  const bark=part==='log'||part==='stripped'&&!endgrain;
  const base=part==='log'&&!animated?tone(key,i):color;
  const layer=ctx.tile(species==='spruce'?'spruce':'oak',{seed,color:base,bark,endgrain,
    angle:bark?90:0,boards:bark?7:3,depth:part==='stripped'?11:22,knot:!bark&&seed%3===0,grain:2});
  return rectangle(0,0,128,128,base)+layer;
}

function canopy(ctx,key,i) {
  const species=key.split('/')[1];
  // The translucent leaf cube is also the complete resin face for the puddle and eight growth stages.
  if(species==='brown_amber') {
    return ctx.use('fluid')({seed:37,color:'792c00',glow:'b65719',bands:4,bend:0.48,bubbles:15,depth:12});
  }
  const open=/^(ash|beliy_naliv_apple|brazilwood|red_delicious_apple|sand_pear|zebrano)$/.test(species);
  const seed=open?species.length*89+species.charCodeAt(0):seedOf(species);
  const form=open?(species.includes('apple')?'broad':'oak'):
    /fir|pine|redwood|cypress|larch|spruce/.test(species)?'spear':
    /maple|sycamore/.test(species)?'maple':['oak','broad','star'][seed%3];
  const color=foliage[species]||ctx.use('core').shade(tone(key,i),14);
  return ctx.use('foliage')({seed,color,form,density:open?4:5,size:open?0.82:form==='spear'?0.99:0.88,
    variation:open?40:47});
}

function magic(ctx,key,body,i,t) {
  if(!source.motion?.[key])return body;
  const {polygon,wrap,shade}=ctx.use('core');
  const light=shade(tone(key,i),85);
  const ghost=/foggy|rippling|water_wonder/.test(key);
  const hot=/black_ember|firecracker|flickering/.test(key);
  const leaves=key.startsWith('leaves/');
  if(ghost&&!leaves) {
    return body+ctx.use('surface').compose({body:ctx.use('surface').ripples(light,43,4,0.5,t*6.283),opacity:0.18});
  }
  for(let k=0;k<(leaves?6:3);k++) {
    const x=(k*53+24+5*Math.sin(6.283*t))%128,y=(128+k*31+121-t*128)%128;
    const lit=hot?'ffad43':light;
    body+=wrap(x,y,turnAbout(k,polygon([[0,-8],[2,-2],[6,0],[1,2],[-1,8],[-2,2],[-6,0],[-2,-2]],
      lit,0.68+0.28*Math.cos(t*6.283+k))),11);
  }
  return body;
  function turnAbout(k,shape) {
    return '<g transform="rotate('+(k*27+t*90)+')">'+shape+'</g>';
  }
}

function crate(ctx,species,side) {
  const {shade,bevel,rectangle}=ctx.use('core');
  const {bolt}=ctx.use('hardware');
  const color=wood[species];
  if(side==='bottom')return ctx.tile('oak',{color,seed:seedOf(species),boards:4});
  let body='';
  for(const x of [0,116])body+=bevel(x,0,12,128,1,2,shade(color,-13));
  for(const y of side==='side'?[0,35,71,107]:[0,107]) {
    body+=rectangle(0,y,128,21,shade(color,-27))+bevel(0,y,128,19,1,3,color);
    for(const x of [6,122])body+=bolt(x,y+9,3,'8a7864');
  }
  return body;
}

function showcase(ctx,top,t) {
  const {bevel,rectangle,polygon}=ctx.use('core');
  let body=top?'':rectangle(0,0,128,128,'709eaa',0.16)+
    polygon([[0,104],[96,0],[120,0],[0,125]],'dffaff',0.22);
  for(const y of [0,117])body+=bevel(0,y,128,11,1,3,'52bcb9');
  if(top)for(const x of [0,117])body+=bevel(x,8,11,112,1,3,'74e4de');
  if(top) {
    const {turn}=ctx.use('core');
    for(let i=0;i<4;i++)body+=turn(i*90,rectangle(11+84*t,1,21,8,'dbffff',0.83));
  } else {
    for(let i=0;i<4;i++)body+=rectangle(0,12+25*(i+1-t),128,4,'7deeed',0.63);
  }
  return body;
}

module.exports=collection(source,face=>{
  for(const key of source.keys) {
    const [kind,name,part]=key.split('/');
    const seed=seedOf(name||kind);
    if(['door','trapdoor','planks','log','log_top','stripped','leaves'].includes(kind)) {
      const alpha=opacity[key]<255||glazing[key]?.[0]?'translucent':
        glazing[key]||kind==='leaves'?'cutout':'opaque';
      face(key,alpha,(ctx,i,t)=>{
        const art=kind==='leaves'?canopy(ctx,key,i):timber(ctx,key,i);
        return windowed(ctx,key,magic(ctx,key,art,i,t));
      },key==='leaves/brown_amber'?{repeat:['x','y']}:{});
    } else if(kind==='crate') {
      if(part)face(key,part==='bottom'?'opaque':'cutout',ctx=>crate(ctx,name,part));
      else face(key,'opaque',(ctx,i,t)=>magic(ctx,key,
        ctx.use('composition/orchard').bin(name,tone(key,i),seed),i,t));
    } else if(kind==='fruit') {
      if(part.startsWith('stage_')) {
        const age=Number(part.slice(-1));
        face(key,'cutout',ctx=>ctx.use('composition/orchard').harvest(name,seed,age,blossom[name][age]));
      } else {
        const type=/banana|plantain/.test(name)?'bunch':/jackfruit|breadfruit|pandanus/.test(name)?'rind':'pod';
        const unused=['baobab_mid','coconut_fruit_teen','pandanus'].includes(part);
        const uv=unused?{fruit:[[0,0,16,16]]}:regions[key];
        if(!uv)throw Error('Unresolved fruit model '+key);
        face(key,source.masks[key]?'cutout':'opaque',ctx=>ctx.use('composition/pods').atlas(uv,type,palette[key],seed));
      }
    } else if(kind==='sapling'&&name!=='coconut') {
      const species=name.slice(0,name.lastIndexOf('_'));
      face(key,'cutout',ctx=>ctx.use('composition/orchard').sapling(species,name.split('_').at(-1),seedOf(species)));
    } else if(key==='coconut_sprout') {
      face(key,'cutout',ctx=>{
        const {leaf}=ctx.use('composition/grove');
        const {move}=ctx.use('core');
        const boxes={fruit:[[0,0,6,6],[0,10,6,16],[6,10,12,16]]};
        const skin=ctx.use('composition/pods').atlas(boxes,'pod','755135',seed);
        const husk=ctx.use('surface').compose({body:skin,mask:'M0 0H48V48H0Z M0 80H96V128H0Z'});
        const sprout=[-46,0,35].map(angle=>leaf(0,0,'689335',angle,1.1)).join('');
        const tuft=ctx.use('surface').compose({body:move(72,61,sprout),mask:'M48 0H96V64H48Z'});
        return husk+tuft;
      });
    } else if(key==='sapling/coconut') {
      face(key,'cutout',ctx=>{
        const {leaf}=ctx.use('composition/grove');
        const husk=ctx.use('composition/orchard').produce('coconut','7a5231',63,98,2.2,50);
        return husk+[-65,-27,15,55].map(a=>leaf(61,81,'699633',a,1.73)).join('');
      });
    } else if(key==='bookshelf') {
      face(key,'cutout',ctx=>ctx.use('surface').compose({body:ctx.use('composition/grove').shelf('a86c42',54),
        mask:'M0 5H128V53H0Z M0 68H128V117H0Z'}));
    } else if(kind==='time_traveller_display') {
      face(key,name==='top'?'cutout':'translucent',(ctx,i,t)=>showcase(ctx,name==='top',t));
    } else throw Error('Missing Productive Trees design '+key);
  }
});

// The soul sign has open slats, paired eye sockets and matching cutouts in the upper rail.
function soulOpenings() {
  const rect=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
  let holes='';
  for(const x of [0,16]) {
    for(const [y,h] of [[14,2],[18,1],[23,1]]) {
      holes+=rect(x,y,5,h)+rect(x+11,y,5,h);
      if(y!==18)holes+=rect(x+6,y,1,h)+rect(x+9,y,1,h);
    }
    holes+=rect(x+6,17,4,2)+rect(x+7,19,2,1)+rect(x+8,1,2,1)+rect(x+8,3,1,1);
  }
  for(const [x,w] of [[4,1],[8,2],[11,5],[18,3],[24,2],[27,5],[34,2]])holes+=rect(x,2,w,1);
  return holes;
}

function signMaterial(ctx,species,hanging) {
  const {ripples}=ctx.use('surface');
  switch(species) {
    case 'soul_tree':return {color:'dddce2',cutout:hanging?soulOpenings():''};
    case 'brown_amber':return {opacity:hanging?230:179,postOpacity:hanging?230:252,
      surface:color=>ctx.use('rock')({color,depth:15,variation:9,seed:43,stretch:.79,count:12})};
    case 'slimy_delight':return {opacity:179,surface:color=>ctx.use('fluid')({
      color,seed:35,glow:'c6ed7b',bubbles:6,bands:3,bend:.6,depth:12})};
    case 'foggy_blast':return {opacity:179,postOpacity:hanging?179:204,color:'a3adb4',
      surface:color=>ripples(color,8,3,.78,0,0)};
    case 'water_wonder':return {opacity:128,color:'698da1',surface:color=>ripples(color,12,3,.75,.24,0)};
    default:return {};
  }
}

// Both renderer families share the species seed and wood palette with the corresponding planks.
for(const key of Object.keys(require('./placed-textures.json'))) {
  const species=key.split('/').at(-1);
  const color=wood[species];
  if(!color)throw Error('Missing board colour for '+species);
  const hanging=key.includes('/hanging/');
  const translucent=['brown_amber','foggy_blast','slimy_delight','water_wonder'].includes(species);
  module.exports.push({key,composition:true,alpha:translucent?'translucent':'cutout',draw(ctx) {
    const options=signMaterial(ctx,species,hanging);
    const post=ctx.use('core').shade(options.color||color,-21);
    return ctx.use('composition/signboard')({color,post,seed:seedOf(species),hanging,...options});
  }});
}
