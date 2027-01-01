const assert=require('node:assert/strict');
const sharp=require('sharp');
const fs=require('node:fs');
const path=require('node:path');
const core=require('./core.cjs');
const samples=require('./samples.cjs');
async function render(body,size) {
  return sharp(Buffer.from(core.svg(body,size))).ensureAlpha().raw().toBuffer();
}
async function verify() {
  assert.equal(Object.keys(samples).length,38);
  for(const size of [64,128]) {
    const unique=new Set();
    for(const [family,variants] of Object.entries(samples)) {
      assert.equal(Object.keys(variants).length,6);
      for(const [name,body] of Object.entries(variants)) {
        assert(!/NaN|Infinity|<image|href=/.test(body));
        const file=path.join(__dirname,'out',family,name+'-'+size+'.png');
        const data=await sharp(file).ensureAlpha().raw().toBuffer();
        assert.equal(data.length,size*size*4);
        assert(data.equals(await render(body,size)));
        unique.add(data.toString('base64'));
        const transparent=data.some((value,index)=>index%4===3&&value===0);
        const cutout=['Glazing','Oak','Foundry','Casement','Hatch','Lantern'].includes(name)&&
          ['Connected','Joinery','Lighting'].includes(family)||
          ['Vegetation','Pipes','Mechanical','Fasteners','Mesh'].includes(family)||
          (family==='Structure'&&!['Girder','Beam'].includes(name))||name==='Chamber';
        assert.equal(transparent,cutout||
          ["Fringe","Amethyst","Citrine","Bud","Clear","Ribbon","Porthole"].includes(name)||
          family==='Foliage'||name==='Lattice',family+'/'+name);
        if(family==='Ore') {
          const host=['Iron','Copper','Gold'].includes(name)?samples.Rock.Stone:samples.Rock.Slate;
          const base=await render(host,size);
          for(let i=0;i<size;i++) for(const pixel of [i,i*size,i*size+size-1,size*(size-1)+i]) {
            assert.equal(data.readUInt32LE(pixel*4),base.readUInt32LE(pixel*4),name+' host edge');
          }
        }
      }
    }
    assert.equal(unique.size,228);
  }
  // Move the coordinate origin to put all four original corners at the centre.
  // Compare against the same shift performed on the finished raster.
  const wrap=core.wrap;
  core.wrap=(x,y,body,r)=>wrap((x+64)%128,(y+64)%128,body,r);
  for(const file of ['samples','rock','ore','foliage','masonry','timber','soil','granular','surface']) {
    delete require.cache[require.resolve('./'+file+'.cjs')];
  }
  const shifted=require('./samples.cjs');
  for(const family of ['Rock','Ore','Foliage','Masonry','Timber','Soil','Granular']) {
    for(const [name,body] of Object.entries(shifted[family])) for(const size of [64,128]) {
      if(family==='Granular'&&!['Gravel','Scree'].includes(name)) continue;
      if(family==='Timber'&&name!=='Bark') continue;
      const a=await render(samples[family][name],size);
      const b=await render(body,size);
      let difference=0;
      for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
        const i=(y*size+x)*4;
        const j=(((y+size/2)%size)*size+(x+size/2)%size)*4;
        for(let k=0;k<3;k++) difference+=Math.abs(a[i+k]*a[i+3]-b[j+k]*b[j+3])/255;
        difference+=Math.abs(a[i+3]-b[j+3]);
      }
      const mean=difference/(size*size*4);
      assert(mean<0.4,name+' shifted error '+mean);
    }
  }
  console.log('456 renders, alpha, unique outputs, ore host edges and shifted repeats passed.');
}
verify().catch(error=>{console.error(error);process.exitCode=1;});

