// Cable Tiers 0.6.15. Network lamps, tier strips and cabinet are separate coplanar quads.
'use strict';
const entries=[];
const add=(name,alpha,draw,tests={})=>entries.push({key:'block/'+name,alpha,draw,...tests});
const tiers={elite:'bfe9f0',ultra:'49dbe0',mega:'de323f',creative:'bc4bfd'};
const blueblack='1a1b33',slate='35334f';
const root='autocrafter/';
const channels=['black','blue','brown','cyan','gray','green','light_blue','light_gray','lime','magenta',
  'orange','pink','purple','red','white','yellow','inactive'];
add(root+'bottom','opaque',c=>c.use('pilot/flux').lid(slate,blueblack));
for(const top of [true,false]) {
  const side=top?'top':'side';
  const color=top?[[56,56,16,16]]:[[48,32,32,8],[56,64,16,16]];
  // Start all four side tiers at V=5. The stock elite and ultra strips overlap the case at V=4.
  const tier=top?[[48,8,32,8],[48,112,32,8],[8,48,8,32],[112,48,8,32]]:[[8,40,8,80],[112,40,8,80]];
  add(root+side,'cutout',c=>c.use('pilot/rs').crafter(top,[...tier,...color],true));
  for(const which of ['color','tier']) {
    const names=which==='color'?channels:Object.keys(tiers);
    const windows=which==='color'?color:tier;
    const keys=[];
    for(const name of names) {
      const key=root+'cutouts/'+side+'_'+which+'/'+name;
      add(key,'cutout',c=>{
        const {channels,lamps}=c.use('pilot/rs');
        return lamps(windows,which==='color'?channels[name]:tiers[name]);
      },{distinct:[...keys]});
      keys.push('block/'+key);
    }
  }
}

const drive='disk_interface/';
for(const face of ['bottom','side','top']) {
  add(drive+face,'opaque',c=>c.use('composition/terminal').casework('disk_interface',face));
}
function bank(c,color,active) {
  // TieredDiskInterfaceBakedModel uses two columns at 2 and 9. The first slot begins at V=6.
  const {rack,lip,dark}=c.use('composition/terminal');
  const {within}=c.use('pilot/flux');
  const {bevel,shade}=c.use('core');
  const body=rack(false)+lip(20,20,88,16,dark);
  const stripe=[3,117].map(x=>bevel(x,44,8,74,2,2,shade(color,active?0:-89))).join('');
  return within(body+stripe,[[24,24,80,8]],true);
}
function access(c,color,active) {
  const {cover,dark,slots}=c.use('composition/terminal');
  const {bevel}=c.use('core');
  const {frame}=c.use('pilot/flux');
  return cover()+frame(15,10,color)+bevel(20,20,88,88,9,4,dark,-26)+
    bevel(29,29,70,70,6,6,active?'e2e3e1':'787884')+slots(42,44,44,3,15);
}
function port(c,color,constructor) {
  const {bevel,rectangle,shade}=c.use('core');
  const {within}=c.use('pilot/flux');
  const {disk}=c.use('hardware');
  const length=constructor?96:80;
  const areas=constructor?[[0,0,96,112],[96,0,16,48]]:[[0,0,80,112],[80,0,48,48]];
  const plate=(x,y,size)=>{
    const center=size/2;
    return bevel(x,y,size,size,5,4,slate,30)+disk(x+center,y+center,size*0.36,blueblack,8,-20,3,0.39)+
      disk(x+center,y+center,size*0.27,shade(slate,14),8,19,4,0.39)+
      bevel(x+size*0.36,y+size*0.36,size*0.28,size*0.28,2,2,blueblack,-17);
  };
  const rim=bevel(0,0,length,9,1,1,color,42)+bevel(0,9,length,7,1,1,slate);
  // Only the rear plate and rim of the constructor are local. RS supplies the field and front.
  const back=constructor?plate(0,16,96)+bevel(96,0,16,32,2,2,slate)+bevel(96,32,16,16,2,2,blueblack):
    plate(0,32,80)+plate(80,0,48)+bevel(0,16,48,16,2,2,slate)+bevel(48,16,32,16,2,2,blueblack);
  return within(rectangle(0,0,128,128,blueblack)+rim+back,areas);
}
for(const [tier,color] of Object.entries(tiers)) {
  const front=drive+tier+'_front';
  add(front+'_inactive','cutout',c=>bank(c,color,false));
  add(front,'cutout',c=>bank(c,color,true),{
    state:{other:'block/'+front+'_inactive',regions:[[0,5,2,15],[14,5,16,15]]}
  });
  const iface='interface/'+tier+'_';
  add(iface+'inactive','opaque',c=>access(c,color,false));
  add(iface+'active','opaque',c=>access(c,color,true),{
    state:{other:'block/'+iface+'inactive',regions:[[3,3,13,13]]}
  });
  add('cable/'+tier+'_constructor_destructor','cutout',c=>port(c,color,true));
  add('cable/'+tier+'_part_border','cutout',c=>port(c,color,false));
}
module.exports=entries;
