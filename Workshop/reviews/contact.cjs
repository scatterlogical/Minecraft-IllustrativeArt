'use strict';
// Each line is one page of resource-pack PNGs. Keep filenames and image bytes off the shell command line.
const sharp=require('sharp');
const {createInterface}=require('node:readline');
sharp.concurrency(1);
sharp.cache(false);

async function render(page) {
  const {side,columns,tiles}=page;
  const width=columns*side,height=Math.ceil(tiles.length/columns)*side;
  const data=Buffer.alloc(width*height*3);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++) {
    const shade=(Math.floor(y/8)+Math.floor(x/8))%2?93:79;
    const offset=(y*width+x)*3;
    data[offset]=shade;
    data[offset+1]=shade+9;
    data[offset+2]=shade+12;
  }
  let next=0;
  async function worker() {
    while(next<tiles.length) {
      const index=next++, [png,w,h]=tiles[index];
      const input=sharp(Buffer.from(png,'base64'),{unlimited:true}).ensureAlpha();
      if(w&&h)input.extract({left:0,top:0,width:w,height:h});
      const pixels=await input.resize(side-2,side-2,{fit:'contain',background:'#00000000'})
        .toColourspace('srgb').raw().toBuffer();
      const left=index%columns*side+1,top=Math.floor(index/columns)*side+1;
      for(let y=0;y<side-2;y++)for(let x=0;x<side-2;x++) {
        const source=4*(y*(side-2)+x),target=3*((y+top)*width+x+left);
        const a=pixels[source+3]/255;
        for(let c=0;c<3;c++)data[target+c]=Math.round(pixels[source+c]*a+data[target+c]*(1-a));
      }
    }
  }
  await Promise.all(Array.from({length:4},worker));
  const webp=await sharp(data,{raw:{width,height,channels:3}}).webp({quality:84,effort:2}).toBuffer();
  return webp.toString('base64');
}

async function main() {
  const input=createInterface({input:process.stdin});
  for await(const line of input)process.stdout.write(await render(JSON.parse(line))+'\n');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
