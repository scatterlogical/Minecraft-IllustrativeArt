const {entries}=require('./catalog.cjs');
const sheet=require('./sheet.cjs');
const {sample}=require('./uv.cjs');
const sharp=require('sharp');
(async()=>{
  const inputs=[];
  for(const [i,e] of entries.entries()) {
    const {tiles,view,uv}=e.draw(e.p);
    const rows=uv?[tiles[0].map(tile=>sample(tile,uv.at(-1)))]:view||tiles;
    const input=await sharp(Buffer.from(sheet(rows))).resize(128,128,{fit:'contain',background:'#42474a'}).png()
      .toBuffer();
    inputs.push({input,left:i%6*131,top:Math.floor(i/6)*131});
  }
  await sharp({create:{width:786,height:1179,channels:3,background:'#23262c'}}).composite(inputs)
    .png().toFile('../out/extension.png');
})();
