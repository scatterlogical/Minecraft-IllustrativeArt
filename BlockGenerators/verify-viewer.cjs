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
  checkValidity(){return true}
}
const document={getElementById:()=>({remove(){}}),querySelector:s=>nodes[s]??=new Node(s),createElement:s=>new Node(s)};
document.querySelector('#size').value=128;
document.querySelector('#repeat').value=3;
const code=fs.readFileSync('out/Block-Workshop.html','utf8').split('<script>')[1].split('</script>')[0];
new Function('document','Image','Option',code)(document,Node,Node);
if(buttons.length!==48) throw Error('Expected 48 viewer presets');
for(const b of buttons){
  b.onclick();
  const svg=decodeURIComponent(nodes['#save'].href.split(',')[1]);
  if(svg!==decodeURIComponent(b.children[0].src.split(',')[1])) throw Error(b.children[1]);
  if(nodes['#error'].textContent)throw Error(b.children[1]);
  nodes['#close'].onclick();
}
