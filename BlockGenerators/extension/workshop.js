const {entries,layouts,profiles}=load('catalog');
const {verify,sample}=load('uv');
const sheet=load('sheet');
const $=id=>document.getElementById(id);
const groups=[...new Set(entries.map(e=>e.family))];
const introductions=[
  'Compare neighbours, then inspect the indexed atlas. Each occupied cell is 128 x 128 pixels.',
  'One continuous 128 x 256 drawing. Select either half to inspect the cut or export its texture.',
  'Follow the same seed through eight stages. The transparent ground plane stays fixed.',
  'Compare closed and open fronts with matching frames and hardware.',
  'Check rail alignment in a loop. The curve joins the south and east edges at zero rotation.',
  'Inspect mortar, chips and grain across repeated tile boundaries.',
  'Nine faces form one shell. Inspect edge direction, corner hardware and the central port.',
  'The first four presets use MoreMachine model UVs. Compare the sampled areas with the raw texture pair.',
  'Six diagnostic cases. Only Correct should pass on the default profiles. The table measures decoded pixels.'
];
const fields={layout:Object.keys(layouts),surface:['window','smoke','plate','planks','stone','brick'],
  angle:[0,90,180,270],profile:Object.keys(profiles),width:[5,23],depth:[10,46],boards:[3,8],stage:[0,7],
  seed:[1,999],density:[3,10],rows:[2,4],ties:[4,7],gauge:[50,80],wear:[0,1,0.01],variation:[0,48],threshold:[1,128]};
