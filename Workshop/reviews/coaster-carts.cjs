'use strict';
const {resolve}=require('./model-check.cjs');
const {strip}=require('./pose-strip.cjs');
const assert=require('node:assert/strict');
const [folder,out]=process.argv.slice(2);
const roots=['stock','128','64'].map(s=>folder+'/'+s);
const prefix='coasterfins:block/';
for(const suffix of ['','_full']) {
  const id=prefix+'toutatis_cart'+suffix;
  const stock=resolve(roots[0],id);
  let changed=0;
  for(const e of stock.elements)if(e.faces.up.texture==='#1'&&e.faces.up.uv[1]===16.1875) {
    changed++;
    e.faces.up.uv[1]=16;
  }
  assert.equal(changed,1);
  for(const root of roots.slice(1))assert.deepEqual(resolve(root,id),stock);
}
const tints=[11108686,14730892,9132587].map(v=>[v>>16,v>>8&255,v&255]);
function cart(inverted,open) {
  const id=prefix+(inverted?'bm_inverted_cart':'toutatis_cart');
  const definition=resolve(roots[0],id);
  for(const e of definition.elements)if(e.faces.up?.texture==='#1')e.faces.up.uv[1]=16;
  const poses=[{definition,tints}];
  for(let i=0;i<4;i++) {
    const hinge=inverted?[-.60625+i*.734375,1.0375,.7625]:
      [i<2?-.7203125:.6546875,1.5421875,i===1||i===2?1.1:-.0375];
    const origin=hinge.map(v=>v*16);
    const bars=resolve(roots[0],id+'_bars_'+i);
    for(const e of bars.elements)e.rotation=[e.rotation,
      {axis:inverted?'x':'z',angle:open?105:0,origin}].filter(Boolean);
    poses.push({definition:bars,tints});
  }
  return poses;
}
strip(roots,[cart(true,false),cart(true,true),cart(false,false),cart(false,true),
  [{model:prefix+'toutatis_front',tints}]],out,246);
const fin=resolve(roots[0],prefix+'coaster_fin');
delete fin.__comment;
fin.elements.find(e=>e.name==='rim_n').faces.north.texture='#red';
fin.elements.find(e=>e.name==='rim_s').faces.south.texture='#blue';
for(const root of roots.slice(1))assert.deepEqual(resolve(root,prefix+'coaster_fin'),fin);
strip(roots.slice(1),[0,180,90,270].map(y=>[{definition:fin,y}]),out.replace('.png','-fins.png'),156);
