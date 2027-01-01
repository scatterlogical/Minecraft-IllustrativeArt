const {turn,shade,bevel,polygon,facets}=require('./core.cjs');
const {fill,trim}=require('./surface.cjs');
const {carving,carved}=require('./ribbon.cjs');
module.exports=function relief({motif='quartz',color='e7e3d9',depth=21,width=7,recess=true,
  angle=0,seed=19,irregularity=0.79}={}) {
  const {ribbon,ring,jitter}=carving(seed,irregularity);
  const cut=recess?-depth:depth;
  const lip=(path,scale=1,options)=>carved(ribbon(path,width*1.6*scale,options),color,cut);
  const loop=(path,scale)=>lip(path,scale,{closed:true});
  let body=fill(color);
  if(motif==='quartz') {
    for(let i=0;i<2;i++) body+=turn(i*180,
      lip([[-8,24],[6,24],[32,36],[43,38,1.3],[53,64,0.55],[37,88],[6,104],[-8,104]],1,{edge:true})+
      lip([[0,64,0.12],[26,58,0.8],[33,70],[21,82,0.6],[9,77,0]])+
      lip([[29,-5,0],[43,12],[64,21,0.7],[82,13],[98,-4,0]]));
    body+=loop([[64,18],[84,38,0.74],[65,65],[44,39,0.82]])+
      loop([[65,63],[85,91],[63,108,0.84],[42,90,0.71]]);
  } else if(motif==='stone') {
    body+=bevel(0,0,128,128,0,width,color,depth)+trim({color,width,depth,seed,chipping:0.75})+
      bevel(16,16,96,96,13,width,color,cut);
    for(const [r,tone] of [[40,0.14],[29,-0.1],[18,-0.58],[10,-1.2]]) {
      const outline=ring(64+4*jitter(),64+4*jitter(),r,5,2.96+r*0.012);
      const inside=outline.map(([x,y])=>[64+(x-64)*0.75,64+(y-64)*0.78]);
      body+=facets(outline,inside,shade(color,-cut*tone),cut*0.63);
    }
  } else if(motif==='scroll') {
    for(let i=0;i<2;i++) body+=turn(i*180,
      lip([[10,5,0.13],[13,32,1.2],[9,59],[18,73,1.31],[45,70,1.17],[65,65],
        [69,41,0.77],[60,29,1.31],[33,33],[30,51,0.86],[46,55,0.88],[53,43,0.18]],1.24)+
      lip([[23,0,0],[28,17],[44,16,1.17],[49,3,0.12]],0.88)+
      lip([[60,1,0],[81,15,1.14],[110,8,0.2]],0.94)+
      lip([[81,33,0],[96,26,0.92],[116,37,0.65],[124,29,0]],0.92));
  } else if(motif==='border') {
    for(let i=0;i<2;i++) body+=turn(i*180,lip([[-5,12],[6,12],[46,15],[83,10],[122,12],[133,12]],1,{edge:true})+
      lip([[-6,36],[6,36],[23,25,0.86],[47,42],[63,28,0.59],[82,39],[101,24],[122,36],[134,36]],1,{edge:true}));
    for(const x of [32,96]) body+=loop(ring(x,64,19,5),0.86)+polygon(ring(x,64,7,5),shade(color,cut));
  } else if(motif==='rosette') {
    for(let i=0;i<5;i++) body+=turn(72*i,loop([[62,56,0.37],[44,33],[51,18,0.8],[67,9,1.15],
      [82,25],[76,42,0.74]])+lip([[64,52,0],[60,35,0.58],[68,21,0]]));
    body+=facets(ring(64,64,20,5),ring(64,64,12,5),color,cut);
  } else {
    body+=trim({color,width,depth,recess,chipping:0.47,seed});
    for(let i=0;i<4;i++) body+=turn(90*i,lip([[12,11,0.37],[28,26,1.25],[39,41,0.91],[65,64]],1.1)+
      polygon([[16,15],[57,15],[55,19],[44,18],[42,24]],shade(color,cut),0.52));
    body+=facets(ring(64,64,22,4,0.78),ring(64,64,13,4,0.79),color,cut);
  }
  return turn(angle,body);
};
