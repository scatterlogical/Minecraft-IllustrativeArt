const {random,shade,polygon,wrap,group}=require('./core.cjs');
const forms={
  broad:[[0,-25],[10,-14],[13,-4],[10,6],[0,12],[-10,5],[-12,-7],[-9,-15]],
  oak:[[0,-25],[7,-21],[7,-15],[13,-16],[15,-9],[11,-4],[16,-4],[13,5],[5,7],[0,13],
    [-6,8],[-13,7],[-16,0],[-11,-5],[-15,-9],[-13,-16],[-6,-14],[-7,-21]],
  spear:[[0,-32],[7,-8],[6,4],[0,13],[-7,2],[-7,-7]],
  star:[[0,-25],[4,-6],[22,-11],[6,0],[17,19],[0,5],[-17,18],[-6,0],[-22,-11],[-4,-6]],
  maple:[[0,-28],[5,-16],[10,-20],[8,-7],[19,-13],[17,-5],[24,-3],[10,5],[14,11],
    [1,8],[0,16],[-2,8],[-14,11],[-10,5],[-24,-3],[-17,-5],[-19,-13],[-8,-7],[-10,-20],[-5,-16]]
};
module.exports=function foliage({seed=72,form='oak',color='92958a',size=1,density=7,
  spread=360,angle=0,variation=60,vein=true,bend=0.82}={}) {
  const roll=random(seed);
  const shapeRoll=random(seed+317);
  let body='';
  for(let layer=0;layer<2;layer++) for(let i=0;i<density*density;i++) {
    const x=(i%density+roll())*128/density;
    const y=(Math.floor(i/density)+roll())*128/density;
    const base=shade(color,(roll()-0.5)*variation+(layer?12:-44));
    const scaled=(0.65+roll()*0.49)*size;
    const lean=(shapeRoll()-0.5)*bend*0.42;
    const shape=forms[form].map(([u,v])=>[u*(1+bend*(shapeRoll()-0.5)*0.3)+lean*v,v]);
    const relief=shape.map(([u,v])=>[u*0.89,v*0.9-0.6]);
    let leaf=polygon(shape,shade(base,-55))+polygon(relief,base);
    leaf+=polygon([[0,shape[0][1]*0.91],...relief.slice(1,Math.floor(shape.length/2)+1),
      [lean*4,4],[-2-lean*5,-5]],shade(base,-26));
    if(vein) leaf+=polygon([[0,11],[-1.4,-3],[-19*lean,-19],[1,-4]],shade(base,34));
    body+=wrap(x,y,group('rotate('+(angle+(roll()-0.5)*spread)+') scale('+scaled+')',leaf),scaled*40+1);
  }
  return body;
};
