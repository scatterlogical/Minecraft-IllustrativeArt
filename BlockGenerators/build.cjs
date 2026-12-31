const sharp=require('sharp');
const fs=require('node:fs');
const path=require('node:path');
const samples=require('./samples.cjs');
const {svg}=require('./core.cjs');
async function build() {
  for(const size of [64,128]) {
    const tiles=[];
    const repeat=[];
    let row=0;
    for(const [family,variants] of Object.entries(samples)) {
      const folder=path.join(__dirname,'out',family);
      fs.mkdirSync(folder,{recursive:true});
      let column=0;
      for(const [name,body] of Object.entries(variants)) {
        const source=svg(body,size);
        const png=await sharp(Buffer.from(source)).png().toBuffer();
        if(size===128) fs.writeFileSync(path.join(folder,name+'.svg'),source);
        fs.writeFileSync(path.join(folder,name+'-'+size+'.png'),png);
        tiles.push({input:png,left:column*(size+4),top:row*(size+4)});
        if(size===64) for(let x=0;x<3;x++) for(let y=0;y<3;y++) {
          repeat.push({input:png,left:column*196+x*64,top:row*196+y*64});
        }
        column++;
      }
      row++;
    }
    const sheet=(inputs,stride,file)=>sharp({create:{width:6*stride,height:Object.keys(samples).length*stride,
      channels:3,background:'#bfc4bb'}}).composite(inputs).png().toFile(path.join(__dirname,'out',file));
    await sheet(tiles,size+4,'proof-'+size+'.png');
    if(size===64) await sheet(repeat,196,'repeat.png');
  }
}
build().catch(error=>{console.error(error);process.exitCode=1;});

