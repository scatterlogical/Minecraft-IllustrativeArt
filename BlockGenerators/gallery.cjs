const fs=require('node:fs');
const path=require('node:path');
const families=['rock','ore','masonry','timber','foliage','panel','frame','device'];
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
let scripts='const modules={}; const require=name=>modules[name];\n';
for(const name of ['core',...families]) {
  scripts+='(function(module){\n'+read(name+'.cjs')+'\nmodules["./'+name+'.cjs"]=module.exports;})({});\n';
}

const defaults={};
for(const name of families) {
  const fn=require('./'+name+'.cjs');
  const params=fn.toString().split('function '+name+'({')[1].split('}={}')[0];
  const fields=params.replace(/host=rock\(\)|casing=panel\(.*?\)|fill=''/g,"base=''")
    .replace(/(\w+)=/g,'$1:');
  const values=Function('return ({'+fields+'})')();
  delete values.base;
  defaults[name]=values;
}
scripts+='const defaults='+JSON.stringify(defaults)+';\n';
scripts+='const families='+JSON.stringify(families)+';\n';
scripts+=read('viewer.js')+'\n';
scripts+=read('samples.cjs').replaceAll("=require('./","=capture('./").
  replace('module.exports=samples;','start(samples);');
const image=fs.readFileSync(path.join(__dirname,'out','Block-Workshop.png')).toString('base64');
const fallback='<div id="fallback"><p>Open locally with JavaScript enabled for interactive editing.</p>'+
  '<img style="width:100%" alt="All 48 materials" src="data:image/png;base64,'+image+'"></div>';
const html=read('viewer.html').replace('<main>','<main>'+fallback).replace('/*bundle*/',()=>scripts);
fs.writeFileSync(path.join(__dirname,'out','Block-Workshop.html'),html);
