'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
const colors={frost:'62faff',fire:'ff6f25',ice:'5de0fa',lightning:'b256ff',amethyst:'784385',black:'332c39',
  blue:'3973b7',
  bronze:'ab683d',copper:'c25a46',electric:'a0c9ff',gray:'767782',green:'3b8244',red:'ac3744',sapphire:'323496',
  silver:'d1cfdd',white:'e8e3dd',deepblue:'232970',purple:'813d95',teal:'42adb9'};
function paint(name,k,i,n){
  const {fill,shade,r,repeat,spin,stone,tile,panel,pen,disk,bauble,ink,iron,brass}=k;
  const [,type]=name.split('_'),dark='383847',frost='9dd6f9';
  if(name.includes('scale_')){
    const c=colors[type],serpent=name.startsWith('serpent'),h=serpent?4:8;
    return fill(shade(c,-44))+repeat(16/h+1,j=>repeat(4,t=>{
      const x=(t-1)*8-1+(j%2)*4,y=(16/h-1-j)*h;
      const shape=[[0,0],[5.9,0],[5.7,h*.9],[3,h*1.25],[.28,h*.9]];
      return k.move(x,y,k.scale(1.35,1,k.p(shape,shade(c,-36))+
        k.p([[.4,.3],[5.5,.3],[5.18,h*.84],[3,h*1.12],[.7,h*.84]],c)+
        k.p([[.4,.3],[5.5,.3],[3,h*1.12],[.7,h*.84]],shade(c,21))+k.gleam(.96,h*.4,1.8,h*.4,.42)));
    }));
  }
  if(name.startsWith('dragonforge')){
    const c=colors[type],glow=shade(c,[0,32,58,20][i]);
    const brick=tile('masonry',{color:shade(c,-110),mortar:'29212a',columns:2});
    if(name.endsWith('_brick'))return brick;
    if(name.endsWith('_grill'))return brick+panel(1,5,14,9,dark)+panel(2,6,12,7,glow)+
      repeat(5,j=>panel(2+j*2.7,5,1.14,9,iron,.22));
    const active=name.endsWith('active')||name.endsWith('core'),input=name.includes('input');
    return brick+k.ring(8,8,input?5.2:7.6,dark)+
      (active?bauble(8,8,input?3.65:5.52,glow,true):disk(8,8,3.2,ink,8))+
      repeat(4,j=>spin(j*90,8,8,k.p([[7,0],[9,0],[8,3.7]],shade(c,-65))));
  }
  if(name.startsWith('dragonsteel'))return fill(dark)+repeat(4,j=>panel(0,j*4,16,4,iron)+
    panel(5,j*4+.5,6,3,colors[type])+k.gleam(5,.62+j*4,3,2.55));
  if(name.includes('lily')){
    const c=colors[name.split('_')[0]];
    return {free:true,body:pen('M8 16L9 10L8 6','527837',.91)+k.leaf(8,14,-5,-5,1.64,'86a138')+
      k.leaf(8,13,5,-5,1.53,'657530')+repeat(6,j=>spin(j*60,8,5.2,k.leaf(8,5.2,1,-4.8,2,c)))+
      bauble(8,5.2,1.61,brass,true)};
  }
  if(name.startsWith('dreadwood')){
    if(name.endsWith('_lock'))return k.wood('382f36')+panel(5,3,6,10,iron)+disk(8,7,1.56,ink,8)+r(7.44,7,1.12,4,ink);
    return k.use('grove')(k,name,'25232a','47404a','373c45');
  }
  if(name.includes('torch'))return fill('534139')+panel(7,6,2,10,'876444')+
    panel(7,6,2,2,name.startsWith('dread')?'5ae7ff':'292128');
  if(name.startsWith('dread')){
    if(name.endsWith('blank'))return fill(ink);
    const base=stone(dark);
    if(name.includes('bricks'))return tile('masonry',{color:dark,mortar:ink,cracks:name.endsWith('cracked')?5:0})+
      (name.endsWith('mossy')?k.sprig(1,2,10,3,3,'4b5536'):name.endsWith('chiseled')?
        pen('M1 1H15V15H1V1M4 8L8 4L12 8L8 12Z','77748a',.8):'');
    if(name.includes('face')&&!name.endsWith('top')||name==='dread_skull')return base+
      disk(8,7,6.68,'626374',10)+panel(4,9,8,5,'616372')+repeat(2,j=>disk(5+6*j,7,2,ink,6)+
        bauble(5+6*j,7,.86,name.includes('face')?'2ae4fb':'3b3543'))+
      repeat(3,j=>r(5.74+j*2,11,.62,3,ink));
    if(name.includes('spawner'))return fill(iron)+repeat(4,j=>panel(0,j*4,16,1,ink)+panel(j*4,0,1,16,ink));
    return base+(name==='dread_stone'?'':k.rim('434453',2)+pen(k.box(3,3,10,10),ink,1));
  }
  if(name.includes('_ore'))return tile('ore',{color:name.startsWith('sapp')?'59ebe7':'ced3ed',
    host:k.use('rock')({color:name.startsWith('deep')?'494352':'87868a'}),count:5});
  if(name.endsWith('pile'))return fill(ink)+repeat(14,j=>bauble((j*7)%16,2+Math.floor(j/4)*4,2.8,
    name[0]==='g'?brass:name[0]==='c'?k.bronze:'c6c4d0'));
  if(name.startsWith('dragon_bone'))return stone('c4bba8')+(name.endsWith('side')?
    repeat(3,j=>panel(1+j*5,0,4,16,'dfd6bb')):k.ring(8,8,7.6,'ebdfcd')+disk(8,8,5.4,'a69a93',11));
  if(name==='dragon_ice_spikes')return k.compose({body:tile('crystal',{color:frost,habit:'matrix',bands:3})+
    k.gleam(1,1,10,14),opacity:242/255});
  if(name==='crackled_overlay')return k.compose({body:stone('574e52'),opacity:149/255});
  if(name.startsWith('dragon_ice'))return tile('crystal',{color:frost,habit:'matrix',bands:3})+k.gleam(1,1,10,14);
  if(name.endsWith('block'))return tile('crystal',{habit:'matrix',bands:3,color:
    name==='amethyst_block'?'b173de':name==='sapphire_block'?'367ece':'c2bccb'})+
    (name.startsWith('raw')?'':k.rim(name.startsWith('sapphire')?'59e1f4':'e4cde2',.62));
  if(name.startsWith('jar')){
    const y=name.endsWith('side')?1:3,h=16-2*y;
    return {free:true,body:pen(k.box(3.46,y+.46,9.08,h-.92),'a4cdd4',.86)+
      k.gleam(4.5,y+1.42,3.39,3.4,.91)+k.gleam(9,y+h-4,2,2,.81)};
  }
  if(name.startsWith('lectern'))return k.wood('926538',name.endsWith('top')?90:0,3)+
    (name.endsWith('side')?panel(4,0,8,16,'7b4c28'):k.rim('694328',1.1));
  if(name==='nest')return k.wood('80573a')+repeat(18,j=>spin(j*20,8,8,panel(3,1+j%3,8,.84,'ad7840',.14)));
  if(name==='lightning_stone')return repeat(3,j=>k.place(0,j*16/3,16,16/3,stone(dark)+
    pen('M0 4L5 7L8 3L10 9L16 5',shade('ae66de',j*24),.92)));
  if(name==='ash'||name==='graveyard_soil')return tile('soil',{color:name==='ash'?'51494c':'48353c',pebbles:8});
  if(/^(frozen|chared|crackled)/.test(name)){
    const icy=name.startsWith('frozen'),char=name.startsWith('chared');
    const color=icy?'a3cfe9':char?'433a35':'574e52';
    const ground=name.includes('dirt')||name.includes('grass');
    if(name==='frozen')return k.compose({body:stone(color)+k.gleam(2,1,11,13),opacity:.82});
    if(type==='sand')return tile('granular',{color:'c4e8ed',bands:6,grit:16});
    if(type==='grass'&&name.endsWith('top'))return tile('soil',{color:shade(color,19),roots:16});
    if(name.endsWith('path_top'))return tile('soil',{color:shade(color,13),furrows:3});
    if(type==='log')return tile('timber',{color,bark:true,angle:90});
    const face=ground?tile('soil',{color:shade(color,type==='grass'?8:-8),pebbles:9}):
      stone(color,type==='cobblestone'?27:15,type==='gravel'?32:type==='cobblestone'?12:6);
    return face+(name.endsWith('side')?r(0,0,16,type==='grass'?4:2,shade(color,20)):
      icy?k.gleam(0,1,14,12,.43):char?'':pen('M2 0L8 6L6 10L12 16M8 6L13 4','ad8ab9',.66));
  }
  throw Error(name);
}
