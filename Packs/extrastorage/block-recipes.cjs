// Extra Storage 5.1.0. Advanced crafters use one inactive model shared across all four tiers.
'use strict';
const entries=[];
const add=(key,alpha,draw,tests={})=>entries.push({key:'block/'+key,alpha,draw,...tests});
for(const [index,color] of ['e39a3d','dfd140','26d59f','47d2e3'].entries()) {
  const item=[256,1024,4096,16384][index]+'k';
  const fluid=[16384,65536,262144,1048576][index]+'b';
  add('storage/'+item+'_storage_block','opaque',c=>c.use('pilot/rs').storage('item',index+1,color));
  add('storage/'+fluid+'_fluid_storage_block','opaque',c=>c.use('pilot/rs').storage('fluid',index+1,color));
}
const tiers={iron:'e8eaf3',gold:'ffc543',diamond:'53e3dc',netherite:'895c5b'};
const base='crafter/base/';
add(base+'bottom','opaque',c=>c.use('composition/terminal').casework('autocrafter','bottom'));
for(const top of [true,false]) {
  const face=top?'top':'side';
  const windows=top?[[56,56,16,16]]:[[48,32,32,8],...[64,80,96].flatMap(y=>[[24,y,16,8],[88,y,16,8]])];
  const off=base+'cutouts/'+face+'_disconnected';
  add(base+face,'cutout',c=>c.use('pilot/rs').crafter(top,windows));
  add(off,'cutout',c=>c.use('pilot/rs').lamps(windows,'242331'));
  for(const [tier,tint] of Object.entries(tiers)) {
    const target='crafter/'+tier+'/cutouts/'+face+'_connected';
    add(target,'cutout',c=>c.use('pilot/rs').lamps(windows,tint),{
      state:{other:'block/'+off,regions:windows.map(([x,y,w,h])=>[x/8,y/8,(x+w)/8,(y+h)/8])}
    });
  }
}
// Nested 4, 6 and 10 unit squares begin at UV 1,2 for the importer and UV 2,2 for the exporter.
// A repeated grille is sliced by the smaller steps. Keep the screws outside both and the first rivet
// inside their common occluded area, U/V 4..6. Only the narrow tip and full importer show this rivet.
// The large unit wraps its two blue edges around the outermost cuboid.
add('cable_part_border','opaque',c=>{
  const {bevel,move,polygon}=c.use('core');
  const {bolt}=c.use('hardware');
  const rim=bevel(0,0,80,8,1,1,'50b9fc');
  const alloy=polygon([[16,16],[46,16],[16,46]],'cbd2ee',0.095)+
    polygon([[16,55],[55,16],[61,16],[16,61]],'cbd2ee',0.07)+bolt(40,40,5,'5a5867');
  return c.use('surface').fill('36333b')+bevel(8,16,88,80,6,5,'44424a',23)+alloy+
    bevel(0,16,8,80,1,1,'50b9fc')+rim+move(0,8,bevel(0,0,80,8,2,2,'525261'))+
    [[77,27],[26,85],[77,85]].map(([x,y])=>bolt(x,y,4,'565765')).join('');
});
module.exports=entries;
