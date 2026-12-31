const sharp=require('sharp');
const samples=require('./samples.cjs');
const path=require('node:path');
const tiles=[];
let labels='';
function text(x,y,size,value,color,weight=400) {
  labels+='<text x="'+x+'" y="'+y+'" font-family="Lato,sans-serif" font-size="'+size+
    '" fill="'+color+'" font-weight="'+weight+'">'+value+'</text>';
}
text(24,42,26,'Block workshop','#faefdd',700);
text(694,39,14,'WORLDS    /    128x','#92caba',700);
let y=66;
for(const [family,variants] of Object.entries(samples)) {
  let x=24;
  text(x,y+13,16,family.toUpperCase(),'#92caba',700);
  for(const name of Object.keys(variants)) {
    labels+='<rect x="'+x+'" y="'+(y+24)+'" width="128" height="128" fill="#98a39c"/>';
    tiles.push({input:path.join(__dirname,'out',family,name+'-128.png'),left:x,top:y+24});
    text(x,y+172,15,name,'#f0eada');
    x+=142;
  }
  y+=194;
}
const header='<svg xmlns="http://www.w3.org/2000/svg" width="886" height="' + (y+8) + '">';
sharp(Buffer.from(header+'<rect width="886" height="' + (y+8) + '" fill="#192126"/>'+labels+'</svg>'))
  .composite(tiles).png().toFile(path.join(__dirname,'out','Block-Workshop.png'));

