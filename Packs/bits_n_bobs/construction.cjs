'use strict';
const {atlas,tools}=require('./kit.cjs');
const stones={
  andesite:['918e90','706e76'],asurine:['506a90','344366'],calcite:['e9e7ed','a5aeb7'],
  crimsite:['994049','6f2435'],deepslate:['58565b','36353e'],diorite:['c2c2c6','797986'],
  dripstone:['977965','72584d'],granite:['ac765f','754c3f'],limestone:['c6c0ac','a19a89'],
  ochrum:['be9053','905244'],scorchia:['33383a','202225'],scoria:['573f39','3d2c2f'],
  tuff:['7d7e74','5c6056'],veridium:['277761','104651']
};

// Slabs and stairs cut at the half tile. Only the order changes, so the light remains at top left.
function tiles(ctx,colors,flipped) {
  const {line,place,shade}=tools(ctx);
  let body=line(0,0,16,16,shade(colors[1],-29));
  for(const x of [0,1])for(const y of [0,1]) {
    const tone=(x+y+Number(flipped))%2;
    const color=colors[tone],seed=23+8*tone+5*y;
    const tile=ctx.use('rock')({color,seed,count:5,openPlanes:true,depth:12})+
      ctx.use('surface').trim({color,depth:22,seed,width:8,chipping:.77});
    body+=place(x*8+.07,y*8+.07,7.86,7.86,tile);
  }
  return body;
}

function grating(t,mask,kind) {
  const {iron,shade,rail,stroke,clipRegion,surround}=t;
  let body='';
  if(kind!=='pipe') {
    let lattice='';
    for(let i=-6;i<=9;i++) {
      for(const dx of [-128,128]) {
        const railPath='M'+i*32+' 0l'+dx+' 128';
        lattice+=stroke(railPath,'33323c',1.4)+stroke(railPath,'625f66',1.07)+stroke(railPath,'77737a',.16);
      }
    }
    if(kind==='shaft') {
      body+='<defs><clipPath id="mesh"><path clip-rule="evenodd" d="M0 0H128V128H0ZM64 32L88 42L96 64'+
        'L88 86L64 96L40 86L32 64L40 42Z"/></clipPath></defs><g clip-path="url(#mesh)">'+lattice+'</g>';
    } else body+=lattice;
    body=clipRegion(0,0,16,16,body);
  }
  if(kind==='pipe')body+=rail(2,2,12,1,iron)+rail(2,13,12,1,iron)+rail(2,2,1,12,iron)+rail(13,2,1,12,iron);
  if(kind==='shaft')body+=collar(t);
  for(const i of [0,1,2,3]) {
    if(kind==='pipe')body+=t.turn(90*i,rail(0,0,3,2.4,iron)+rail(13,0,3,2.4,iron));
  }
  return body+surround(mask,shade(iron,10),16,true);
}

function collar(t) {
  const shape='M46 33H82L95 46V82L82 95H46L33 82V46Z';
  return t.stroke(shape,'35333c',2.5)+t.stroke(shape,'66656c',1.73)+t.stroke(shape,'838188',.52);
}

function chiseled(t,mask) {
  const color='ad8954';
  return t.plank(color,0,3)+t.surround(mask,'8e6938',10,false);
}

// The historical work sheets carry four edge stencils, an isolated face, an outline and a centre.
function stencil(ctx,t,wood) {
  const tile=wood?chiseled(t,0):grating(t,0,'plain');
  const field=wood?chiseled(t,255):grating(t,255,'plain');
  const n=wood?2:4;
  const crop=(x,y,w,h)=>t.clipRegion(x,y,w,h,tile);
  const rim=crop(0,0,16,n)+crop(0,16-n,16,n)+crop(0,n,2,16-2*n)+crop(14,n,2,16-2*n);
  const cap=crop(0,0,16,n),foot=crop(0,16-n,16,n);
  const result=ctx.sheet([[rim,crop(0,0,2,16)+crop(14,0,2,16),cap+foot,crop(0,0,2,16)+crop(14,0,2,16)],
    [field,'',rim,tile]]);
  result.body=require('../../Workshop/blocks/collection.cjs').deduplicate(result.body);
  return result;
}

function truss(t,kind) {
  const {rail,iron,stud,stroke}=t;
  // The model flips this strap on opposing faces and alternates whole blocks. The three-unit return also
  // supplies the four vertical posts. Keep the 2..5 x 1..4 end grain sample inside the diagonal.
  const girder='M5 -6L91 134';
  let body=stroke(girder,'37363f',3.16)+stroke(girder,'5c5961',2.65)+stroke('M-1 -6L85 134','88848a',.39);
  if(kind) {
    const hole=kind==='pipe'?'M22 32H74V96H22Z':'M16 50L32 33H64L80 50V78L64 95H32L16 78Z';
    body='<defs><clipPath id="braces"><path clip-rule="evenodd" d="M0 0H96V128H0Z'+hole+
      '"/></clipPath></defs><g clip-path="url(#braces)">'+body+'</g>'+
      stroke(hole,'35333c',2.4)+stroke(hole,'737177',1.7);
  }
  return body+rail(2,1,3,3,iron)+rail(12,0,3,16,iron)+stud(3.36,2.5,.74,'8a8480')+stud(9.45,13.5,.74,'8a8480');
}

