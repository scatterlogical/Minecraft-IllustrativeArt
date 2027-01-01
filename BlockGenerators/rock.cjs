const {random,shade,polygon,rectangle,wrap,facets,offsets}=require('./core.cjs');
// Intersect a convex cell with the half plane nearer the origin than its neighbour.
function clip(points,dx,dy) {
  const distance=([x,y])=>x*dx+y*dy-(dx*dx+dy*dy)/2;
  const result=[];
  points.forEach((point,index)=>{
    const next=points[(index+1)%points.length];
    const a=distance(point), b=distance(next);
    if (a<=0) result.push(point);
    if ((a>0)!==(b>0)) result.push(point.map((value,i)=>value+(next[i]-value)*a/(a-b)));
  });
  return result;
}
// Use a cell only as a scaffold. Leave the ground continuous between the two marks.
function planes(cell,roll,color,depth,bevel,roughness,chipping) {
  const n=cell.length;
  const at=i=>cell[(i+n)%n];
  const score=i=>{
    const [x,y]=at(i);
    return y+0.52*x;
  };
  const extremes=cell.map((_,i)=>i).sort((a,b)=>score(a)-score(b));
  function stroke(i,light) {
    const p=at(i-1),q=at(i),s=at(i+1);
    const mix=(a,b,t)=>a.map((x,k)=>x+(b[k]-x)*t);
    const inset=(v,f)=>v.map(x=>x*f);
    const a=mix(q,p,0.77+roll()*0.22);
    const b=mix(q,s,0.79+roll()*0.2);
    const weight=bevel*(1.48+roughness*(roll()-0.45));
    const knee=inset(mix(q,roll()<0.5?p:s,0.02+roll()*0.08),1-weight);
    const first=inset(a,0.96),last=inset(b,0.96);
    const outside=inset(q,0.89+roll()*0.09);
    const polygonPoints=[first,outside,last];
    if(light) {
      const chip=roll()<chipping;
      const taper=roll();
      const bottom=extremes.at(-1);
      const arc=[];
      for(let k=1;k<n;k++) arc.push((bottom+k)%n);
      const top=arc.indexOf(i);
      const outer=arc.map((v,j)=>v===i?outside:inset(at(v),0.96));
      const inner=arc.map((v,j)=>{
        if(j===0||j===arc.length-1) return outer[j];
        if(j===top) return knee;
        const width=weight*(0.68+0.19*Math.cos(j*2.3+taper*5));
        return inset(at(v),1-width);
      });
      if(top===0||top===arc.length-1) {
        const tip=mix(at(i),at(bottom),0.62);
        inner[top]=knee;
        if(top===0) {outer.unshift(tip);inner.unshift(tip);}
        else {outer.push(tip);inner.push(tip);}
      }
      if(chip && inner.length>3) inner.splice(2,0,inset(mix(inner[1],inner[2],0.42),0.93));
      return polygon(outer.concat(inner.reverse()),shade(color,depth*0.82));
    } else {
      polygonPoints.push(mix(knee,first,roll()*0.32));
    }
    return polygon(polygonPoints,shade(color,depth*(light?0.82:-1.05)));
  }
  return stroke(extremes[0],true)+stroke(extremes.at(-1),false);
}

module.exports=function rock({seed=23,count=15,color='79736f',depth=17,stretch=1,roughness=0.47,
  gap=0.012,bevel=0.31,variation=2,rounded=0,coreLight=0,chipping=0.57,openPlanes=true,aggregate=false,
  interiorSeed,openMortar=false}={}) {
  const layout=random(seed);
  const sites=[];
  while (sites.length<count) {
    let best,score=-1;
    for(let attempt=0;attempt<3;attempt++) {
      const x=layout()*128,y=layout()*128;
      const delta=n=>Math.min(Math.abs(n),128-Math.abs(n));
      const spacing=Math.min(...sites.map(([u,v])=>Math.hypot(delta(u-x)/stretch,delta(v-y))));
      if(spacing>score) {best=[x,y];score=spacing;}
    }
    sites.push(best);
  }
  const loose=!openMortar&&!aggregate&&openPlanes && !rounded && gap<0.05;
  let body=openMortar?'':rectangle(0,0,128,128,
    loose?color:shade(color,-depth*(aggregate?1.13:0.61)));
  for(let site=0;site<sites.length;site++) {
    let [x,y]=sites[site];
    let cell=[[-256,-256],[256,-256],[256,256],[-256,256]];
    for(const [u,v] of sites) for(const i of offsets) for(const j of offsets) {
      cell=clip(cell,(u+i-x)/stretch,v+j-y);
    }
    cell=cell.map(([u,v])=>[u*stretch,v]);
    // Keep boundary cells and their random streams stable across mixed neighbouring variants.
    // Shift the interior crown within its own polygon, keeping the shared outer vertices fixed.
    let roll=layout;
    if(interiorSeed!==undefined) {
      const inside=cell.every(([u,v])=>x+u>3&&x+u<125&&y+v>3&&y+v<125);
      roll=random(Math.imul(inside?interiorSeed:seed,65537)+site*2654435761);
      if(inside) {
        const [u,v]=cell[Math.floor(roll()*cell.length)];
        const weight=0.15+roll()*0.24;
        x+=u*weight;
        y+=v*weight;
        cell=cell.map(([a,b])=>[a-u*weight,b-v*weight]);
      }
    }
    if(loose) {
      body+=wrap(x,y,planes(cell,roll,color,depth,bevel,roughness,chipping),Math.max(...cell.flat().map(Math.abs))+1);
      continue;
    }
    if(rounded) cell=cell.flatMap(([u,v],i)=>[-1,1].map(step=>{
      const [a,b]=cell[(i+step+cell.length)%cell.length];
      return [u+(a-u)*rounded,v+(b-v)*rounded];
    }));
    const outer=cell.map(([u,v])=>[u*(1-gap),v*(1-gap)]);
    const inner=outer.map(([u,v])=>{
      const factor=Math.min(0.97,1-bevel+(roll()-0.5)*roughness);
      return [u*factor,v*factor];
    });
    if(aggregate) {
      const tone=shade(color,variation*(roll()-0.5));
      const crown=inner.map(([u,v])=>[u*0.62-0.7,v*0.59-0.5]);
      const chip=facets(outer,inner,tone,depth*0.49,shade(tone,depth*0.21))+
        polygon(crown,shade(tone,depth*0.47),0.81);
      body+=wrap(x,y,chip,100);
      continue;
    }
    // Fold an inner edge into the face while leaving its shared outer edge undisturbed.
    const longest=inner.map(([u,v],i)=>{
      const [a,b]=inner[(i+1)%inner.length];
      return Math.hypot(a-u,b-v);
    });
    const index=longest.indexOf(Math.max(...longest));
    for(const [ring,amount] of [[inner,chipping],[outer,0]]) {
      const [u,v]=ring[index], [a,b]=ring[(index+1)%ring.length];
      const split=(t,f)=>[(u+(a-u)*t)*(1-f*amount),(v+(b-v)*t)*(1-f*amount)];
      ring.splice(index+1,0,split(0.29,0),split(0.55,0.42),split(0.56,0.07));
    }
    const tone=shade(color,(roll()-0.5)*variation);
    body+=wrap(x,y,facets(outer,inner,tone,depth,shade(tone,coreLight)),Math.max(...cell.flat().map(Math.abs))+1);
  }
  return body;
};

