'use strict';
// node Workshop/reviews/shield-walls.cjs out/rftoolsbuilder/png/128 output.png
const sharp=require('sharp');
const path=require('node:path');
async function proof(root,file) {
  const layers=[],size=128;
  for(const [j,family]of ['shield','shieldstripes'].entries())for(let k=0;k<3;k++) {
    const phase=[0,j?3:20,j?7:50][k];
    for(let x=0;x<3;x++)for(let y=0;y<2;y++) {
      const tile=((1-y)&1)*2+((x+1)&1);
      const image=sharp(path.join(root,'assets/rftoolsbuilder/textures/block',family,'shield'+tile+'.png'));
      const {width:w}=await image.metadata();
      const input=await image.extract({left:0,top:phase*w,width:w,height:w}).resize(size,size,{kernel:'nearest'})
        .linear([0.47,0.92,1,1],[0,0,0,0]).png().toBuffer();
      layers.push({input,left:(x+3*k)*size,top:(y+2*j)*size});
    }
  }
  const create={width:9*size,height:4*size,channels:4,background:'#252434'};
  return sharp({create}).composite(layers).png().toFile(file);
}
if(require.main===module)proof(...process.argv.slice(2));
