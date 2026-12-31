const calls=new Map();
function capture(file) {
  return (options={})=>{
    const body=require(file)(options);
    calls.set(body,{file,options});
    return body;
  };
}
const $=selector=>document.querySelector(selector);
const sets={form:['broad','oak','spear','star','maple'],kind:['vent','kiln','socket','tank'],
  style:['diamond','square'],angle:[0,90,180,270]};
const limits={turns:[2,8,0.05],facetsCount:[4,10],
  bend:[0,1],chipping:[0,1],seed:[0,99999],count:[4,28],stretch:[0.6,3],roughness:[0,0.6],gap:[0,0.26],
  bevel:[0.1,0.55],variation:[0,90],rounded:[0,0.4],coreLight:[-25,25],depth:[1,60],sides:[3,8],
  scale:[0.3,1.4],aspect:[0.6,1.6],tilt:[-180,180],scatter:[0.6,1],rows:[2,4,2],columns:[1,3],
  joint:[1,4],edge:[1,6],corner:[0,18],stagger:[0,0.5],weather:[0,1],cracks:[0,1],boards:[1,10],
  grain:[1,8],groove:[1,7],size:[0.4,1.6],density:[2,10],spread:[0,360],rim:[5,25],studs:[0,6],
  cut:[1,3],shine:[0,0.4],width:[5,25],plates:[0,36],slots:[1,6],level:[0,1]};
const floats='bend chipping stretch roughness gap bevel rounded scale aspect scatter stagger weather cracks '+
  'size shine level';
function inspect(family,name,body) {
  const {file,options}=calls.get(body);
  const key=file.slice(2,-4);
  const params=JSON.parse(JSON.stringify({...defaults[key],...options}));
  const fields=$('#fields');
  fields.replaceChildren();
  $('strong').textContent=family+' / '+name;
  function refresh() {
    try {
      const size=Number($('#size').value);
      const source=require('./core.cjs').svg(require(file)(params),size);
      const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(source);
      const preview=new Image();
      preview.onload=()=>{
        if(preview!==latest) return;
        const canvas=document.createElement('canvas');
        canvas.width=canvas.height=size;
        canvas.getContext('2d').drawImage(preview,0,0);
        const data=canvas.toDataURL();
        $('#wall').style.backgroundImage='url('+data+')';
        $('#png').href=data;
      };
      latest=preview;
      preview.src=url;
      $('#wall').style.backgroundSize=100/Number($('#repeat').value)+'%';
      $('#wall').style.backgroundColor=$('#back').value;
      $('#save').href=url;
      $('#save').download=family+'-'+name+'.svg';
      $('#png').download=family+'-'+name+'-'+size+'.png';
      $('#error').textContent='';
    } catch(error) {$('#error').textContent=error.message;}
  }
  for(const [field,value] of Object.entries(params)) {
    if(['fill','host','casing'].includes(field)) continue;
    const label=document.createElement('label');
    label.textContent=field;
    fields.append(label);
    if(Array.isArray(value)) {
      value.forEach((flag,index)=>{
        const box=document.createElement('input');
        box.type='checkbox';box.checked=flag;box.title=['Top','Right','Bottom','Left'][index];
        box.onchange=()=>{value[index]=box.checked;refresh();};
        label.append(box);
      });
      continue;
    }
    const input=document.createElement(sets[field]?'select':'input');
    label.append(input);
    if(sets[field]) {
      for(const item of sets[field]) input.add(new Option(item,item));
      input.value=value;
    } else if(typeof value==='boolean') {
      input.type='checkbox';input.checked=value;
    } else if(typeof value==='number') {
      const [min,max,step]=limits[field];
      input.type='number';input.min=min;input.max=max;input.step=step||(floats.split(" ").includes(field)?0.01:1);
      input.value=value;
    } else {
      input.type='color';input.value='#'+(value||'5b9980');
    }
    input.oninput=()=>{
      if(!input.checkValidity()||input.value==='') return;
      params[field]=typeof value==='number'?Number(input.value):input.type==='checkbox'?input.checked:
        input.value.replace('#','');
      refresh();
    };
  }
  $('#reset').onclick=()=>inspect(family,name,body);
  for(const id of ['#repeat','#size','#back']) $(id).oninput=refresh;
  refresh();
  if(!$('dialog').open) $('dialog').showModal();
}
let latest;
function start(data) {
  $('#close').onclick=()=>$('dialog').close();
  for(const [family,variants] of Object.entries(data)) {
    const heading=document.createElement('h2');
    heading.textContent=family;
    const section=document.createElement('section');
    $('main').append(heading,section);
    for(const [name,body] of Object.entries(variants)) {
      const button=document.createElement('button');
      const image=new Image();
      image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(require('./core.cjs').svg(body));
      button.append(image,name);
      button.onclick=()=>inspect(family,name,body);
      section.append(button);
    }
  }
}
