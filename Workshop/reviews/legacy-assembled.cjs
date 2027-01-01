'use strict';
// node Workshop/reviews/legacy-assembled.cjs <output-directory> after legacy-raster.cjs
const assert=require('node:assert/strict');
const path=require('node:path');
const sharp=require('sharp');
const {layouts}=require('../../BlockGenerators/extension/layouts.cjs');
const fusion=require('../../Packs/rechiseled/meta/fusion.json');
const output=process.argv[2];
assert(output);
async function assemble(size){
  const images=[];
  const png=(ns,key)=>path.join(output,'png',String(size),'assets',ns,'textures','block',key+'.png');
  const add=(x,y,input)=>images.push({input,left:x*size,top:y*size});
  const crop=(input,x,y,w=1,h=1)=>sharp(input).extract({
    left:x*size,top:y*size,width:w*size,height:h*size
  }).png().toBuffer();
  async function arrangement(key,x,y){
    const file=png('rechiseled',key);
    const layout=fusion[key];
    const [columns,,masks]=layouts[layout[0].toUpperCase()+layout.slice(1)];
    for(let row=0;row<3;row++)for(let col=0;col<3;col++){
      const sides=[row>0,col<2,row<2,col>0];
      let mask=sides.reduce((v,on,index)=>on?v|(1<<index):v,0);
      if(layout==='horizontal')mask&=10;
      if(layout==='vertical')mask&=5;
      if(layout==='simple')mask|=240;
      if(layout==='full')for(let i=0;i<4;i++){
        if(sides[i]&&sides[(i+1)%4])mask|=16<<i;
      }
      if(layout==='pieced'){
        for(let i=0;i<4;i++){
          const selected=mask&((1<<i)|(1<<((i+1)%4)));
          const slot=masks.indexOf((selected&5)&&(selected&10)?255:selected&5?5:selected?10:0);
          const u=i<2?.5:0,v=i===1||i===2?.5:0;
          add(x+col+u,y+row+v,await crop(file,slot+u,v,.5,.5));
        }
      }else{
        const slot=masks.indexOf(mask);
        assert(slot!==-1);
        add(x+col,y+row,await crop(file,slot%columns,Math.floor(slot/columns)));
      }
    }
  }
  await arrangement('acacia_planks_brick_pattern',0,0);
  await arrangement('acacia_planks_flooring',3,0);
  await arrangement('amethyst_block_pillar_end',6,0);
  await arrangement('copper_block_pillar_side',0,3);
  await arrangement('andesite_bricks',3,3);
  for(let x=0;x<2;x++)for(let y=0;y<2;y++){
    add(6+x,3+y,await crop(png('createthrusters','smart_vault/vault_front_medium'),1+x*2,2*y));
    add(9+x,y,png('modern_industrialization','deepslate_uranium_ore'));
    add(9+x,y+2,png('silentgear','netherwood_planks'));
  }
  for(const [i,layer] of ['main','accent'].entries()){
    const file=png('sophisticatedstorage','limited_barrel_3_top_tintable_'+layer);
    add(8,3,await sharp(file).tint(i?'#b57338':'#74b4c3').png().toBuffer());
  }
  for(const key of ['limited_oak_barrel_3_top','diamond_barrel_top'])add(8,4,png('sophisticatedstorage',key));
  for(const [i,k] of ['assembler','distillation_tower','coke_oven'].entries()){
    for(const [j,suffix] of ['','_active'].entries()){
      add(6+i,5+j,png('modern_industrialization','steel_machine_casing'));
      add(6+i,5+j,await crop(png('modern_industrialization','machines/'+k+'/overlay_front'+suffix),0,0));
    }
  }
  add(9,4,png('silentgear','netherwood_door_top'));
  add(9,5,png('silentgear','netherwood_door_bottom'));
  for(const [i,key] of ['salvager_top','grinder_block'].entries()){
    add(10,4+i,await crop(png(i?'oritech':'silentgear',key),0,0));
  }
  for(let i=0;i<11;i++){
    const input=png('sgearmetalworks','uru_metal_block');
    const frame=i===10?138:i*13;
    add(i/2,6,await crop(input,0,frame/2,.5,.5));
  }
  const canvas={width:11*size,height:7*size,channels:4,background:'#2a2931'};
  await sharp({create:canvas}).composite(images).png().toFile(path.join(output,'assembled-'+size+'.png'));
}
(async()=>{for(const size of [128,64])await assemble(size);})();
