const {shade,polygon,facets}=require('./core.cjs');
const {ripples,scatter,regular}=require('./surface.cjs');
const rock=require('./rock.cjs');

// Scale all three channels together to keep the warm earth hue through the shadows.
function earthPalette(body,color,moisture) {
  const wet=[0.658,0.544,0.291];
  const channels=color.match(/../g).map((hex,i)=>parseInt(hex,16)*(1+moisture*(wet[i]-1)));
  return body.replace(/fill="#([0-9a-f]{6})"/gi,(_,hex)=>{
    const light=1+(parseInt(hex.slice(0,2),16)-121)*(0.0052+moisture*0.00055);
    const rgb=channels.map(c=>Math.max(0,Math.min(255,Math.round(c*light))).toString(16).padStart(2,'0'));
    return 'fill="#'+rgb.join('')+'"';
  });
}
module.exports=function granular({seed=17,color='f9ebbc',depth=13,bands=4,bend=0.94,stones=0,grit=0,
  segmented=false,farmland=false,moisture=0}={}) {
  if(farmland||stones&&segmented) {
    const cells=rock({color:farmland?'808080':color,depth,count:stones||54,seed,variation:43,gap:0.165,
      rounded:0.018,aggregate:true,openPlanes:false,roughness:0.12,bevel:0.29});
    if(farmland) return earthPalette(cells,color,moisture);
    return cells+particles(seed,grit,color,depth);
  }
  const ground=stones?rock({color,depth,count:stones,seed,rounded:0.09,variation:32,gap:0.09,openPlanes:false}):
    ripples(color,depth,bands,bend,seed*0.31);
  return ground+particles(seed,grit,color,depth);
};
function particles(seed,grit,color,depth) {
  return scatter(seed,grit,r=>{
    const p=regular(0,0,2+r()*6,5,r()*5);
    return facets(p,p.map(([x,y])=>[x*0.65,y*0.65]),shade(color,24*r()-12),depth);
  });
}
