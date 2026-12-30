// Feed the actual local viewer script a small DOM fixture built from the embedded gallery pages.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const path=require('node:path')
const markup=fs.readFileSync(path.join(__dirname,'gallery.template'),'utf8')
const pages=JSON.parse(fs.readFileSync(0,'utf8')).map(row=>{
 const figures=row.sizes.map(size=>({dataset:{size},hidden:false}))
 return {dataset:{group:row.group},textContent:row.text.join(''),hidden:true,querySelectorAll:()=>figures}
})
const select=values=>({
 value:values[0],options:values.map(value=>({value,disabled:false})),
 get selectedIndex(){return values.indexOf(this.value)}
})
const elements={
 section:select(['World','Inventory','Interfaces']),view:select(['','stock','64x','128x']),
 match:{},position:{},next:{},prev:{},query:{value:''}
}
const document={
 getElementById:id=>elements[id],querySelectorAll:()=>pages,
 addEventListener:(name,callback)=>{document[name]=callback}
}
vm.runInNewContext(markup.split('<script>')[1].split('</script>')[0],{document,window:{scrollY:0}})
const visible=()=>pages.filter(page=>!page.hidden)
for(const option of elements.section.options){
 const matches=pages.filter(page=>page.dataset.group===option.value)
 assert.equal(option.disabled,!matches.length)
 if(!matches.length)continue
 elements.section.value=option.value
 elements.section.onchange()
 assert.deepEqual(visible(),[matches[0]])
 elements.prev.onclick()
 assert.deepEqual(visible(),matches.slice(-1))
 document.keydown({key:'ArrowRight',target:{tagName:'BODY'}})
 assert.deepEqual(visible(),[matches[0]])
 elements.query.value='no-such-mod-in-the-gallery'
 elements.query.oninput()
 assert.equal(visible().length,0)
 elements.query.value=matches[0].textContent.slice(0,12)
 elements.query.oninput()
 assert.deepEqual(visible(),[matches[0]])
 assert.equal(elements.view.disabled,option.value==='Inventory')
 assert.equal(elements.view.options[1].disabled,option.value!=='World')
 for(const choice of elements.view.options){
  if(elements.view.disabled||choice.disabled)continue
  elements.view.value=choice.value
  elements.view.onchange()
  const figures=visible()[0].querySelectorAll('figure')
  assert.equal(figures.filter(item=>!item.hidden).length,choice.value?1:figures.length)
 }
}
