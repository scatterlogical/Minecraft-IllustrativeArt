const {polygon,shade,random,wrap,turn,facets,bevel}=require('./core.cjs');
const {fill,regular,compose,tau}=require('./surface.cjs');
const rock=require('./rock.cjs');
module.exports=function organic({tissue='bone',color='d5cdb8',accent='f5d6be',seed=76,
  density=4,depth=21,angle=0}={}) {
  const roll=random(seed);
  let body=fill(color);
  if(tissue==='bone') {
    for(const [w,tone] of [[55,-0.34],[41,0.37],[22,0.78]]) {
      const edge=sign=>Array.from({length:25},(_,j)=>{
        const a=j*tau/24;
        return [60+sign*w*(0.9-0.13*Math.cos(a))+3*Math.sin(a),j*128/24];
      });
      body+=polygon(edge(1).concat(edge(-1).reverse()),shade(color,tone*depth));
    }
  } else if(tissue==='marrow') {
    const cells=rock({color:shade(color,-depth*1.4),depth:-depth,seed,variation:19,rounded:0.31,gap:0.12,
      chipping:0,bevel:0.43,roughness:0.15,count:density*4,openPlanes:false});
    body+=bevel(0,0,128,128,0,6,color,depth)+bevel(10,10,108,108,8,5,color,-depth)+
      compose({body:cells,mask:'M18 15H110L113 19V109L109 113H19L15 109V19Z'});
  } else if(tissue==='shell') {
    body=rock({color,depth,seed,variation:20,rounded:0.12,bevel:0.33,gap:0.06,count:density*6,
      roughness:0.21,stretch:0.67,openPlanes:false,chipping:0.1});
    for(let i=0;i<density;i++) {
      const x=i*128/density;
      body+=wrap(x,0,polygon([[0,0],[6,0],[-1,39],[5,106],[6,128],[0,128],[-5,63]],accent,0.29),133);
    }
  } else if(tissue==='cap') {
    body+=polygon([[0,98],[98,0],[128,0],[0,128]],shade(color,depth),0.13)+
      polygon([[98,128],[128,98],[128,128]],shade(color,depth),0.13);
    for(let i=0;i<density;i++) {
      const phase=roll()*tau,r=(14+7*roll())*Math.sqrt(3/density);
      const p=regular(0,0,r,5,phase),q=regular(0,0,r*0.65,5,phase);
      body+=wrap(128*(i+0.45)/density,(24+55*i+roll()*10)%128,
        polygon(p.map(([x,y])=>[x+2,y+3]),shade(color,-depth),0.54)+
        polygon(p,shade(accent,-depth))+polygon(q,accent),45);
    }
  } else {
    const w=128/density;
    body=fill(shade(color,-depth*1.34));
    for(let j=0;j<density;j++) for(let i=0;i<density;i++) {
      const tone=shade(color,depth*(roll()-0.5));
      const scales=tissue==='scales';
      const scale=[[-0.44,-0.33],[-0.16,-0.43],[0.34,-0.39],[0.46,-0.17],[0.37,0.29],
        [0.06,0.34],[-0.05,0.52],[-0.33,0.34],[-0.45,0.1]].map(([x,y])=>[x*w,y*w]);
      const p=scales?scale:regular(0,0,w*(0.51+roll()*0.27),10,roll());
      const inset=f=>p.map(([x,y])=>[x*f-w*0.04,y*f-w*0.07]);
      let piece=facets(p,inset(0.71),tone,depth*0.61);
      if(scales) piece+=polygon(inset(0.56),shade(tone,depth*0.47));
      else piece+=polygon(regular(-w*0.15,-w*0.2,w*0.15,7),accent,0.46)+
        polygon(regular(w*0.2,w*0.24,w*0.09,6),accent,0.26);
      body+=wrap((i+0.5+(roll()-0.5)*0.12)*w,(j+0.5+(roll()-0.5)*0.11)*w,piece,w);
    }
  }
  return turn(angle,body);
};
