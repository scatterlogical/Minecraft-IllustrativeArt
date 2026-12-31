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
if(buttons.length!==156) throw Error('Expected 156 viewer presets');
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

for(const button of buttons.slice(0,48)){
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
