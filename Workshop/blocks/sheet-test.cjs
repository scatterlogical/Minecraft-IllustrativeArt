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
  assert.throws(()=>sheet([['a'],['b','c']]),/Non-rectangular/);
}
test().finally(()=>fs.rmSync(temp,{recursive:true,force:true}));
