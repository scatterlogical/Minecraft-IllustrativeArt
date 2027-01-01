const fs=require('node:fs');
const path=require('node:path');
const families=['rock','ore','masonry','timber','foliage','panel','frame','device',
  'soil','granular','cover','cut','crystal',
  'ceramic','glass','fluid','layers','edges',
  'pipe','mechanical','storage','tank','control','fastener','structure','mesh',
  'textile','vegetation','organic','relief','magic','weathering',
  'connected','joinery','machinery','electrical','lighting','industrial'];
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
let scripts='const modules={}; const require=name=>modules[name];\n';
for(const name of ['core','surface','hardware','ribbon','assembly','spur',...families,'studies']) {
  scripts+='(function(module){\n'+read(name+'.cjs')+'\nmodules["./'+name+'.cjs"]=module.exports;})({});\n';
}

const defaults={};
for(const name of families) {
  const fn=require('./'+name+'.cjs');
  const params=fn.toString().split('function '+name+'({')[1].split('}={}')[0];
  const fields=params.replace(/host=rock\(\)|casing=panel\(.*?\)|fill=''/g,"omittedBody=''")
    .replace(/(\w+)=/g,'$1:');
  const values=Function('return ({'+fields+'})')();
  delete values.omittedBody;
  if(name==="rock") delete values.aggregate;
  defaults[name]=values;
}
scripts+='const defaults='+JSON.stringify(defaults)+';\n';
scripts+='const families='+JSON.stringify(families)+';\n';
scripts+=read('viewer.js')+'\n';
scripts+=read('samples.cjs').replaceAll("=require('./","=capture('./").
  replace('module.exports=samples;','start(samples);');
const image=fs.readFileSync(path.join(__dirname,'out','Block-Workshop.png')).toString('base64');
const fallback='<div id="fallback"><p>Open locally with JavaScript enabled for interactive editing.</p>'+
  '<img style="width:100%" alt="All 228 presets" src="data:image/png;base64,'+image+'"></div>';
const html=read('viewer.html').replace('<div id="fallback"></div>',fallback).replace('/*bundle*/',()=>scripts);
fs.writeFileSync(path.join(__dirname,'out','Block-Workshop.html'),html);

