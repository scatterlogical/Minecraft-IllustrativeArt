'use strict';
function auxiliary(ctx,key) {
  const {rectangle,polygon,move,shade,bevel,turn,group,random}=ctx.use('core');
  const {compose}=ctx.use('surface');
  const {disk,bolt,strap,tube}=ctx.use('hardware');
  const {window,slots,back,cap,ring,scale,lamp,rubber,iron,porcelain}=ctx.use('composition/workcase');
  if(key==='dark_glass'||key==='dark_glass_ctm') {
    const tile=(c,mask)=>rectangle(0,0,128,128,'111015',0.335)+
      c.use('connected')({surface:'smoke',color:'25212c',trim:'3b3941',accent:'443d4f',width:8,depth:9,
        joins:[1,2,4,8].map(bit=>Boolean(mask&bit)),diagonals:[16,32,64,128].map(bit=>Boolean(mask&bit))});
    if(key==='dark_glass_ctm')return ctx.use('pilot/multiblock').bank(ctx,tile);
    return {body:tile(ctx,0),mcmeta:{ctm:{ctm_version:1,type:'ctm',layer:'TRANSLUCENT',
      textures:['industrialforegoing:block/dark_glass_ctm'],extra:{light:0,connect_inside:true}}}};
  }
  if(key==='conveyor_black')return rectangle(0,0,128,128,'39373a')+slots(2,i=>tube(112*i,0,16,128,'393940',19));
  if(key.startsWith('conveyor_')) {
    const arrows={east:90,west:270,north:0,south:180};
    const angle=arrows[key.split('_').pop()];
    let panel=bevel(0,0,128,128,0,5,'e7e6e3');
    if(angle!==undefined) {
      const arrow=polygon([[18,58],[36,20],[92,20],[110,58],[92,58],[79,37],[49,37],[36,58]],'419674');
      panel+=turn(angle,arrow+move(0,42,arrow));
    } else if(key==='conveyor_blinking_upgrade') {
      panel+=disk(64,64,46,'804b94',7,29)+disk(64,64,34,'fff8ff',7,-11);
      for(let i=0;i<4;i++)panel+=turn(90*i,bolt(64,15,6,'b67ce5'));
    } else if(key==='conveyor_detection_upgrade') {
      panel+=disk(64,64,35,'3a1d20',7)+disk(64,64,23,'b51620',6)+bolt(57,56,7,'ff8780');
    } else if(key==='conveyor_dropping_upgrade') {
      panel=rectangle(0,0,128,128,rubber)+slots(2,i=>bevel(2+i*65,2,59,124,1,5,'e8e9eb')+
        strap(5+i*65,52,53,21,iron,27));
    } else throw Error(key);
    // Ten model units at the top left of a 32x32 source.
    return {body:scale(0,0,160,160,panel),w:256,h:256};
  }
  if(key==='catears') {
    // OBJ unwrap. Only the lower left pair of face islands receives the lining.
    return rectangle(0,0,128,128,'171519')+
      slots(2,i=>slots(2,j=>bevel(i*64,j*64,64,64,2,6,'28242b',16)))+
      bevel(0,64,32,32,1,4,'bdb7c0',20)+bevel(32,64,32,32,1,4,'b68691',17);
  }
  if(key==='nose')return rectangle(16,0,32,16,'9d684c')+rectangle(0,16,64,32,'835138')+
    bevel(16,16,32,32,1,4,'956043');
  if(key==='black_hole_tank_side_overlay') {
    // The model multiplies this overlay by its fluid colour.
    const glaze=rectangle(24,24,80,72,'e5ecf2')+polygon([[44,91],[55,30],[72,30],[59,91]],'ffffff',0.55);
    const mask='M24 24H104V32H88V40H104V48H80V56H104V64H88V72H104V80H96V88H88V96H40V88H32V80H24'+
      'V72H40V64H24V56H48V48H24V40H40V32H24Z';
    return compose({body:glaze,mask});
  }
  if(key==='pink_slime_block')return compose({body:ctx.use('fluid')({
    color:'d78ece',glow:'f6b3e5',bands:3,bubbles:13,depth:11}),opacity:180/255});
  if(['mycelial','mycelial_clean'].includes(key)) {
    const clear=key.endsWith('clean');
    const roll=random(812);
    let spores='';
    for(let i=0;i<176;i++) {
      const x=roll()*124,y=roll()*122;
      spores+=move(x,y,polygon([[0,4],[1.6,0],[2,2],[0.3,6]],clear?'9c419c':'b390c5',0.35+roll()*0.65));
    }
    const limit=clear?108/255:0.38;
    const body=compose({body:spores,opacity:limit});
    return {body:group('scale(2)',(clear?'':rectangle(0,0,128,128,'120d19'))+body),w:256,h:256};
  }
  if(key.startsWith('transporters/')) {
    const name=key.split('/')[1];
    if(name==='particle')return compose({body:cap('e9f0f7'),mask:
      'M8 0H120V8H128V120H120V128H8V120H0V8H8Z'});
    if(name==='world')return back()+window(12,12,104,104,'6acb63');
    if(name==='fluid')return back()+window(12,12,104,104,'777fdf');
    if(name==='item')return back()+bevel(16,16,96,96,5,5,porcelain);
  }
  if(key==='black_hole_controller_top')return cap(iron)+slots(3,i=>slots(3,j=>window(10+36*i,10+36*j,34,34)));
  if(key==='black_hole_unit_top')return cap(rubber)+ring(56,iron)+disk(64,64,44,rubber,8);
  if(key==='black_hole_unit_label')return bevel(0,0,128,128,0,5,iron)+bevel(19,17,90,94,3,5,'747681');
  if(key==='black_hole_unit_side')return cap()+window(13,12,102,104,'3c3b41')+strap(8,90,112,32,iron,25);
  if(key==='black_hole_unit_controller_side')return cap()+window(13,22,102,84,'16656a')+
    slots(5,i=>bevel(21+17*i,90-(i%3+1)*17,12,(i%3+1)*17,1,3,'51cabc'));
  if(key.includes('black_hole_')) {
    const color={advanced:'8b65a5',common:'848b91',pity:'77603b',simple:'49799b',supreme:'d4ad52',
      black:'646368'}[key.split('_')[0]];
    if(!color)throw Error(key);
    const body=ctx.use('composition/workcase').skin(color);
    return key.includes('_tank_')?body+window(16,16,96,88,'c1ced8')+
      slots(3,i=>strap(23,32+i*16,i===1?25:17,8,iron,24)+strap(i===1?80:88,32+i*16,i===1?25:17,8,iron,24)):
      body+bevel(21,16,86,81,5,5,'c5ccdb',-21)+lamp(64,110,color);
  }
  throw Error('Unbound layer '+key);
}
module.exports=auxiliary;
