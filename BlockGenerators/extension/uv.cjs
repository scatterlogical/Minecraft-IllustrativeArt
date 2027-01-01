const {rectangle,polygon,shade,bevel,group}=require('../core.cjs');
const {disk}=require('../hardware.cjs');
const {compose}=require('../surface.cjs');
const control=require('../control.cjs');
const strip=[[0,0,1,2],[0,0,6,1],[0,0,6,2],[0.01953,0,1.01953,2],[4,1,5,2]];
const profiles={
  Infuser:strip,Separator:strip,Mixer:[[4,1,5,2]],Planter:[[0,0,4,4],[0,4,4,6]],
  Observer:[[0,0,16,16]],Console:[[1,2,5,6],[11,2,15,6],[2,11,14,13]]
};
function normal([a,b,c,d]) {
  if(![a,b,c,d].every(x=>Number.isFinite(x)&&x>=0&&x<=16)||a===c||b===d) throw Error('Invalid UV region');
  return [Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)];
}
function place(regions,artwork) {
  return regions.map((uv,i)=>{
    normal(uv);
    const [x,y,u,v]=uv;
    return group('translate('+8*x+' '+8*y+') scale('+(u-x)/16+' '+(v-y)/16+')',
      compose({body:artwork(i),mask:'M0 0H128V128H0Z'}));
  }).join('');
}
function sample(body,[x,y,u,v]) {
  normal([x,y,u,v]);
  return group('scale('+16/(u-x)+' '+16/(v-y)+') translate('+(-8*x)+' '+(-8*y)+')',body);
}
function indicator(p,on) {
  const {profile,accent,color,trim,depth}=p;
  const light=on?accent:shade(accent,-104);
  if(profile==='Observer') return control({instrument:'indicator',signal:accent,active:on,color,trim,depth});
  if(profile==='Infuser'||profile==='Separator') {
    const count=profile==='Infuser'?6:3;
    return place([[0,0,6,2]],()=>{
      let body=rectangle(0,0,128,128,shade(light,-37));
      for(let i=0;i<count;i++) {
        const w=128/count,x=w*i;
        body+=rectangle(x+1,6,w-2,116,light)+rectangle(x+3,16,w-6,20,shade(light,44))+
          polygon([[x+1,116],[x+w-3,86],[x+w-1,116]],shade(light,-26));
      }
      return body;
    });
  }
  return place(profiles[profile],i=>{
    if(profile==='Console'&&i===2) return rectangle(0,0,128,128,trim)+rectangle(2,14,on?124:25,100,light);
    if(profile==='Planter'&&i===1) return bevel(0,0,128,128,8,9,light,depth);
    return rectangle(0,0,128,128,trim)+disk(64,64,62,color,6,depth)+disk(64,64,48,light,5,38,11)+
      polygon([[41,52],[66,31],[77,45],[45,67]],shade(light,49));
  });
}
// Both images are decoded RGBA buffers. Compare visible colours and alpha at texel centres.
function verify(before,after,width,height,regions,threshold=12) {
  if(!regions.length||before.length!==width*height*4||after.length!==before.length) throw Error('Invalid UV inputs');
  const cells=new Uint8Array(width*height);
  const results=regions.map(uv=>{
    const [a,b,c,d]=normal(uv).map((n,i)=>Math.ceil(n*(i%2?height:width)/16-0.5));
    let count=0,changed=0,mask=0;
    for(let y=b;y<d;y++) for(let x=a;x<c;x++) {
      const index=y*width+x;
      count++;
      cells[index]=1;
      if(difference(index*4)>=threshold) changed++;
      if((before[index*4+3]>=128)!==(after[index*4+3]>=128)) mask++;
    }
    return {uv,count,changed,mask};
  });
  function difference(i) {
    const a=before[i+3],b=after[i+3];
    let delta=Math.abs(a-b);
    for(let j=i;j<i+3;j++) delta=Math.max(delta,Math.abs(before[j]*a-after[j]*b)/255);
    return delta;
  }
  let outside=0,inside=0;
  for(let i=0;i<cells.length;i++) if(difference(i*4)>=threshold) {
    if(cells[i]) inside++;
    else outside++;
  }
  return {results,outside,inside,visible:inside>0,all:results.every(r=>r.changed>0)};
}
function pair(p) {
  const off=indicator(p,false),on=indicator(p,true);
  const stray=rectangle(73,71,35,34,p.accent);
  const states={
    Correct:[off,on],Identical:[off,off],Misplaced:[off,off+stray],Spill:[off,on+stray],
    Missing:[off,''],Partial:[off,off+rectangle(0,0,8,8,p.accent)]
  };
  return states[p.fault]||states.Correct;
}
module.exports={verify,normal,sample,place,indicator,profiles,pair};
