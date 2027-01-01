// Refined Storage Mekanism Integration 1.2.0. Cube-all storage and a separate disk drive insert.
'use strict';
const capacities={'64b':'1bd795','256b':'ea795d','1024b':'50d0d9','8192b':'e284de',creative:'282731'};
const storage=label=>'block/chemical_storage_block/'+label+'_chemical_storage_block';
const entries=Object.entries(capacities).map(([label,color],index)=>({
  key:storage(label),alpha:'opaque',distinct:Object.keys(capacities).slice(0,index).map(storage),
  draw:({use})=>{
    const {storage,steel,rim}=use('composition/terminal');
    const {disk,bolt}=use('hardware');
    const {bevel,polygon,shade,turn}=use('core');
    const {radial}=use('pilot/flux');
    const shell=storage(index+1,false,color);
    // The tier lamps occupy the lower edge. Keep the retaining clips to the other three sides.
    const clips=[45,75].map(x=>bevel(x,17,8,11,2,2,shade(color,6),18)).join('');
    const tabs=clips+turn(90,clips)+turn(270,clips);
    const seat=disk(64,64,33,rim,8,-26,4,0.39)+bevel(40,40,48,48,6,4,steel,25);
    const cap=polygon([[44,68],[72,44],[83,44],[49,80]],'fbfdff',0.14)+radial(bolt(49,49,4,rim));
    return shell+tabs+seat+cap;
  }
}));

// Common to all five disk capacities. The three cuboids leave the lower middle LED to the renderer.
// Front U=3..6, 2..3, 7..8. Rear U=9..14. The right underside samples the line at U=7.
function chemicalDisk({use}) {
  const {rectangle,polygon}=use('core');
  const {servicePlate,rim,dark}=use('composition/terminal');
  const {within}=use('pilot/flux');
  const body=rectangle(16,0,96,16,dark)+servicePlate(16,0,48,16,rim)+servicePlate(64,0,48,16,rim)+
    polygon([[25,12],[35,3],[45,3],[33,12]],'b8c0d5',0.27)+
    rectangle(24,16,40,16,dark)+servicePlate(24,16,40,8,'777484')+servicePlate(24,24,40,8,'413f49');
  return within(body,[[16,0,96,8],[16,8,32,8],[56,8,56,8],[24,16,40,16]]);
}
entries.push({key:'block/disk/chemical_disk',alpha:'cutout',draw:chemicalDisk});
module.exports=entries;
