const assert=require('node:assert/strict');
const {entries}=require('./catalog.cjs');
const {profiles,verify,place}=require('./uv.cjs');
const {layouts}=require('./layouts.cjs');
const sheet=require('./sheet.cjs');
const sharp=require('sharp');
const draw=(tile,size)=>sharp(Buffer.from(sheet([[tile]],size))).ensureAlpha().raw().toBuffer();
async function compare(tiles,size,uv) {
  const [left,right]=await Promise.all(tiles.map(tile=>draw(tile,size)));
  return verify(left,right,size,size,uv);
}
async function test() {
  assert.equal(entries.length,54);
  for(const name of ['Create','Full']) {
    assert.equal(new Set(layouts[name][2].filter(Number.isFinite)).size,47);
  }
  for(const entry of entries) {
    const {tiles,view,sequence,uv}=entry.draw(entry.p);
    for(const grid of [tiles,view,sequence?.()].filter(Boolean)) {
      const source=sheet(grid);
      assert(!/NaN|undefined|Infinity/.test(source),entry.name);
      const {info}=await sharp(Buffer.from(source)).png().toBuffer({resolveWithObject:true});
      assert.equal(info.width,128*grid[0].length);
      assert.equal(info.height,128*grid.length);
    }
    if(uv) for(const size of [64,128]) {
      const result=await compare(tiles[0],size,uv);
      const pass=result.all&&!result.outside&&result.results.every(r=>!r.mask);
      assert.equal(pass,entry.p.fault==='Correct',entry.name);
      if(entry.name==='Misplaced') assert(!result.inside&&result.outside);
      if(entry.name==='Partial') assert(result.inside&&!result.all);
      if(entry.name==='Spill') assert(result.inside&&result.outside);
      if(entry.name==='Missing') assert(result.results.some(r=>r.mask));
    }
  }
  assert.throws(()=>place([[0,0,19,1]],()=>''));
  assert.equal(verify(Buffer.from([0,0,0,0]),Buffer.from([255,0,0,0]),1,1,profiles.Observer).inside,0);
  console.log('54 presets, assembled views, sequences and both UV resolutions passed.');
}
test().catch(error=>{console.error(error);process.exitCode=1;});
