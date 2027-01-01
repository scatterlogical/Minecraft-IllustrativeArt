const {rectangle,polygon,shade,random,turn,wrap,group,facets}=require('./core.cjs');
const tau=Math.PI*2;
const fill=color=>rectangle(0,0,128,128,color);
function regular(x,y,r,n=5,phase=0) {
  return Array.from({length:n},(_,i)=>[x+r*Math.sin(tau*i/n+phase),y-r*Math.cos(tau*i/n+phase)]);
}
function path(d,color,opacity=1) {
  return '<path fill="#'+color+'" opacity="'+opacity+'" d="'+d+'"/>';
}
// Each ribbon advances by an integer number of periods on either axis.
function ripples(color,depth,bands,bend,phase=0,slope=1) {
  let body=fill(color);
  const pitch=128/bands;
  for(let i=-bands-2;i<bands+3;i++) {
    const k=(i+2*bands)%bands;
    const wave=x=>pitch*i-slope*x+bend*(8*Math.sin(x*tau/64+phase)+
      3*Math.sin(x*tau/128+k*tau/bands-phase));
    const side=f=>Array.from({length:65},(_,j)=>[2*j,wave(j*2)+pitch*f]);
    body+=polygon(side(0).concat(side(0.54).reverse()),shade(color,-depth));
    body+=polygon(side(0.54).concat(side(0.74).reverse()),shade(color,depth*0.46));
  }
  return body;
}
function compose(...layers) {
  return layers.map(layer=>{
    if(typeof layer==='string') return layer;
    const {body,opacity=1,mask,reverse=false}=layer;
    if(!mask) return '<g opacity="'+opacity+'">'+body+'</g>';
    let hash=2166136261;
    for(const char of mask+reverse) hash=Math.imul(hash^char.charCodeAt(0),16777619);
    const id='cut'+(hash>>>0);
    const shape=(reverse?'M0 0H128V128H0Z ':'')+mask;
    return '<defs><clipPath id="'+id+'"><path clip-rule="evenodd" d="'+shape+'"/></clipPath></defs>'+
      '<g opacity="'+opacity+'" clip-path="url(#'+id+')">'+body+'</g>';
  }).join('');
}
function trim({color,width=8,depth=30,chipping=0.7,seed=7,edges=[true,true,true,true],recess=false}) {
  const roll=random(seed);
  let body='';
  for(let i=0;i<4;i++) {
    const x=18+roll()*83;
    if(!edges[i]) continue;
    const a=edges[(i+3)%4]?width:0,b=edges[(i+1)%4]?128-width:128;
    const sign=(i===0||i===3?1:-1)*(recess?-1:1);
    const tone=shade(color,depth*sign*(i%2?0.63:1));
    const w=width;
    body+=turn(i*90,polygon([[0,0],[128,0],[b,w],[x+12,w],[x+4,w+chipping*2],
      [x,w+chipping*w],[x-3,w],[a,w]],tone)+
      polygon([[a,w],[x-6,w*0.64],[x+3,w*0.36],[b,w],[x+5,w*0.75]],shade(tone,-sign*depth*0.36)));
  }
  return body;
}
function scatter(seed,count,draw) {
  const roll=random(seed);
  let body='';
  for(let i=0;i<count;i++) body+=wrap(roll()*128,roll()*128,draw(roll,i),48);
  return body;
}
module.exports={fill,regular,path,ripples,compose,trim,scatter,tau};

// Give each tile its own clip identifiers when embedding several drawings in one SVG.
module.exports.cell=function cell(body,column,row) {
  const prefix='cell'+column+'_'+row+'_';
  const scoped=body.replace(/id="([^"]+)"/g,'id="'+prefix+'$1"')
    .replace(/url\(#([^)]+)\)/g,'url(#'+prefix+'$1)');
  return group('translate('+128*column+' '+128*row+')',scoped);
};
