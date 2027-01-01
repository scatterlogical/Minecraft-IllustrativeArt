'use strict';
// node Workshop/reviews/check_carts.cjs extracted/assets out/stevescarts proof-folder
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const sharp=require('sharp');
const {raster}=require('./model-check.cjs');
const ns='stevescarts',prefix=ns+':block/';
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
async function check(root,output,folder) {
  const files=name=>path.join(root,ns,name);
  const catalog=read(path.join(output,'catalog.json'));
  const changes=Object.assign({},...catalog.filter(r=>r.ns===ns).map(r=>r.models||{}));
  const views=[],seen=new Set(),corners=['north','south','west','east'];
  let combinations=0;
  for(const filename of fs.readdirSync(files('models/block')).sort()) {
    const name=filename.split('.')[0],stock=read(files('models/block/'+filename));
    const model=changes[name]||stock;
    if(name.startsWith('upgrade_')) {
      for(const [side,face]of Object.entries(model.elements[0].faces)) {
        const front=side==='east'||side==='west';
        assert.equal(face.texture,front?'#front':'#side');
        assert.deepEqual(face.uv,front?[3,3,13,13]:[0,3,2,13]);
      }
      const {variants}=read(files('blockstates/'+filename));
      for(const facing of corners)for(const active of [false,true]) {
        const record=variants['facing='+facing+',connected='+active];
        assert.equal(record.model,prefix+name);
        assert.ok([0,90,180,270].includes(record.y||0));
        combinations++;
      }
      views.push([{model:prefix+name}]);
    } else if(!name.endsWith('_rail')) {
      const slices=Object.fromEntries([...corners,'up','down'].map(k=>{
        const source={down:'bottom',up:'top'}[k]||'side';
        const texture=model.textures[k]||model.textures[source]||model.textures.all;
        assert.ok(texture?.startsWith(prefix),name+' '+k);
        if(changes[name]&&k==='down')assert.ok(texture.endsWith('_bot'));
        return [k,{texture}];
      }));
      const definition={elements:[{from:[0,0,0],to:[16,16,16],faces:slices}]};
      views.push([{definition}],[{definition,x:180}]);
    }
    for(const ref of Object.values(model.textures))if(ref.startsWith(prefix))seen.add(ref.slice(prefix.length));
  }
  assert.equal(combinations,160);
  assert.equal(seen.size,50);
  fs.mkdirSync(folder,{recursive:true});
  for(const size of [128,64]) {
    const assets=path.join(output,'png',String(size),'assets');
    const tile=key=>path.join(assets,ns,'textures/block',key+'.png');
    const layers=[];
    function add(input) {
      layers.push({input,left:layers.length%8*size,top:Math.floor(layers.length/8)*size});
    }
    for(const view of views)add(await raster(root,assets,view,size));
    for(const kind of ['advanced_detector_rail','junction_rail']) {
      const edges=[];
      for(const suffix of ['','_corner']) {
        const file=tile(kind+suffix);
        const pixels=await sharp(file).extractChannel(3).raw().toBuffer();
        const across=Array.from(pixels.slice(-size),a=>a>=128);
        const down=Array.from({length:size},(_,i)=>pixels[i*size+size-1]>=128);
        const top=Array.from(pixels.slice(0,size),a=>a>=128);
        const a=size/128;
        for(const x of [26,102])assert(across[Math.floor(x*a)],kind+' terminal');
        if(suffix)assert.deepEqual(down,across);
        else assert.deepEqual(top,across);
        edges.push(across);
        add(file);
      }
      assert.deepEqual(...edges);
    }
    const create={width:8*size,height:Math.ceil(layers.length/8)*size,channels:3,background:'#65625f'};
    await sharp({create}).composite(layers).png().toFile(path.join(folder,'carts-'+size+'.png'));
  }
  console.log(combinations,'upgrade state bindings and',views.length,'projections,',seen.size,'model textures');
}
if(require.main===module)check(...process.argv.slice(2));