function casing(t,material,gearbox=false) {
  const metal=material==='weathered'?'635048':'504d53';
  return t.panel(metal,t.shade(metal,-9))+(gearbox?t.hub(8,8,4.3,metal):'');
}
function cogSides(t,metal,mask) {
  let body='';
  for(const v of [0,10]) {
    body+=t.line(0,v,16,6,t.shade(metal,-24));
    for(let y=v;y<v+6;y+=2)body+=t.rail(0,y,16,2,metal);
    if(!(mask&8))body+=t.rail(0,v,2,6,metal)+t.stud(1,v+3,.67,t.steel);
    if(!(mask&2))body+=t.rail(14,v,2,6,metal)+t.stud(15,v+3,.67,t.steel);
  }
  if(!(mask&8))body+=t.rail(0,6,2,4,metal);
  if(!(mask&2))body+=t.rail(14,6,2,4,metal);
  if(metal==='635048') {
    body+=t.facet([[2.1,2],[4.1,1.36],[4.37,2.11],[6,2.7],[5.4,3.05],[3.4,3.8],[2.24,3.16]],'475439',.58);
    body+=t.facet([[10,12],[12,11.35],[13.87,12],[13.23,13.42],[12.7,13],[10.88,13.7]],'475439',.47);
  }
  return body;
}

module.exports=add=>{
  for(const [rock,colors]of Object.entries(stones))for(const flip of [false,true]) {
    const suffix=flip?'_flipped':'';
    add('palettes/stone_types/tiles'+suffix+'/'+rock+'_cut_tiles'+suffix,ctx=>tiles(ctx,colors,flip));
  }
  for(const [key,kind]of [['industrial_grating','plain'],['industrial_grating_cutout','shaft'],
    ['industrial_grating_pipe_cutout','pipe'],['chiseled_planks','wood']]) {
    for(const connected of [true,false])add(key+(connected?'_connected':''),ctx=>{
      const t=tools(ctx),draw=mask=>kind==='wood'?chiseled(t,mask):grating(t,mask,kind);
      if(!connected)return draw(0);
      if(kind!=='shaft')return t.connected(ctx.sheet,'omni',draw);
      // This source carries an aperture ring in every otherwise unused slot.
      const [w,h,masks]=ctx.use('extension/layouts').layouts.Create;
      return ctx.sheet(Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>{
        const mask=masks[w*y+x];
        return mask===undefined?collar(t):draw(mask);
      })));
    },connected?(kind==='shaft'?'mapped':'sheet'):kind==='wood'?'opaque':'cutout',
    connected?{layout:'Create',borders:true}:{});
  }
  add('chiseled_planks_ct',ctx=>stencil(ctx,tools(ctx),true),'cutout');
  add('industrial_grating_ct_source',ctx=>stencil(ctx,tools(ctx),false),'cutout');
  atlas(add,'industrial_grating_panel_side',16,t=>t.rail(0,0,16,3,'535159')+t.rail(0,3,4,3,t.iron)+
    t.rail(4,3,1,3,t.iron)+t.rail(9,3,1,3,t.iron)+t.stud(2,1.5,.78,t.steel)+t.stud(14,1.5,.78,t.steel));
  for(const kind of ['','shaft','pipe']) {
    atlas(add,'industrial_truss'+(kind?'_'+kind+'_cutout':''),16,t=>truss(t,kind));
  }
  // These casings and gearbox faces also appear in their own Create namespace on shafts and encased gears.
  const surfaces=new Map();
  const collect=(name,draw)=>surfaces.set(name,draw);
  require('../create/casings.cjs')(collect);
  require('../create/devices.cjs')(collect);
  for(const key of ['andesite_casing','brass_casing','brass_gearbox','industrial_iron_block','weathered_iron_block',
    'weathered_iron_block_top'])add(key,surfaces.get(key));
  add('andesite_gearbox',surfaces.get('gearbox'));
  add('weathered_industrial_iron_block',surfaces.get('weathered_iron_block'));
  add('weathered_industrial_iron_block_top',surfaces.get('weathered_iron_block_top'));
  for(const type of ['industrial','weathered']) {
    const key=type+'_iron';
    const metal=type==='weathered'?'635048':'504d53';
    add(key+'_gearbox',ctx=>casing(tools(ctx),type,true));
    for(const connected of [false,true])add(key+'_encased_cogwheel_side'+(connected?'_connected':''),ctx=>{
      const t=tools(ctx);
      return connected?t.connected(ctx.sheet,'horizontal',mask=>cogSides(t,metal,mask)):cogSides(t,metal,0);
    },'cutout');
  }
};
