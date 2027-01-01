const {polygon,shade,turn,random,wrap,bevel,facets}=require('./core.cjs');
const {fill,compose,trim}=require('./surface.cjs');
const {outline}=require('./hardware.cjs');
const {carving,lit}=require('./ribbon.cjs');
const {material}=require('./layers.cjs');
module.exports=function magic({spell='sigil',color='3b333e',glow='5fddcd',depth=25,
  width=5,seed=31,power=0.72,angle=0,base='stone',irregularity=0.84}={}) {
  let body=material(base,color,seed);
  const {ribbon,ring,jitter}=carving(seed,irregularity);
  const line=(points,scale=1,options)=>lit(ribbon(points,width*scale,options),color,glow,depth,power);
  const gem=(x,y,r)=>facets(ring(x,y,r,5),ring(x-0.8,y-1,r*0.56,5),glow,depth,shade(glow,44*power));
  const roll=random(seed);
  if(spell==='sigil') {
    body+=trim({color,width:7,depth,chipping:0.48,seed})+line(ring(64,64,49,10),1,{closed:true});
    for(let i=0;i<5;i++) body+=turn(72*i,line([[65,46,0.04],[50,30],[63,18,1.2],
      [76,32,0.75],[66,37,0.11]]));
    body+=line(ring(64,64,18,5),0.85,{closed:true})+gem(64,64,8);
  } else if(spell==='rune') {
    body+=line([[58,118,0],[66,91,1.33],[62,61],[66,36,0.8],[60,12,1.2],[91,31],[94,44,0.8],
      [53,69],[36,91,1.14],[19,88,0]])+
      line([[27,29,0],[31,46,1.2],[68,64,0.85],[89,88],[109,93,0]])+
      line([[86,15,0],[106,31],[108,52,0]],0.74);
    for(let i=0;i<4;i++) body+=turn(90*i,gem(14,14,6));
  } else if(spell==='tendrils') {
    // Keep matching stations beyond the border and taper each offshoot to a point.
    body+=line([[37,34,0.89],[30,53],[13,69,0.7],[12,88],[17,107,0.78],[29,112,0.55],
      [29,101,0.4],[21,96,0]],0.88)+
      line([[-9,42],[7,42],[24,34,0.74],[39,33,1.29],[53,48],[55,68,0.73],[67,87,1.19],
        [83,90],[96,80,0.8],[102,59,1.36],[118,42],[137,42]],1,{edge:true})+
      line([[82,48,0.92],[101,34,0.8],[99,16],[84,12,0.49],[76,19,0.29],[84,23,0]],0.82)+
      line([[52,-9],[52,9],[62,24,0.75],[79,34],[84,48,1.21],[70,62],[49,65,0.78],
        [35,74,0.98],[32,92,1.2],[47,105],[52,118],[52,137]],1.02,{edge:true})+
      line([[91,86,0.63],[98,100],[114,109,0.42],[115,119,0]],0.66);
  } else if(spell==='sculk') {
    for(let i=0;i<28;i++) {
      const r=7+roll()*14,phase=roll()*5;
      const patch=polygon(ring(0,0,r,7,phase),shade(color,depth*0.5),0.59)+
        polygon(ring(-2,1,r*0.73,5,phase),glow,power*0.21)+
        polygon(ring(-1,0,r*0.4,5,phase),glow,power*(0.1+roll()*0.72))+
        polygon([[-r*0.4,0],[0,-r*0.27],[r*0.52,-r*0.48],[2,2]],glow,power*0.38);
      body+=wrap(roll()*128,roll()*128,patch,r*1.3+4);
    }
  } else if(spell==='altar') {
    for(let i=0;i<4;i++) body+=turn(i*90,line([[14,32,0.33],[38,20,1.2],[46,10],[56,11,0.64],
      [64,6],[70,13],[85,12,0.84],[90,21],[114,32,0.4]])+gem(64,21,5)+
      bevel(0,0,31,31,1,6,'81d9d5',depth)+polygon([[6,6],[25,6],[6,25]],'edffff')+
      polygon([[40,24],[68,35],[87,24],[64,40]],shade(color,depth),0.4));
  } else {
    const opening=ring(64,64,39,10);
    body+=trim({color,width:8,depth,seed})+facets(ring(64,64,55,12),ring(64,64,46,12),glow,-depth)+
      polygon(opening,shade(color,-depth*2));
    for(let i=0;i<8;i++) {
      const tip=[64+jitter()*11,35+jitter()*12];
      body+=turn(45*i,polygon([[54,19],[74,22],tip],glow)+
        polygon([[54,19],tip,[61,19]],shade(glow,depth))+polygon([[60,19],[67,9],[72,20]],shade(glow,-depth)));
    }
    body+=compose({body:fill(glow),opacity:power*0.21,mask:outline(opening)});
  }
  return turn(angle,body);
};
