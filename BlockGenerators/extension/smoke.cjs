const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
class Element {
  constructor(){this.children=[];this.selectedIndex=0;}
  add(child){this.children.push(child);}
  replaceChildren(...children){this.children=children;this.selectedIndex=0;}
  appendChild(child){this.children.push(child);return child;}
  setAttribute(){}
  get selectedOptions(){return [this.children[this.selectedIndex]];}
}
class Option {
  constructor(text){this.text=text;}
}
const nodes={regions:{dataset:{}}};
const document={getElementById:id=>nodes[id]??=new Element(),createElement:()=>new Element()};
const html=fs.readFileSync(__dirname+'/../out/Assemblies.html','utf8');
const script=html.split('<script>')[1].split('</script>')[0];
const runtime=vm.createContext({document,Option,Image:class {}});
vm.runInContext(script,runtime);
for(let i=0;i<54;i++) {
  vm.runInContext('choose('+i+')',runtime);
  assert.equal(nodes.cards.children.length,6);
  assert.equal(nodes.tabs.children.length,9);
  for(let j=0;j<nodes.view.children.length;j++) {
    nodes.view.selectedIndex=j;
    nodes.view.onchange();
  }
}
console.log('All preset controls and view selectors initialised.');
