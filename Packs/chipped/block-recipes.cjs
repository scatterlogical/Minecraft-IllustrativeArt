'use strict';
const keys=require('../../Backlog/wave2g.json').chipped;
const windows=require('./windows.json');
const cutouts=new Set(('pointed_dripstone lily_pad iron_bars nether_sprouts brown_mushroom crimson_fungus '+
  'crimson_roots mangrove_roots red_mushroom warped_fungus glass_pane vine ladder redstone_torch torch '+
  'warped_roots workbench glass').split(' '));
const clearPane='block/glass/ctm/clear_leaded_glass_ctm/0';
function coverage(key) {
  const material=key.split('/')[1];
  if(key===clearPane) return 'blank';
  if(material.endsWith('_leaves')||cutouts.has(material)) return 'cutout';
  if(windows[key]) return windows[key]==='glazed'?'mapped':'cutout';
  if(material==='ice'||material.endsWith('_stained_glass')) return 'translucent';
  if(material==='cobweb'||(material.endsWith('lantern')&&material!=='jack_o_lantern')) return 'mapped';
  return 'opaque';
}

// Opening class and elevation come from the stock alpha footprint. Stiles, tracery and glass are procedural.
function windowed(use,key,body) {
  const spec=windows[key];
  if(spec==='glazed') return body;
  const {compose}=use('surface');
  const {rectangle,bevel,polygon}=use('core');
  const small=spec.endsWith('_small');
  const w=small?52:82,h=small?24:spec.endsWith('_large')?84:48;
  const x=(128-w)/2,y=spec.startsWith('upper')?18:spec.startsWith('lower')?110-h:(128-h)/2;
  const aperture='M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
  const rail='473232';
  const pane=compose({body:body+bevel(x-4,y-4,w+8,h+8,5,3,rail,-22),mask:aperture,reverse:true});
  let bars='';
  if(/gated|barred|screen|fortified/.test(key)) {
    for(let i=1;i<4;i++) bars+=rectangle(x+w*i/4-2,y,4,h,rail);
  }
  if(/paneled|tiled|tile_windowed|classic|cross/.test(key)) {
    bars+=rectangle(61,y,6,h,rail)+rectangle(x,y+h/2-3,w,6,rail);
  }
  if(/glass|windowed|frosted/.test(key)) bars+=polygon([[x+6,y+17],[x+19,y+4],[x+25,y+4],[x+6,y+22]],'d9efed');
  return pane+bars;
}
const kit=require('../../Workshop/fittings.cjs')(require('../../Workshop/base.cjs'));
const benches=require('./workbench-uv.json');
const light=new Set(require('./lights.json'));
let draw;

// Unique, nonempty face rectangles from Chipped's seven workbench models in the 128-unit coordinate space.
function workbench(use,name) {
  const {rectangle,bevel,shade}=use('core');
  const {fit}=use('decor/components');
  const {bolt}=use('hardware');
  const timber=use('timber');
  const tones={alchemy_bench:'654049',botanist_workbench:'80603f',glassblower:'994833',
    mason_table:'665b54',loom_table:'b88c59',carpenters_table:'9b683e',tinkering_table:'744334'};
  const color=tones[name],trim=name==='glassblower'?'bf9157':'726c69';
  return benches[name].map(([x,y,w,h],index)=>{
    const edge=Math.min(2,w*.19,h*.19);
    const wood=index<5&&name!=='glassblower'&&name!=='mason_table';
    const tone=index<6?color:trim;
    const base=wood?fit(x,y,w,h,timber({color,boards:Math.max(1,Math.round(h/8)),groove:3})):
      rectangle(x,y,w,h,shade(tone,-31))+bevel(x,y,w,h,edge,edge,tone);
    return base+(w>15&&h>10?bolt(x+4,y+4,2,'bca37c'):'');
  }).join('');
}

function render({use},key) {
  if(key.startsWith('block/workbench/')) return workbench(use,key.split('/')[2]);
  if(key==='block/crimson_roots/flowered_crimson_roots') {
    return use('vegetation')({color:'972349',bloom:'e54636',heart:'ffb436',petals:5});
  }
  if(key==='block/nether_sprouts/high_nether_sprouts') {
    return use('vegetation')({plant:'grass',color:'309995',density:8});
  }
  if(key===clearPane) return use('core').rectangle(0,0,128,128,'ffffff',0);
  const components=use('decor/components');
  draw??=require('./art.cjs')(kit,components);
  const base=draw(key);
  if(key==='block/lantern/burning_coal_lantern') return {body:base,mcmeta:{animation:{frametime:8}}};
  if(windows[key]) return windowed(use,key,base);
  if(coverage(key)==='opaque'&&typeof base==='string') {
    return use('core').rectangle(0,0,128,128,'604c43')+base;
  }
  return base;
}

function timeline(key) {
  if(key==='block/lantern/burning_coal_lantern') return {frameCount:1,animation:{frametime:8}};
  if(!light.has(key)||key.startsWith('block/special_')) return {};
  if(key.includes('_stem/')) return {frameCount:5,animation:{interpolate:true,frametime:10}};
  return {frameCount:3,animation:{frametime:key.endsWith('/iron_bowl_lantern')?2:8}};
}

module.exports=keys.filter(key=>key.startsWith('block/')).map(key=>({
  key,alpha:coverage(key),draw:render,...timeline(key)
}));
