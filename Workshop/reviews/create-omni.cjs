'use strict';
const assert=require('node:assert/strict');
const sharp=require('sharp');
const {layouts,address}=require('../../BlockGenerators/create-omni.cjs');
const [folder,name,output]=process.argv.slice(2);
async function inspect() {
  const {data,info}=await sharp(folder+'/'+name+'_connected.png').ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const slots=layouts(),size=info.width/8;
  assert.equal(info.height,info.width);
  const raw={width:info.width,height:info.height,channels:4};
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++) {
    const index=Math.floor(y/size)*8+Math.floor(x/size);
    assert.equal(data[4*(y*info.width+x)+3],slots.has(index)?255:0);
  }
  const pattern=['1111','1101','1111'];
  const parts=[];
  const has=(x,y)=>Number(pattern[y]?.[x]||0);
  for(let y=0;y<3;y++)for(let x=0;x<4;x++)if(has(x,y)) {
    const joins=[has(x,y-1),has(x+1,y),has(x,y+1),has(x-1,y)];
    const diagonal=[has(x+1,y-1),has(x+1,y+1),has(x-1,y+1),has(x-1,y-1)];
    const index=address(joins,diagonal.map((v,i)=>v&joins[i]&joins[(i+1)%4]));
    const rect={left:index%8*size,top:(index>>3)*size,width:size,height:size};
    const input=await sharp(data,{raw}).extract(rect).png().toBuffer();
    parts.push({input,left:x*size,top:y*size});
  }
  const create={width:4*size,height:3*size,channels:4,background:'#283339'};
  await sharp({create}).composite(parts).png().toFile(output);
}
inspect();
