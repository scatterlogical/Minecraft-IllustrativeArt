'use strict';
const fs=require('node:fs');
const sharp=require('sharp');
const assert=require('node:assert/strict');
const {recipes}=require('./recipes.cjs');

function checkPixels(image,checks,size) {
  const {data,width,height}=image;
  let empty=0,solid=0;
  for(let i=3;i<data.length;i+=4) {
    if(!data[i]) empty++;
    if(data[i]===255) solid++;
  }
  const area=width*height;
  if(checks.alpha==='mapped') assert(empty<area,'Empty UV map');
  if(checks.alpha==='opaque') assert.equal(solid,area,'Opaque surface lost coverage');
  if(checks.alpha==='blank') assert.equal(empty,area,'Technical blank was painted');
  if(checks.alpha==='cutout') assert(empty&&empty<area&&solid,'Expected transparent and solid regions');
  if(checks.alpha==='translucent') assert(empty+solid<area,'Expected intermediate alpha');
  if(checks.alpha==='sheet') assert(checks.layout||checks.animation,'Sheet needs layout or animation');
  if(checks.animation) {
    const {animation,frameCount}=checks;
    const scale=checks.fixedResolution?1:size/128;
    const side=Math.min(width,height);
    const w=animation.width===undefined?(animation.height?width:side):animation.width*scale;
    const h=animation.height===undefined?(animation.width?height:side):animation.height*scale;
    assert(w>0&&h>0&&Number.isInteger(w)&&Number.isInteger(h)&&width%w===0&&height%h===0,'Invalid frame geometry');
    assert.equal(width/w*height/h,frameCount,'Frame count changed');
    assert((animation.frametime??1)>0,'Invalid frame time');
    const frames=animation.frames?.length?animation.frames:Array.from({length:frameCount},(_,i)=>i);
    const seen=new Set();
    for(const step of frames) {
      const index=step.index??step;
      assert(Number.isInteger(index)&&index>=0&&index<frameCount&&(step.time??1)>0,'Invalid animation step');
      const left=index%(width/w)*w,top=Math.floor(index/(width/w))*h;
      const digest=require('node:crypto').createHash('sha256');
      for(let y=top;y<top+h;y++) {
        const start=(y*width+left)*4;
        digest.update(data.subarray(start,start+w*4));
      }
      seen.add(digest.digest('hex'));
    }
    assert(seen.size>0&&(frameCount===1||seen.size>1),'Animation is static');
  }
  if(checks.layout) {
    const layouts=require('../../BlockGenerators/extension/layouts.cjs').layouts;
    assert(Object.hasOwn(layouts,checks.layout),'Unknown connection layout');
    const [cols,rows,masks]=layouts[checks.layout];
    // Fusion's FullLayoutHandler also accepts square sheets and crops the last two rows.
    const padded=checks.layout==='Full'&&height===size*cols;
    assert(width===size*cols&&(height===size*rows||padded),'Incorrect connected tile resolution');
    if(padded)for(let i=width*size*rows*4+3;i<data.length;i+=4) {
      if(data[i])throw Error('Paint in Fusion padding');
    }
    const blanks=new Set(checks.blankCells||[]);
    for(const i of blanks) assert(Number.isInteger(i)&&i>=0&&i<cols*rows,'Invalid blank slot');
    function edge(cell,side) {
      const x=cell%cols*size,y=Math.floor(cell/cols)*size;
      const strip=[];
      for(let n=size/4;n<size*3/4;n++) {
        const u=[n,size-2,n,1][side],v=[1,n,size-2,n][side];
        const index=((y+v)*width+x+u)*4;
        for(let j=0;j<3;j++) strip.push(data[index+j]*data[index+3]/255);
        strip.push(data[index+3]);
      }
      return strip;
    }
    const reference=[0,1,2,3].map(side=>edge(0,side));
    for(let i=0;i<cols*rows;i++) {
      let paint=false;
      for(let y=0;y<size&&!paint;y++) for(let x=0;x<size;x++) {
        const pixel=(Math.floor(i/cols)*size+y)*width+i%cols*size+x;
        if(data[pixel*4+3]) {paint=true;break;}
      }
      if(checks.borders&&masks[i]!==undefined) for(let side=0;side<4;side++) {
        const strip=edge(i,side);
        const delta=strip.reduce((sum,v,j)=>sum+Math.abs(v-reference[side][j]),0)/strip.length;
        assert.equal(delta>2,!!(masks[i]&(1<<side)),'Wrong border on cell '+i+' side '+side);
      }
      const expected=!blanks.has(i)&&(checks.alpha==='mapped'||masks[i]!==undefined);
      assert.equal(paint,expected,'Unexpected coverage in cell '+i);
    }
  }
  // Compare the seam to ordinary one-pixel transitions along the same axis.
  if(checks.repeat) for(const axis of checks.repeat) {
    assert(['x','y'].includes(axis),'Unknown repeat axis');
    const horizontal=axis==='x',length=horizontal?width:height;
    const costs=[];
    for(let a=0;a<length;a++) {
      let sum=0;
      for(let b=0;b<area/length;b++) {
        const pixel=n=>4*(horizontal?b*width+n:n*width+b);
        const i=pixel(a),j=pixel((a+1)%length);
        sum+=Math.abs(data[i+3]-data[j+3]);
        for(let c=0;c<3;c++) sum+=Math.abs(data[i+c]*data[i+3]-data[j+c]*data[j+3])/255;
      }
      costs.push(sum/(area/length)/4);
    }
    const seam=costs.pop();
    costs.sort((a,b)=>a-b);
    assert(seam<=8+1.5*costs[Math.floor(costs.length*0.95)],'Outlying repeat seam on '+axis);
  }
}

