'use strict';
// Offline orthographic inspection for cuboid models. Pass an extracted assets folder and a built assets folder.
// Does not emulate custom loaders, uvlock, item rendering, neighbour selection or shaders.
const path=require('node:path');
const fs=require('node:fs');
const sharp=require('sharp');
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
function resource(root,id,kind,suffix) {
  const [ns,key]=id.includes(':')?id.split(':'):['minecraft',id];
  if(!/^[a-z0-9_.-]+$/.test(ns)||!/^[a-z0-9_./-]+$/.test(key)||id.includes('..'))throw Error(id);
  return path.join(root,ns,kind,key+suffix);
}
function resolve(root,id,seen=new Set()) {
  if(seen.has(id))throw Error('Circular parent '+id);
  seen.add(id);
  const file=resource(root,id,'models','.json');
  if(!fs.existsSync(file)&&['block/cube','minecraft:block/cube'].includes(id)) {
    const names=['up','down','north','south','east','west'];
    const faces=Object.fromEntries(names.map(n=>[n,{texture:'#'+n}]));
    return {elements:[{from:[0,0,0],to:[16,16,16],faces}]};
  }
  if(['block/block','minecraft:block/block','block/thin_block','minecraft:block/thin_block'].includes(id))return {};
  const a=JSON.parse(fs.readFileSync(file,'utf8'));
  if(a.loader)throw Error('Custom loader '+a.loader+' in '+id);
  const b=a.parent?resolve(root,a.parent,seen):{};
  return {...b,...a,textures:{...b.textures,...a.textures}};
}
function bind(textures,id) {
  if(/^\d+$/.test(id)&&Object.hasOwn(textures,id))id="#"+id;
  const seen=new Set();
  while(id.startsWith('#')) {
    if(seen.has(id)||!textures[id.slice(1)])throw Error('Cannot resolve '+id);
    seen.add(id);
    id=textures[id.slice(1)];
  }
  return id;
}
function rotate(x,y,z,rotation) {
  if(!rotation)return [x,y,z];
  if(Array.isArray(rotation))return rotation.reduce((p,r)=>rotate(...p,r),[x,y,z]);
  const {origin,axis,rescale,angle}=rotation;
  const a=angle*Math.PI/180,s=Math.sin(a),c=Math.cos(a),i='xyz'.indexOf(axis);
  const j=(i+1)%3,k=(i+2)%3,p=[x,y,z];
  const u=p[j]-origin[j],v=p[k]-origin[k],scale=rescale?1/c:1;
  p[j]=origin[j]+scale*(c*u-s*v);
  p[k]=origin[k]+scale*(s*u+c*v);
  return p;
}
function corners({from:[x,y,z],to:[u,v,w],rotation},side) {
  const points={
    north:[[u,v,z],[x,v,z],[x,y,z],[u,y,z]],south:[[x,v,w],[u,v,w],[u,y,w],[x,y,w]],
    up:[[x,v,z],[u,v,z],[u,v,w],[x,v,w]],down:[[x,y,w],[u,y,w],[u,y,z],[x,y,z]],
    east:[[u,v,w],[u,v,z],[u,y,z],[u,y,w]],west:[[x,v,z],[x,v,w],[x,y,w],[x,y,z]]
  };
  return points[side].map(p=>rotate(...p,rotation));
}
function defaultUV({from:[x,y,z],to:[u,v,w]},side) {
  return {north:[16-u,16-v,16-x,16-y],south:[x,16-v,u,16-y],down:[x,16-w,u,16-z],
    up:[x,z,u,w],east:[16-w,16-v,16-z,16-y],west:[z,16-v,w,16-y]}[side];
}
function project([x,y,z]) {
  return [-0.883*x+0.47*z,-0.91*y-0.19*x-0.36*z,0.407*y-0.428*x-0.804*z];
}
function catalogue(output) {
  const file=path.resolve(output,'../../../catalog.json');
  if(!fs.existsSync(file))return new Map();
  const rows=JSON.parse(fs.readFileSync(file,'utf8'));
  return new Map(rows.map(r=>[r.ns+':'+r.key,r.mcmeta]));
}
async function sprite(file,entry,step=0) {
  const adjacent=file+'.mcmeta';
  const meta=fs.existsSync(adjacent)?JSON.parse(fs.readFileSync(adjacent,'utf8')):entry;
  const animation=meta?.animation;
  const source=sharp(file);
  if(animation) {
    const {width:w,height:h}=await source.metadata();
    const width=animation.width??(animation.height?w:Math.min(w,h));
    const height=animation.height??(animation.width?h:Math.min(w,h));
    const cols=w/width,count=cols*h/height;
    if(w%width||h%height||width<=0||height<=0)throw Error('Invalid animation dimensions '+file);
    const order=animation.frames;
    const selected=order?.length?order[step%order.length]:step%count;
    const i=selected?.index??selected;
    if(!Number.isInteger(i)||i<0||i>=count)throw Error('Invalid frame '+file);
    source.extract({left:(i%cols)*width,top:Math.floor(i/cols)*height,width,height});
  }
  return source.ensureAlpha().raw().toBuffer({resolveWithObject:true});
}
async function raster(root,output,model,side=256) {
  const vertices=[],faces=[],images=new Map(),entries=catalogue(output);
  const parts=Array.isArray(model)?model:[{model}];
  for(const part of parts) {
    if(part.uvlock)throw Error('Requires UV locking '+part.model);
    const definition=part.definition||resolve(root,part.model);
    if(!definition.elements?.length)throw Error('No cuboids '+part.model);
    function place(point) {
      const origin=[8,8,8];
      for(const axis of ['x','y','z']) {
        if(part[axis])point=rotate(...point,{origin,axis,angle:-part[axis]});
      }
      return project(point.map((v,i)=>v+(part.offset?.[i]||0)));
    }
    for(const element of definition.elements)for(const [name,face]of Object.entries(element.faces)) {
      // Some upstream models deliberately bind hidden faces to #missing.
      // The caller can request a conspicuous marker and check that none of it is visible.
      const probe=part.missing==='qa:missing'&&face.texture==='#missing'&&!definition.textures?.missing;
      const id=probe?'qa:missing':bind(definition.textures,face.texture);
      const step=part.step??0,cacheKey=id+'@'+step;
      if(!images.has(cacheKey)) {
        const file=resource(output,id,'textures','.png');
        const image=probe?{data:Buffer.from([255,0,255,255]),info:{width:1,height:1}}:
          await sprite(file,entries.get(id),step);
        images.set(cacheKey,image);
      }
      const points=corners(element,name).map(place);
      vertices.push(...points);
      const [x,y,u,v]=face.uv||defaultUV(element,name);
      if(x===u||y===v)continue;
      const coords=[[x,y],[u,y],[u,v],[x,v]];
      for(let i=0;i<(face.rotation||0)/90;i++)coords.push(coords.shift());
      const tint=part.tints?.[face.tintindex];
      faces.push({points,coords,image:images.get(cacheKey),name,tint,shade:element.shade,blend:part.blend});
    }
  }
  const min=[0,1].map(i=>Math.min(...vertices.map(v=>v[i])));
  const span=min.map((l,i)=>Math.max(...vertices.map(v=>v[i]))-l);
  const scale=side*0.92/Math.max(...span);
  const px=Buffer.alloc(side*side*4),depth=new Float64Array(side*side).fill(-Infinity);
  for(const {points,coords,image,name,tint,shade,blend}of faces) {
    const pp=points.map(([x,y,z])=>[(x-min[0]-span[0]/2)*scale+side/2,(y-min[1]-span[1]/2)*scale+side/2,z]);
    const [a,b,,d]=pp;
    const dx=b[0]-a[0],dy=b[1]-a[1],ex=d[0]-a[0],ey=d[1]-a[1];
    const det=dx*ey-dy*ex;
    if(det<1e-7)continue;
    const {width:w,height:h}=image.info;
    const low=[0,1].map(i=>Math.floor(Math.min(...pp.map(v=>v[i]))));
    const high=[0,1].map(i=>Math.ceil(Math.max(...pp.map(v=>v[i]))));
    const light=shade===false?1:{north:0.95,south:0.82,west:0.74,east:0.82,up:1,down:0.64}[name];
    for(let j=low[1];j<high[1];j++)for(let i=low[0];i<high[0];i++) {
      const x=i+0.5-a[0],y=j+0.5-a[1],s=(x*ey-y*ex)/det,t=(y*dx-x*dy)/det;
      if(s<0||t<0||s>1||t>1)continue;
      const z=a[2]+s*(b[2]-a[2])+t*(d[2]-a[2]),dst=j*side+i;
      if(z<depth[dst]-1e-7)continue;
      const sample=(l,n)=>clamp(Math.floor(n*((1-s-t)*coords[0][l]+s*coords[1][l]+t*coords[3][l])/16),0,n-1);
      const src=4*(sample(1,h)*w+sample(0,w));
      // Opt in for a translucent shell supplied last, over the opaque assembly.
      const opacity=blend?image.data[src+3]/255:Number(image.data[src+3]>=128);
      if(!opacity)continue;
      const below=px[4*dst+3]/255*(1-opacity),alpha=opacity+below;
      for(let k=0;k<3;k++) {
        const color=image.data[src+k]*light*((tint?.[k]??255)/255);
        px[4*dst+k]=Math.round((color*opacity+px[4*dst+k]*below)/alpha);
      }
      px[4*dst+3]=Math.round(255*alpha);
      depth[dst]=z;
    }
  }
  return sharp(px,{raw:{width:side,height:side,channels:4}}).png().toBuffer();
}
async function proof(root,output,file,...models) {
  const layers=[],cols=Math.min(models.length,4),size=224;
  if(!cols)throw Error('Expected model IDs after source assets, built assets and output PNG');
  for(const [i,model]of models.entries()) {
    const input=await raster(root,output,model,size);
    layers.push({input,left:i%cols*size,top:Math.floor(i/cols)*size});
  }
  const create={width:size*cols,height:size*Math.ceil(models.length/cols),channels:4,background:'#283338'};
  await sharp({create}).composite(layers).png().toFile(file);
}
if(require.main===module)proof(...process.argv.slice(2));
module.exports={raster,resolve,bind,sprite};
