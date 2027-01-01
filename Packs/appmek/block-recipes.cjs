// Applied Mekanistics 1.6.3. Regular and portable cells share the same five 6x2 drive models.
'use strict';
function chemicalCells({use}) {
  const {move}=use('core');
  const {tiers,cartridge}=use('pilot/cartridge');
  return tiers.map((tone,row)=>move(0,row*16,cartridge(tone,'aed8cf'))).join('');
}
module.exports=[{key:'block/drive/drive_cells',alpha:'cutout',draw:chemicalCells}];
