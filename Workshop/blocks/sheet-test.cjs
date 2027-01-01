'use strict';
const {execFileSync}=require('node:child_process');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const assert=require('node:assert/strict');
const sharp=require('sharp');
const sheet=require('./sheet.cjs');
const {rectangle,polygon}=require('../../BlockGenerators/core.cjs');
const {compose}=require('../../BlockGenerators/surface.cjs');

const temp=fs.mkdtempSync(path.join(os.tmpdir(),'illustrated-cells-'));
const file=path.join(temp,'drawing.svg');
function render({w,h,body},size) {
  fs.writeFileSync(file,'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+body+'</svg>');
  const png=execFileSync('inkscape',[file,'--export-width='+w*size/128,'--export-type=png','--export-filename=-'],
    {stdio:['ignore','pipe','pipe']});
  return sharp(png).ensureAlpha();
}

async function test() {
  const opaque=rectangle(-74,-23,210,182,'146bad');
  const arm=polygon([[-52,0],[55,-80],[173,176],[50,153]],'d19d74');
  const cutout=compose({body:arm,mask:'M5 20H96V100H5Z'});
  const cells=[[cutout,opaque],[arm,cutout]];
  for(const size of [64,128]) {
    const assembled=render(sheet(cells),size);
    for(const [y,row]of cells.entries())for(const [x,body]of row.entries()) {
      const isolated=await render({w:128,h:128,body},size).raw().toBuffer();
      const crop=assembled.clone().extract({left:x*size,top:y*size,width:size,height:size});
      assert(isolated.equals(await crop.raw().toBuffer()),'Adjacent frame affected '+x+','+y+' at '+size);
    }
  }
  const collection=require('./collection.cjs');
  const masks={test:1};
  const motion={test:{count:2,animation:{frametime:7,frames:[0,0,1]}}};
  const refs={keys:['test'],masks,motion,boundaries:[[4,8,[0,0,3,2,1,3,2,2,2,5,2,3]]]};
  const [fixture]=collection(refs,face=>face('test','cutout',()=>opaque));
  const use=name=>require('../../BlockGenerators/'+name+'.cjs');
  const strip=fixture.draw({use,sheet});
  assert.deepEqual(strip.mcmeta.animation,motion.test.animation);
  for(const size of [64,128]) {
    const alpha=await render(strip,size).extractChannel('alpha').raw().toBuffer();
    for(let y=0;y<2*size;y++)for(let x=0;x<size;x++) {
      const u=Math.floor(4*x/size),v=Math.floor(4*y/size);
      const visible=(v<2&&u<3)||(v>=3&&v<5&&u>=1&&u<3)||(v>=5&&u>=2);
      assert.equal(alpha[y*size+x],visible?255:0,'Frame mask '+x+','+y+' at '+size);
    }
  }
  assert.throws(()=>sheet([['a'],['b','c']]),/Non-rectangular/);
}
test().finally(()=>fs.rmSync(temp,{recursive:true,force:true}));
