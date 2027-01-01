'use strict';
// node Workshop/reviews/neovitae-models.cjs EXTRACTED_ASSETS OUTPUT PROOFS
// Stage the BDcraft template_lantern parents under minecraft/models/block. For the themed charges also make
// the vanilla BDcraft materials available under minecraft/textures/block in all three trees.
const path=require('node:path');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const sharp=require('sharp');
const {raster}=require('./model-check.cjs');
const [assets,folder,proof]=process.argv.slice(2,5).map(a=>path.resolve(a));
const state=key=>JSON.parse(fs.readFileSync(path.join(assets,'neovitae','blockstates',key+'.json'))).variants;
const part=(name,extra={})=>({model:'neovitae:block/'+name,...extra});
const scenes=[];
function compare(names) {
  for(const name of names.split(' '))scenes.push([part(name)]);
}
compare('ara_vitae athanor athanor_lit');
scenes.push([part('athanor_lit',{y:160,step:2})]);
compare('blood_tank blood_battery blood_lantern blood_lantern_hanging demon_lantern demon_lantern_hanging');
compare('ritual_anchor ritual_anchor_lit');
compare('vitae_link spirit_cache orb_filling_link shaped_charge shaped_charge_deep aug_shaped_charge');
compare('deforester_charge deforester_charge_2 fungal_charge fungal_charge_2 veinmine_charge veinmine_charge_2');
compare('pillar_bottom pillar_mid pillar_top inversion_pillar_bottom inversion_pillar inversion_pillar_top');
for(const accented of [true,false]) {
  const suffix=accented?'_accented':'';
  scenes.push(['bottom','mid','top'].map((key,i)=>part('pillar_'+key+suffix,{offset:[0,16*i,0]})));
}
compare('sanguine_crafter_active sanguine_crafter_formed prismatic_demonite rune_2_charging');
for(const type of ['','swift_','hellforged_']) {
  const blocks=state(type+'sanguine_casing');
  const control=state('sanguine_crafter');
  assert.equal(Object.keys(blocks).length,36);
  for(const angle of [0,180]) {
    const machine=[];
    for(let x=0;x<3;x++)for(let y=0;y<2;y++)for(let z=0;z<3;z++) {
      if(x===1&&y===1&&z===1)continue;
      const selected=(x===1&&y===1&&z===0)?control['active=true,facing=north,formed=true']:
        blocks['formed=true,px='+x+',py='+y+',pz='+z];
      const offset=angle?[16*(2-x),16*y,16*(2-z)]:[16*x,16*y,16*z];
      machine.push({...selected,offset,y:angle,step:4});
    }
    scenes.push(machine);
  }
}
async function render() {
  fs.mkdirSync(proof,{recursive:true});
  const sets=[assets,...[128,64].map(n=>path.join(folder,'png',String(n),'assets'))];
  const side=204;
  const end=Math.min(Number(process.argv[6]||scenes.length),scenes.length);
  let count=0;
  for(let start=Number(process.argv[5]||0);start<end;start+=12) {
    const layers=[];
    const batch=scenes.slice(start,Math.min(start+12,end));
    for(const [i,objects]of batch.entries()) {
      for(const [j,tree]of sets.entries()) {
        const input=await raster(assets,tree,objects,side);
        layers.push({input,left:(3*(i%2)+j)*side,top:Math.floor(i/2)*side});
      }
      count++;
    }
    const create={width:6*side,height:side*Math.ceil(batch.length/2),channels:4,background:'#303740'};
    await sharp({create}).composite(layers).png().toFile(path.join(proof,'views-'+start+'.png'));
  }
  console.log(count,'of',scenes.length,'three-way comparisons');
}
render().catch(error=>{console.error(error);process.exitCode=1;});
