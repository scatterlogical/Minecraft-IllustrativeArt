const {shade,turn,polygon,random,wrap}=require('./core.cjs');
const {regular,compose,trim}=require('./surface.cjs');
const {material}=require('./layers.cjs');
const masonry=require('./masonry.cjs');
module.exports=function weathering({wear='patina',color='b96743',stain='507c59',seed=45,depth=29,
  amount=0.57,base='iron',angle=0}={}) {
  const joints=base==='brick';
  const options={color,seed,depth,joint:3,rows:2,columns:1,corner:7,edge:6};
  const host=joints?masonry(options):material(base,color,seed);
  if(amount===0) return turn(angle,host);
  if(joints&&(wear==='moss'||wear==='fracture')) {
    const moss=wear==='moss';
    const affected=masonry({...options,weather:moss?amount:0,cracks:moss?0:1,
      mortar:moss?shade(stain,-depth):stain});
    const tinted=affected.replaceAll('#50633a','#'+stain).replaceAll('#536643','#'+shade(stain,-5))
      .replaceAll('#475d30','#'+shade(stain,-11));
    return turn(angle,compose(host,{body:tinted,opacity:Math.sqrt(amount)}));
  }
  const roll=random(seed);
  let layer='';
  if(wear==='moss'||wear==='soot'||wear==='grime') {
    const soot=wear==='soot';
    if(soot) for(let i=0;i<3;i++) {
      const h=amount*(91-26*i);
      layer+=polygon([[0,0],[128,0],[128,h],[101,h*0.77],[73,h*0.94],[41,h*0.76],[0,h]],stain,0.36);
    }
    const edges=soot?[true,false,false,false]:[true,true,true,true];
    layer+=trim({color:stain,width:4+amount*9,depth:depth*0.4,recess:true,seed,edges});
    for(let i=0;i<(soot?1:4);i++) for(let j=0;j<7;j++) {
      const x=8+roll()*112,w=5+roll()*14,h=amount*(12+roll()*(soot?67:37));
      layer+=turn(i*90,polygon([[x-w,3],[x+w,4],[x+w*0.4,h*0.46],[x+2,h],[x-4,h*0.39]],
        shade(stain,(roll()-0.5)*depth),0.68));
    }
  } else if(wear==='fracture') {
    for(let i=0;i<3;i++) {
      const x=26+roll()*66,h=amount*119;
      const crack=[[x,0],[x+11,h*0.4],[x-9,h*0.6],[x+15,h],[x-15,h*0.6],[x+6,h*0.39],[x-4,0]];
      layer+=turn(90*i,polygon(crack.map(([u,v])=>[u+4,v]),shade(color,depth))+
        polygon(crack,stain));
    }
  } else {
    const rust=wear==='rust';
    const coating=material(base,stain,seed);
    layer+=compose({body:coating,opacity:amount});
    for(let i=0;i<15;i++) {
      const x=i<4?(i%2?119:9):roll()*128,y=i<4?(i<2?9:119):roll()*128;
      const r=(rust?10:15)*(0.38+amount)*(0.6+roll());
      const points=regular(0,0,r,7,roll()*5).map(([u,v],j)=>[u*(j%2?1.3:0.7),v*(j%3?0.64:1.2)-u*0.44]);
      let patch=polygon(points,shade(stain,(roll()-0.5)*depth),0.42);
      if(rust) patch+=polygon([[0,0],[8,-2],[1,r*1.7],[-2,7]],shade(stain,-depth),0.65);
      layer+=wrap(x,y,patch,3*r);
    }
  }
  return turn(angle,compose(host,{body:layer,opacity:Math.min(1,amount*1.4)}));
};
