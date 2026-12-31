const assert=require('node:assert/strict');
const sharp=require('sharp');
const {svg}=require('./core.cjs');
const samples=require('./samples.cjs');
const fluid=require('./fluid.cjs');
async function check(){
  for(const [name,params] of Object.entries({still:{},flow:{flow:true},water:{bubbles:0}})){
    const frame=async phase=>sharp(Buffer.from(svg(fluid({...params,phase})))).png().toBuffer();
    assert((await frame(0)).equals(await frame(1)),name+' loop');
    assert(!(await frame(0)).equals(await frame(0.25)),name+' motion');
  }
  for(const [family,presets] of Object.entries(samples)){
    for(const [name,body] of Object.entries(presets)){
      const raw=await sharp(Buffer.from(svg(body))).ensureAlpha().raw().toBuffer();
      const a=raw.filter((_,i)=>i%4===3);
      if(name==="Water") assert(a.every(alpha=>alpha===179));
      if(name==="Clear") assert(a.every(alpha=>alpha===0||alpha===255));
    }
  }
}
check();

const soil=require('./soil.cjs');
const granular=require('./granular.cjs');
assert.equal(samples.Granular.Gravel,granular({color:'a29798',depth:37,stones:54,grit:0,segmented:true}));
for(const rows of [1,2,4,7]) {
  const tile=soil({seed:128,furrows:rows,count:21});
  assert(!tile.includes('NaN'));
  assert(!tile.includes('opacity="0.42"'));
}

const dry=samples.Soil.Farmland;
const wet=granular({color:'613e23',depth:37,stones:54,farmland:true,moisture:1});
const layout=body=>body.replace(/fill="#[0-9a-f]{6}"/gi,'');
assert.notEqual(dry,wet);
assert.equal(layout(dry),layout(wet));
assert.equal(layout(dry),layout(samples.Granular.Gravel));