function compare(image,other,state) {
  if(state.eachFrame) {
    assert.equal(image.width,other.width);
    assert.equal(image.height%other.height,0);
    const stride=other.data.length;
    for(let offset=0;offset<image.data.length;offset+=stride) {
      compare({...other,data:image.data.subarray(offset,offset+stride)},other,{...state,eachFrame:false});
    }
    return;
  }
  assert(image.width===other.width&&image.height===other.height,'State dimensions differ');
  const {verify}=require('../../BlockGenerators/extension/uv.cjs');
  const {regions,threshold=12}=state;
  assert(Array.isArray(regions)&&regions.every(r=>Array.isArray(r)&&r.length===4),'Expected UV rectangles');
  assert(Number.isFinite(threshold)&&threshold>=1&&threshold<=255,'Invalid UV threshold');
  const result=verify(image.data,other.data,image.width,image.height,regions,threshold);
  assert(result.all,'No visible change in a sampled UV region');
  if(!state.allowOutside) assert.equal(result.outside,0,'Changed outside sampled UVs');
  if(!state.allowAlpha) assert(result.results.every(r=>!r.mask),'State alpha mask changed');
}

async function verifyBlocks(ns,records,catalog) {
  if(!records.size) return;
  const targets=new Map(catalog.filter(r=>r.ns===ns&&!r.skip).map(r=>[r.key,r]));
  for(const size of [64,128]) {
    async function read(key) {
      assert(targets.has(key),'Unknown comparison target '+key);
      const file='png/'+size+'/assets/'+ns+'/textures/'+key+'.png';
      const {data,info}=await sharp(file).toColourspace('srgb').ensureAlpha().raw().toBuffer({resolveWithObject:true});
      return {data,width:info.width,height:info.height};
    }
    for(const [key,{trace:{checks}}] of records) {
      try {
        const image=await read(key);
        checkPixels(image,checks,size);
        const metadata=targets.get(key).mcmeta||{};
        assert.deepEqual(metadata.animation,checks.animation,'Animation timeline differs from contract');
        if(metadata.fusion?.type?.endsWith('connecting')) {
          assert.equal(checks.layout?.toLowerCase(),metadata.fusion.layout||'full','Fusion layout mismatch');
        }
        if(checks.state) compare(image,await read(checks.state.other),checks.state);
        if(checks.maskLike) {
          const other=await read(checks.maskLike);
          assert(image.width===other.width&&image.height===other.height,'Mask dimensions differ');
          for(let i=3;i<image.data.length;i+=4) {
            assert.equal(image.data[i]>=128,other.data[i]>=128,'Different cutout masks');
          }
        }
        for(const other of checks.distinct||[]) {
          const target=await read(other);
          const {verify}=require('../../BlockGenerators/extension/uv.cjs');
          if(image.width===target.width&&image.height===target.height) {
            assert(verify(image.data,target.data,image.width,image.height,[[0,0,16,16]],1).visible,
              'Indistinguishable from '+other);
          }
        }
      } catch(error) {
        throw Error(ns+':'+key+' at '+size+'x - '+error.message);
      }
    }
  }
}

async function legacy(ns) {
  const records=recipes(ns);
  if(!records.size) return;
  const json=file=>JSON.parse(fs.readFileSync(file,'utf8'));
  const rows=fs.existsSync('dimensions.json')?
    Object.entries(json('dimensions.json')).filter(([name])=>name.startsWith('assets/'+ns+'/textures/'))
      .map(([name,r])=>({...r,ns,key:name.split('/textures/')[1]})):json('catalog.json');
  await verifyBlocks(ns,records,rows);
}
module.exports={verifyBlocks,checkPixels,compare,legacy};