const edits=entries.map(e=>({...e.p}));
const url=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
const make=(tag,parent)=>parent.appendChild(document.createElement(tag));
let current=0,version=0,raw,visible,selection;
const view=$('view'),part=$('part');
function putOptions(node,values) {
  node.replaceChildren(...values.map((v,i)=>new Option(v,String(i))));
}
function sampled(tiles,uv) {
  return [tiles[0].map(body=>sample(body,uv))];
}
function choose(index) {
  current=index;
  const group=Math.floor(index/6),entry=entries[index],p=edits[index];
  $('tabs').replaceChildren();
  groups.forEach((name,i)=>{
    const b=make('button',$('tabs'));
    b.textContent=name;
    b.setAttribute('aria-pressed',group===i);
    b.onclick=()=>choose(i*6);
  });
  $('intro').textContent=introductions[group];
  $('cards').replaceChildren();
  const siblings=entries.slice(group*6,group*6+6);
  siblings.forEach((e,i)=>{
    const k=group*6+i;
    const b=make('button',$('cards'));
    b.setAttribute('aria-pressed',index===k);
    const box=make('div',b);
    box.className='art';
    const {tiles,view,uv}=e.draw(edits[k]);
    make('img',box).src=url(sheet(uv?sampled(tiles,uv.at(-1)):view||tiles));
    make('span',b).textContent=e.name;
    b.onclick=()=>choose(k);
  });
  $('title').textContent=entry.name;
  const data=entry.draw(p);
  putOptions(view,data.uv?['Sampled pair','Raw pair','Off','On']:['Assembly','Cell','Repeat 3 x 3',
    ...(data.sequence?['Sequence']:[]),...(data.view?['Atlas']:[])]);
  $('controls').replaceChildren();
  for(const key of entry.fields) {
    if(key==='rows'&&p.style!=='Drawers') continue;
    const label=make('label',$('controls'));
    label.textContent=key;
    const choices=fields[key]||siblings.map(e=>e.p[key]);
    const select=key==='angle'||typeof p[key]==='string'&&!/^[a-f0-9]{6}$/i.test(p[key]);
    const input=make(select?'select':'input',label);
    const out=make('output',label);
    if(select) {
      for(const value of choices) input.add(new Option(value,value));
      input.value=p[key];
    } else if(typeof p[key]==='boolean') {
      input.type='checkbox';input.checked=p[key];
    } else if(typeof p[key]==='string') {
      input.type='color';input.value='#'+p[key];
    } else {
      input.type='range';
      [input.min,input.max,input.step]=[choices[0],choices[1],choices[2]||1];
      out.value=input.value=p[key];
    }
    input.oninput=()=>{
      if(input.type==='checkbox') p[key]=input.checked;
      else if(typeof p[key]==='number') {
        p[key]=+input.value;
        if(!select) out.value=p[key];
      } else p[key]=input.value.replace('#','');
      if(key==='style'&&group===3) choose(index);
      else update();
    };
  }
  $('hint').textContent=data.uv?'Left is off. Right is on. Threshold is the minimum visible channel change.'+
    ' A passing pair changes every declared region, keeps its alpha mask and leaves other pixels alone.':
    'PNG and SVG save the current view. Full sheet saves the source cells at 128x each. Changes stay in this tab.';
  update(true);
}
function raster(svg) {
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>{
      const canvas=document.createElement('canvas');
      canvas.width=img.width;canvas.height=img.height;
      canvas.getContext('2d').drawImage(img,0,0);
      resolve(canvas);
    };
    img.onerror=reject;img.src=url(svg);
  });
}
async function update(reset=false) {
  const token=++version;
  const entry=entries[current],p=edits[current],mode=view.selectedOptions[0].text;
  const {tiles,view:assembly,sequence,uv}=entry.draw(p);
  const previous=reset?-1:part.selectedIndex;
  const cells=tiles.flat();
  const labels=uv?uv.map(v=>'UV '+v.join(', ')):cells.map((tile,i)=>{
    if(p.layout==='Athena') return load('layouts').pieces[i];
    if(entry.family==='Continuous doors') return i?'Lower':'Upper';
    return (i%tiles[0].length+1)+' / '+(Math.floor(i/tiles[0].length)+1)+(tile?'':' (empty)');
  });
  putOptions(part,labels);
  part.selectedIndex=previous>=0&&previous<labels.length?previous:uv?labels.length-1:tiles.length===3?4:0;
  part.hidden=!['Sampled pair','Cell','Repeat 3 x 3'].includes(mode);
  const i=part.selectedIndex;
  let rows=assembly||tiles;
  if(mode==='Atlas') rows=tiles;
  if(mode==='Sampled pair') rows=sampled(tiles,uv[i]);
  if(mode==='Off'||mode==='On') rows=[[cells[mode==='Off'?0:1]]];
  if(mode==='Cell') rows=[[cells[i]]];
  if(mode==='Repeat 3 x 3') rows=Array.from({length:3},()=>Array(3).fill(cells[i]));
  if(mode==='Sequence') rows=sequence();
  raw=sheet(tiles);visible=sheet(rows);
  selection=entry.name+'-'+mode.replaceAll(' ','-');
  $('result').replaceChildren();
  const canvas=await raster(visible);
  if(version!==token) return;
  const preview=$('preview');
  preview.width=canvas.width;preview.height=canvas.height;
  preview.getContext('2d').drawImage(canvas,0,0);
  $('caption').textContent=canvas.width+' x '+canvas.height+' px'+(uv?'  /  '+p.profile:
    p.layout?'  /  '+p.layout+'  /  '+cells.filter(Boolean).length+' occupied slots':'');
  const thumb=uv?sampled(tiles,uv.at(-1)):assembly||tiles;
  $('cards').querySelector('[aria-pressed=true] img').src=url(sheet(thumb));
  $('local').hidden=!uv;
  if(!uv) return;
  if(reset||$('regions').dataset.profile!==p.profile) {
    $('regions').value=JSON.stringify(uv);
    $('regions').dataset.profile=p.profile;
    $('localResult').replaceChildren();
  }
  const data=(await raster(raw)).getContext('2d');
  if(version!==token) return;
  const result=verify(data.getImageData(0,0,128,128).data,data.getImageData(128,0,128,128).data,
    128,128,uv,p.threshold);
  report(result,$('result'));
}
function report(result,panel) {
  const pass=result.all&&!result.outside&&!result.results.some(r=>r.mask);

  panel.className=pass?'':'warn';
  panel.textContent=(pass?'PASS':'FAIL')+' / '+result.inside+' changed inside, '+result.outside+' outside';
  const table=make('table',panel);
  for(const row of [['UV rectangle','Changed','Alpha flips'],...result.results.map(r=>
    [r.uv.join(', '),r.changed+' / '+r.count,r.mask])]) {
    const tr=make('tr',table);
    for(const value of row) make('td',tr).textContent=value;
  }
}
function save(name,href) {
  const a=document.createElement('a');a.href=href;a.download=name;a.click();
}
$('reset').onclick=()=>{edits[current]={...entries[current].p};choose(current)};
$('png').onclick=async()=>save(selection+'.png',(await raster(visible)).toDataURL());
$('svg').onclick=()=>save(selection+'.svg',url(visible));
$('sheet').onclick=async()=>save(entries[current].name+'-sheet.png',(await raster(raw)).toDataURL());
$('recipe').onclick=()=>save(selection+'.json','data:application/json,'+encodeURIComponent(JSON.stringify({
  family:entries[current].family,name:entries[current].name,options:edits[current]},null,2)));
view.onchange=part.onchange=()=>update();
async function readFile(id) {
  const file=$(id).files[0];
  if(!file||file.type!=='image/png') throw Error('Choose both PNG files.');
  const image=await createImageBitmap(file);
  const canvas=document.createElement('canvas');
  canvas.width=image.width;canvas.height=image.height;
  const context=canvas.getContext('2d');
  context.drawImage(image,0,0);
  image.close();
  return context.getImageData(0,0,canvas.width,canvas.height);
}
$('check').onclick=async()=>{
  const panel=$('localResult');
  try {
    const regions=JSON.parse($('regions').value);
    if(!Array.isArray(regions)||!regions.every(r=>Array.isArray(r)&&r.length===4)) {
      throw Error('Use a list such as [[0,0,6,2],[4,1,5,2]].');
    }
    const [a,b]=await Promise.all(['before','after'].map(readFile));
    if(a.width!==b.width||a.height!==b.height) throw Error('Sprite sizes differ.');
    report(verify(a.data,b.data,a.width,a.height,regions,edits[current].threshold),panel);
  } catch(error) {
    panel.textContent=error.message;
  }
};
choose(0);
