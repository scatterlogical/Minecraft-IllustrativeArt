'use strict';
// node Workshop/reviews/createaddition-models.cjs EXTRACTED_ASSETS OUTPUT PROOFS [first] [last]
// Include both pinned mod namespaces and minecraft:textures/block/smooth_stone.png in all three trees.
const path=require('node:path');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const sharp=require('sharp');
const {raster,resolve}=require('./model-check.cjs');
const [assets,folder,proof]=process.argv.slice(2,5).map(a=>path.resolve(a));
const ns='createaddition',prefix=ns+':block/';
const read=key=>JSON.parse(fs.readFileSync(path.join(assets,ns,key+'.json'),'utf8'));
const get=key=>read('models/block/'+key);
const state=key=>read('blockstates/'+key);
const part=(key,options={})=>({model:prefix+key,...options});
const rotate=(axis,angle,origin=[8,8,8])=>({axis,angle,origin});
const scenes=[];
const scene=(...objects)=>scenes.push(objects);
function join(key,values) {
  const rows=state(key).multipart.filter(row=>Object.entries(row.when).every(([k,v])=>values[k]===v));
  assert(rows.length,'No matched model for '+key);
  return rows.map(row=>row.apply);
}
function cube(key) {
  const root=get(key);
  assert.equal(root.parent,'minecraft:block/cube_all');
  const names=['up','down','north','south','east','west'];
  const faces=Object.fromEntries(names.map(n=>[n,{texture:'#all'}]));
  return part(key,{definition:{...root,elements:[{from:[0,0,0],to:[16,16,16],faces}]}});
}
function rotated(key,transform) {
  const model=key.includes(':')?key:prefix+key;
  const definition=resolve(assets,model);
  for(const box of definition.elements)box.rotation=[box.rotation,transform].filter(Boolean);
  return {model,definition};
}
function pump(angle,lower,upper) {
  const moving=state('electric_pump').variants['facing='+angle];
  const pieces=[moving];
  for(const [level,scale]of [[4,lower],[12,upper]]) {
    const definition=resolve(assets,prefix+'electric_pump/block_pump_partial');
    const [element]=definition.elements;
    for(const prop of ['from','to'])element[prop]=element[prop].map((v,i)=>v*scale+(i===1?level:8));
    for(const side of ['north','south','east','west']) {
      const face=element.faces[side];
      // This JAR uses a bare slot reference for these four faces. Resolve it for the offline helper.
      assert.equal(face.texture,'0');
      face.texture='#0';
    }
    pieces.push({...moving,definition,missing:'qa:missing'});
  }
  scene(...pieces);
}
function servo(roll) {
  const body=state('servo_motor').variants['facing=south,roll='+roll];
  const definition=resolve(assets,body.model);
  if(definition.transform) {
    assert(Math.abs(definition.transform.rotation[2]-Math.SQRT1_2)<1e-5);
    for(const box of definition.elements)box.rotation=[box.rotation,rotate('z',90)].filter(Boolean);
  }
  scene({...body,definition},rotated('create:block/bearing/top',rotate('x',90)));
}
function interfaceParts(extended,on) {
  const root='portable_energy_interface/';
  const offset=16*extended;
  const base=state('portable_energy_interface').variants['facing=up'];
  scene(base,part(root+'block_middle'+(on?'_powered':''),{offset:[0,6+offset/2,0]}),
    part(root+'block_top',{offset:[0,offset,0]}));
}
function gauge(level,width,height) {
  const parts=[];
  const root='modular_accumulator/';
  // X-axis pivot and -180 degree sweep from ModularAccumulatorRenderer.
  for(const y of [180,-90]) {
    const centre=8*(width-1);
    const offset=[y===180?-2:centre,16*(height-1),y===180?centre:-2];
    parts.push(part(root+'guage',{offset,y}),
      {...rotated(root+'dial',rotate('x',-level*180,[0,6,8])),offset,y});
  }
  return parts;
}
function accumulator(width,height,level) {
  const parts=[];
  const col=(pos,w)=>w===1?0:pos===0?1:pos===w-1?3:2;
  const row=(pos,h)=>h===1?3:pos===0?0:pos===h-1?2:1;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++)for(let z=0;z<width;z++) {
    if(x&&z&&y!==height-1)continue;
    const [body]=join('modular_accumulator',{bottom:String(y===0),top:String(y===height-1)});
    const definition=resolve(assets,body.model);
    // Apply the RECTANGLE shift to each visible UV, retaining model crops for partial side panels.
    for(const element of definition.elements) {
      for(const [side,face]of Object.entries(element.faces)) {
        let cell;
        if(side==='north'&&!z)cell=[col(width-1-x,width),row(height-1-y,height)];
        if(side==='west'&&!x)cell=[col(z,width),row(height-1-y,height)];
        if(side==='up'&&y===height-1&&face.texture==='#0')cell=[col(x,width),row(z,width)];
        if(!cell)continue;
        face.texture=definition.textures[face.texture.slice(1)]+'_connected';
        face.uv=face.uv.map((v,i)=>v/4+4*cell[i%2]);
      }
    }
    parts.push({...body,definition,offset:[16*x,16*y,16*z]});
  }
  scene(...parts,...gauge(level,width,height));
}

