const fs=require('node:fs');
const path=require('node:path');
const read=name=>fs.readFileSync(path.resolve(__dirname,name),'utf8');
const modules=new Map();
function add(name) {
  if(modules.has(name)) return;
  const source=read(name+'.cjs').replace(/require\(['"](.+?)\.cjs['"]\)/g,(_,file)=>{
    const key=path.posix.join(path.posix.dirname(name),file);
    add(key);
    return "load('"+key+"')";
  });
  modules.set(name,source);
}
for(const name of ['catalog','sheet']) add(name);
let code='const modules={},load=name=>modules[name];\n';
for(const [key,source] of modules) {
  code+="(function(module){\n"+source+"\nmodules['"+key+"']=module.exports;})({});\n";
}
const html=read('workshop.html').replace('/*bundle*/',()=>code+read('workshop.js'));
fs.mkdirSync(path.join(__dirname,'../out'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'../out/Assemblies.html'),html);
