// Ars Energistique 2.1.1-beta. The glass and neck belong to Ars Nouveau. The renderer adds source.
'use strict';
function base({use}) {
  const {rectangle,bevel}=use('core');
  const {tube,strap}=use('hardware');
  const {iron,steel,enamel,within,socket}=use('pilot/flux');
  const areas=[[0,0,128,32],[0,32,112,4],[0,36,88,8],[0,44,64,20],
    [0,64,56,24],[0,88,48,24],[0,116,24,4]];
  const foot=bevel(0,0,64,64,4,4,enamel,26)+bevel(8,8,48,48,3,3,iron,-34)+socket(32,32,19,'ae63df');
  const contacts=strap(0,64,24,24,steel,28)+socket(12,76,10,'b674eb')+
    tube(24,64,16,24,steel,24)+tube(40,64,16,24,steel,24)+
    strap(0,88,24,16,steel,27)+strap(0,104,24,16,iron,25)+
    strap(24,88,24,12,steel,26)+strap(24,100,24,12,steel,21);
  const bridge=tube(64,0,16,36,steel,32)+tube(67,0,10,36,'8854ba',35)+
    tube(80,0,8,36,enamel,24)+tube(88,0,8,36,enamel,24)+tube(96,0,16,36,iron,28)+
    strap(64,36,24,8,enamel,23)+strap(112,0,16,8,steel,19)+strap(112,8,16,12,steel,19);
  return within(rectangle(0,0,128,128,iron)+foot+contacts+bridge,areas);
}
function acceptor({use}) {
  // The cable model borrows the face at UV 2..14 and its core at 5..11.
  const {lid,prism,iron,enamel}=use('pilot/flux');
  const {bevel}=use('core');
  return lid(enamel,iron)+bevel(16,16,96,96,11,7,'d39a2b')+
    bevel(26,26,76,76,10,7,'ffde84')+bevel(40,40,48,48,6,5,'8948bc',-25)+prism(64,64,23,'da76eb',5);
}
function labels({use}) {
  const {tiers,cartridge}=use('pilot/cartridge');
  return tiers.map((color,i)=>use('core').move(0,i*16,cartridge(color,'edbc48'))).join('');
}
module.exports=[
  {key:'block/me_source_jar',alpha:'cutout',draw:base},
  {key:'block/source_acceptor',alpha:'opaque',draw:acceptor},
  {key:'block/source_drive_cell',alpha:'cutout',draw:labels}
];
