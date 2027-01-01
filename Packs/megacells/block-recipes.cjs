// MEGA Cells 4.11.0. The formed CPU draws a lamp overlay rather than the loose block's storage face.
'use strict';
const entries=[];
const add=(name,draw,alpha='opaque',checks={})=>entries.push({key:'block/'+name,draw,alpha,...checks});
const bay=c=>c.use('pilot/drivebay');
const flux=c=>c.use('pilot/flux');
const tiers=['f1d059','e27e37','ce4148','ec91be','ba5eaa'];
const frame='41404b',ground='25232d',shell='ecebf1',craft='crafting/';
for(const kind of ['corner','hor','ver'])add(craft+(kind==='corner'?'ring_corner':'ring_side_'+kind),
  c=>bay(c).ring(kind,frame,shell),kind==='corner'?'opaque':'cutout');
for(const unit of [true,false])add(craft+(unit?'unit_base':'light_base'),c=>bay(c).base(ground,unit));
add(craft+'unit',c=>bay(c).cpu('unit',shell,shell,ground));
add(craft+'monitor',c=>bay(c).cpu('monitor','d187e0',shell,ground));
add(craft+'monitor_base',c=>bay(c).base(ground)+c.use('core').bevel(29,29,70,70,4,4,'a7a9bb',23));
for(const [i,color] of [...tiers,'a864ce'].entries()) {
  const name=craft+(i===5?'accelerator':Math.pow(4,i)+'m_storage');
  add(name,c=>bay(c).cpu(i===5?'accelerator':'storage',color,shell,ground));
  add(name+'_light',c=>bay(c).leads(color),'cutout');
}

// Each drive model overlays its 2x2 tier insert on a different row of the sleeve texture.
// Item, fluid, chemical, mana, source, experience and soul rows share the AE2 diode recess.
function bank(c,colors,part) {
  const {move}=c.use('core');
  const {cartridge}=c.use('pilot/cartridge');
  const labels=colors.map((color,i)=>move(0,i*16,part==='case'?cartridge('746a80',color):
    cartridge(color,part==='bulk'?'e6e8ec':'494955'))).join('');
  if(part==='bulk')return labels;
  return flux(c).within(labels,part==='tier'?[[24,0,16,80]]:[[0,0,24,112],[40,0,8,112]]);
}
const drive='drive/cells/';
const sleeves=['c5bc96','a06c44','af8ba5','83bf56','723795','1e532d','16384a'];
add(drive+'standard_cell',c=>bank(c,sleeves,'case'),'cutout');
add(drive+'standard_cell_tiers',c=>bank(c,tiers,'tier'),'cutout');
add(drive+'misc_cell',c=>bank(c,['262733','54954f'],'bulk'),'cutout');
for(let i=0;i<5;i++) {
  const name='mega_energy_cell_';
  const regions=[[6,10,10,16],[0,6,6,10],[6,0,10,6],[10,6,16,10]];
  const checks=i?{state:{other:'block/'+name+(i-1),regions:[regions[i-1]]}}:{};
  add(name+i,c=>bay(c).energy(i,'ae71df'),'opaque',checks);
}
for(const [suffix,face] of Object.entries({'':'all',_alternate:'back',_alternate_arrow:'arrow',
  _alternate_front:'front'}))add('mega_pattern_provider'+suffix,c=>bay(c).provider(face,'ca9042',shell));
add('mega_interface',c=>bay(c).interfaceFace('739fce',shell));
add('mega_emc_interface',c=>bay(c).interfaceFace('bc62de',shell,true));

for(const [metal,color] of Object.entries({bronze:'965736',osmium:'87619c',steel:'35343e'})) {
  add('sky_'+metal+'_block',c=>{
    const {shade,bevel,polygon}=c.use('core');
    const bed=c.tile('iron',{color,rim:16,depth:22,studs:1});
    const bar=bevel(25,29,78,12,4,3,shade(color,19),23);
    return bed+bar+c.use('core').turn(180,bar)+
      polygon([[23,66],[41,62],[48,53],[51,61],[104,65],[62,68],[53,73]],shade(color,22));
  });
}
module.exports=entries;