for(const kind of ['chocolate','honey'])for(let bites=0;bites<=6;bites++) {
  scene(...join(kind+'_cake',{bites:String(bites)}));
}
for(const vertical of [true,false]) {
  scene(state('barbed_wire').variants['facing=east,vertical='+vertical+',waterlogged=false']);
}
for(const key of ['connector','large_connector','small_light_connector']) {
  for(const powered of key==='small_light_connector'?['true','false']:['false']) {
    for(const mode of ['none','pull','push']) {
      scene(...join(key,{facing:'down',mode,powered,variant:mode==='pull'?'girder':'normal'}));
    }
  }
}
for(const powered of ['true','false'])for(const vertical of ['true','false']) {
  scene(state('redstone_relay').variants['facing=east,powered='+powered+',vertical='+vertical]);
}
for(const facing of ['up','down','north']) {
  pump(facing,0.9,1.1);
  pump(facing,1.1,0.9);
}
for(const distance of [0,0.5,1])for(const lit of [false,true])interfaceParts(distance,lit);
for(const level of [0,0.5,1]) {
  accumulator(1,1,level);
  accumulator(2,2,level);
  accumulator(3,3,level);
}
for(const facing of ['north','east','up','down']) {
  const variant='facing='+facing;
  const body=state('electric_motor').variants[variant];
  const axis={...body,model:'create:block/shaft_half'};
  scene(body,axis);
  const other={...axis,y:(axis.y||0)+180};
  if(axis.x)other.x=360-axis.x;
  scene(state('alternator').variants[variant],axis,other);
}
for(let roll=0;roll<4;roll++)servo(roll);
for(const key of ['servo_motor/item','rolling_mill/item','electric_motor/item','alternator/item',
  'portable_energy_interface/item'])scene(part(key));
scene(state('rolling_mill').variants['facing=east'],{model:'create:block/shaft',x:90,y:90},
  ...[90,270].map(y=>({model:'create:block/shaft_half',y,offset:[0,4,0]})));
scene(part('biomass_pellet_block/block',{definition:get('biomass_pellet_block/block')}));
for(const key of ['digital_adapter','electrum_block','copper_wire_casing'])scene(cube(key+'/block'));
scene(part('accumulator/block'));
for(const key of ['input_off','input_on','output_off','output_on']) {
  scene(part('redstone_connector/redstone_connector_'+key));
}
for(const facing of ['down','south']) {
  const variants=state('tesla_coil').variants;
  scene(variants['facing='+facing+',powered=false']);
  for(let step=0;step<8;step++)scene({...variants['facing='+facing+',powered=true'],step});
}

async function render() {
  fs.mkdirSync(proof,{recursive:true});
  const sets=[assets,...[128,64].map(n=>path.join(folder,'png',String(n),'assets'))];
  const side=246;
  const end=Math.min(Number(process.argv[6]||scenes.length),scenes.length);
  let count=0;
  for(let start=Number(process.argv[5]||0);start<end;start+=12) {
    const layers=[];
    const batch=scenes.slice(start,Math.min(start+12,end));
    for(const [i,objects]of batch.entries()) {
      for(const [j,tree]of sets.entries()) {
        const input=await raster(assets,tree,objects,side);
        if(objects.some(obj=>obj.missing)) {
          const data=await sharp(input).raw().toBuffer();
          for(let k=0;k<data.length;k+=4)assert(!(data[k]>100&&!data[k+1]&&data[k+2]>100),'Visible missing cap');
        }
        layers.push({input,left:(3*(i%2)+j)*side,top:Math.floor(i/2)*side});
      }
      count++;
    }
    const create={width:6*side,height:side*Math.ceil(batch.length/2),channels:4,background:'#303740'};
    await sharp({create}).composite(layers).png().toFile(path.join(proof,'views-'+start+'.png'));
  }
  console.log(count,'of',scenes.length,'three-way comparisons');
}
render().catch(error=>{console.error(error);process.exitCode=1;});
