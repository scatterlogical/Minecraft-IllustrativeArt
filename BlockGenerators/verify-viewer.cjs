const fs=require('fs');
const nodes={};
const buttons=[];
class Node {
  constructor(tag) {this.tag=tag;this.style={};this.children=[];if(tag==='button')buttons.push(this);}
  append(...args) {this.children.push(...args)}
  replaceChildren(){this.children=[]}
  showModal(){this.open=true}
  close(){this.open=false}
  add(){}
  cloneNode(){return new Node("input")}
  setAttribute(){}
  getBoundingClientRect(){return {top:0}}
  classList={toggle(){}};
  checkValidity(){return true}
}
const document={getElementById:()=>({remove(){}}),querySelector:s=>nodes[s]??=new Node(s),createElement:s=>new Node(s)};
document.querySelector('#size').value=128;
document.querySelector('#repeat').value=3;
const code=fs.readFileSync('out/Block-Workshop.html','utf8').split('<script>')[1].split('</script>')[0];
new Function("document","Image","Option","window",code)(document,Node,class Option{},{addEventListener(){}});
if(buttons.length!==228) throw Error('Expected 228 viewer presets');
for(const b of buttons){
  b.onclick();
  if(b.children[1]==="Farmland") {
    const fields=nodes["#fields"].children.map(el=>el.textContent);
    if(!fields.includes("Moisture")||fields.includes("Furrows")) throw Error("Wrong farmland controls");
  }
  if(["Crucible","Chipped"].includes(b.children[1])&&!nodes["#fields"].children.some(el=>el.textContent==="Base")) {
    throw Error("Missing base selector");
  }
  const svg=decodeURIComponent(nodes['#save'].href.split(',')[1]);
  if(svg!==decodeURIComponent(b.children[0].src.split(',')[1])) throw Error(b.children[1]);
  if(nodes['#error'].textContent)throw Error(b.children[1]);
  nodes['#close'].onclick();
}

for(const button of buttons.slice(0,120)){
  button.onclick();
  const before=nodes['#save'].href;
  const depth=nodes['#fields'].children.find(label=>label.textContent==='Depth');
  const slider=depth.children[0];
  slider.value=13;
  slider.oninput();
  if(nodes['#save'].href===before||nodes['#error'].textContent) throw Error('Edit failed '+button.children[1]);
  nodes['#reset'].onclick();
  if(nodes['#save'].href!==before) throw Error('Reset failed '+button.children[1]);
  nodes['#close'].onclick();
}

for(const name of ['Straight','Cable','Elbow']) {
  const button=buttons.find(item=>item.children[1]===name);
  button.onclick();
  const field=label=>nodes['#fields'].children.find(item=>item.textContent===label);
  const junction=field('Junction').children[0];
  const ports=field('Connections').children.filter(item=>item.tag==='input');
  const original=nodes['#save'].href;
  if(junction.checked||ports.length!==4) throw Error(name+' must open as a continuous run');
  junction.checked=true;
  junction.oninput();
  if(original===nodes['#save'].href) throw Error(name+' missing junction');
  junction.checked=false;
  junction.oninput();
  const unused=ports.find(item=>!item.checked);
  unused.checked=true;
  unused.onchange();
  if(!field('Junction').hidden) throw Error('Tee should always include a junction');
  unused.checked=false;
  unused.onchange();
  if(field('Junction').hidden||original!==nodes['#save'].href) throw Error('Run was not restored');
  nodes['#close'].onclick();
}

buttons.find(button=>button.children[1]==='Mill').onclick();
const phase=nodes['#fields'].children.find(label=>label.textContent==='Phase');
const play=nodes['#play'];
if(play.hidden||phase.hidden) throw Error('Missing Mill controls');
const still=nodes['#save'].href;
play.onclick();
setTimeout(()=>{
  play.onclick();
  if(play.textContent!=='Play'||nodes['#save'].href===still) throw Error('Mill did not advance');
  nodes['#reset'].onclick();
  if(nodes['#save'].href!==still) throw Error('Mill did not reset');
  nodes['#close'].onclick();
},150);
