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
const materials=['stone','planks','iron','brick','glaze','glass','lava','earth','vein','empty','solid'];
Object.assign(sets,{growth:['grass','snow','moss'],finish:['polished','pillar','seal','coffer'],
  habit:['cluster','jewel','matrix'],pattern:['clay','petal','star','curl','knot'],
  glazing:['clear','leaded','armoured','stained','frost'],base:materials,overlay:materials,
  shape:['full','gem','face','sash','vent','arch']});
Object.assign(limits,{pebbles:[0,20],roots:[0,15],furrows:[0,7],stones:[0,60],grit:[0,45],bands:[2,9],
  height:[14,112],thickness:[2,30],opacity:[0,1,0.01],phase:[0,1,0.01],bubbles:[0,28],inset:[0,55]});
Object.assign(sets,{
  fitting:['union','valve','cable','glass','duct'],part:['gear','pinion','wheel','bearing','axle','shaft'],
  container:['barrel','lid','crate','chest','drawer'],vessel:['reservoir','port','sight','open','caged'],
  instrument:['gauge','dial','switch','button','indicator','lamp'],
  hardware:['hinge','bracket','strap','rivet','nut','screw'],
  member:['truss','cross','girder','beam','ladder','scaffold'],weave:['diamond','grid','bars','vent','cage']
});
Object.assign(limits,{moss:[0,1,0.01],bore:[18,46],teeth:[6,20],spokes:[3,8],hub:[12,24],marks:[4,16],
  heads:[2,7],span:[12,30],rungs:[1,6],pitch:[2,10],wire:[3,12]});
