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

async function checkConnections() {
  const pipe=require('./pipe.cjs');
  const mesh=require('./mesh.cjs');
  for(const size of [64,128]) {
    const render=body=>sharp(Buffer.from(svg(body,size))).ensureAlpha().raw().toBuffer();
    for(const fitting of ['duct','union','cable','glass','valve']) {
      for(const angle of [0,90,180,270]) {
        const data=await render(pipe({fitting,angle,connections:[true,true,true,true]}));
        for(let i=0;i<size;i++) {
          assert.equal(data.readUInt32LE(i*4),data.readUInt32LE((size*(size-1)+i)*4),fitting+' vertical');
          assert.equal(data.readUInt32LE(i*size*4),data.readUInt32LE((i*size+size-1)*4),fitting+' horizontal');
        }
      }
    }
    for(let pitch=2;pitch<=10;pitch++) {
      const data=await render(mesh({weave:'cage',pitch,border:false,wire:6}));
      for(let i=0;i<pitch;i++) {
        const middle=Math.floor((i+0.5)*size/pitch);
        for(let j=0;j<size;j++) {
          assert(data[(middle*size+j)*4+3]>240,'broken horizontal bar');
          assert(data[(j*size+middle)*4+3]>240,'broken vertical bar');
        }
      }
    }
  }
}
checkConnections();