const storageKey=id=>'block-workshop-2/'+id;
function saved(id) {
  try{return JSON.parse(localStorage.getItem(storageKey(id)))||{};}catch{return {};}
}
const urlFor=body=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(require('./core.cjs').svg(body));
let latest,clock;
function stop() {
  clearInterval(clock);
  clock=null;
  $('#play').textContent='Play';
}
function inspect(family,name,body,thumb) {
  stop();
  const {file,options}=calls.get(body);
  const key=file.slice(2,-4);
  const id=family+'/'+name;
  const params=structuredClone({...defaults[key],...options,...saved(id)});
  const edits=saved(id);
  const fields=$('#fields');
  fields.replaceChildren();
  $('strong').textContent=family+' / '+name;
  function refresh(field) {
    try {
      const url=urlFor(require(file)(params));
      const preview=new Image();
      preview.onload=()=>{
        if(preview!==latest) return;
        const canvas=document.createElement('canvas');
        canvas.width=canvas.height=128;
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
      $('#png').download=family+'-'+name+'-128.png';
      $('#error').textContent='';
      if(field) {
        thumb.src=url;
        edits[field]=params[field];
        try{localStorage.setItem(storageKey(id),JSON.stringify(edits));}
        catch{$('#note').textContent='Storage is unavailable. Export your edits before closing.';}
      }
    } catch(error) {$('#error').textContent=error.message;}
  }
  const phaseFields=[];
  function updateVisibility() {
    const {part,instrument,member,hardware,fitting}=params;
    const visibility={
      mechanical:{teeth:['gear','pinion'].includes(part),spokes:part!=='shaft',trim:true},
      control:{level:['gauge','dial'].includes(instrument),marks:['gauge','dial'].includes(instrument),
        active:instrument!=='gauge'},
      structure:{rungs:['ladder','scaffold'].includes(member)},
      fastener:{heads:hardware==='strap'},
      pipe:{band:fitting!=='union'}
    }[key];
    if(visibility) for(const label of fields.children) label.hidden=visibility[label.htmlFor.slice(6)]===false;
  }
  for(const [field,value] of Object.entries(params)) {
    if(['fill','host','casing'].includes(field)) continue;
    if(field==='farmland'||(field==='moisture'&&!params.farmland)) continue;
    if(params.farmland&&['grit','bands','bend','segmented'].includes(field)) continue;
    const label=document.createElement('label');
    label.textContent=field[0].toUpperCase()+field.slice(1).replace(/[A-Z]/g,c=>' '+c.toLowerCase());
    fields.append(label);
    label.htmlFor="param-"+field;
    if(Array.isArray(value)) {
      value.forEach((flag,index)=>{
        const box=document.createElement('input');
        box.type='checkbox';box.checked=flag;box.title=['Top','Right','Bottom','Left'][index];
        box.onchange=()=>{value[index]=box.checked;refresh(field);};
        label.append(box);
      });
      continue;
    }
    const choices=typeof value==='boolean'?null:sets[field];
    const input=document.createElement(choices?'select':'input');
    input.id=label.htmlFor;
    if(choices) {
      for(const item of choices) input.add(new Option(item,item));
      input.value=value;
    } else if(typeof value==='boolean') {
      input.type='checkbox';input.checked=value;
    } else if(typeof value==='number') {
      const custom={crystal:{count:[1,7],spread:[0,60]},cover:{density:[10,64],height:[10,72]},
        granular:{stones:[params.farmland?1:0,60],moisture:[0,1,0.01]},
        fastener:{width:[15,29]},soil:{count:[4,35]},glass:{width:[2,18]},ceramic:{width:[1,12]}};
      const [min,max,step]=custom[key]?.[field]||limits[field];
      input.type='number';input.min=min;input.max=max;input.step=step||(floats.split(' ').includes(field)?0.01:1);
      input.value=value;
      const slider=input.cloneNode();
      slider.id=input.id+"-range";
      slider.type='range';slider.value=value;
      slider.setAttribute('aria-label',field);
      slider.oninput=()=>{input.value=slider.value;input.oninput();};
      input.onchange=()=>{slider.value=input.value;};
      label.append(slider);
      if(field==='phase') phaseFields.push(input,slider);
    } else {
      input.type='color';input.value='#'+(value||'5b9980');
    }
    label.append(input);
    input.oninput=()=>{
      if(!input.checkValidity()||input.value==='') return;
      params[field]=typeof value==='number'?Number(input.value):input.type==='checkbox'?input.checked:
        input.value.replace('#','');
      refresh(field);
      updateVisibility();
    };
  }
  updateVisibility();
  $('#play').hidden=!['fluid','tank'].includes(key);
  $('#play').onclick=()=>{
    if(clock) return stop();
    $('#play').textContent='Pause';
    clock=setInterval(()=>{
      params.phase=(Math.round(params.phase*100)+2)%100/100;
      phaseFields.forEach(el=>el.value=params.phase);
      refresh();
    },65);
  };
  $('#reset').onclick=()=>{
    try{localStorage.removeItem(storageKey(id));}catch{}
    thumb.src=urlFor(body);
    inspect(family,name,body,thumb);
  };
  for(const selector of ['#repeat','#back']) $(selector).oninput=()=>refresh();
  refresh();
  if(!$('dialog').open) $('dialog').showModal();
  $('dialog').scrollTop=0;
}
function start(data) {
  $('#close').onclick=()=>$('dialog').close();
  $('dialog').onclose=stop;
  const rows=[];
  for(const [family,variants] of Object.entries(data)) {
    if([0,8,16,18].includes(rows.length)) {
      const label=document.createElement('small');
      label.textContent=({0:'Machinery',8:'Materials',16:'Tools',18:'Original set'})[rows.length];
      $('menu').append(label);
    }
    const heading=document.createElement('h2');
    heading.textContent=family;
    heading.id='row'+rows.length;
    const link=document.createElement('a');
    link.href='#'+heading.id;
    link.textContent=family;
    $('menu').append(link);
    $('#jump').add(new Option(family,heading.id));
    const section=document.createElement('section');
    $('main').append(heading,section);
    const buttons=[];
    rows.push({heading,section,buttons,link});
    for(const [name,body] of Object.entries(variants)) {
      const button=document.createElement('button');
      const image=new Image();
      const {file,options}=calls.get(body);
      image.src=urlFor(require(file)({...options,...saved(family+'/'+name)}));
      button.append(image,name);
      button.onclick=()=>inspect(family,name,body,image);
      section.append(button);
      buttons.push({button,words:(family+' '+name).toLowerCase()});
    }
  }
  $('#search').oninput=()=>{
    const query=$('#search').value.trim().toLowerCase();
    for(const row of rows) {
      for(const {button,words} of row.buttons) button.hidden=!words.includes(query);
      const hidden=row.buttons.every(item=>item.button.hidden);
      row.heading.hidden=row.section.hidden=row.link.hidden=hidden;
    }
    $('#empty').hidden=rows.some(row=>!row.heading.hidden);
    scrollTo(0,0);
  };
  $('#jump').onchange=()=>document.getElementById($('#jump').value).scrollIntoView();
  function highlight(){
    const row=rows.filter(r=>!r.heading.hidden&&r.heading.getBoundingClientRect().top<150).at(-1);
    for(const r of rows) r.link.classList.toggle('active',row===r);
  }
  window.addEventListener('scroll',highlight);
  highlight();
}
