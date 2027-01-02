'use strict';
const entries=[];
const add=(name,draw,alpha='opaque')=>entries.push({key:'block/'+name,composition:true,alpha,draw(ctx){
  const k=ctx.use('seasonal')(ctx),art=draw(k);
  return typeof art==='string'?k.atlas(art):art;
}});
const cut=(name,draw)=>add(name,draw,'cutout');
const charcoal='191924',pearl='eeefff',amber='ffb43a',moss='63803c',red='d85358',iron='ac927e';
const hosts={depthrock:['303e2c',64],shiverstone:['56676a',19],tremblecrust:['725f5c',11],dreadrock:['191d20',16]};
function host(k,name) {
  const [color,seed]=hosts[name];
  return k.use('rock')({color,seed,depth:name==='dreadrock'?10:17,count:12});
}
const ores={cloggrum:'997963',diamond:'39e6ce',coal:'17171b',iron:'e4cfbd',gold:'fec537',regalium:'ff9a37',
  utherium:'ba3745',rogdorium:'5ca1ea',froststeel:'9ec5fa'};
for(const [name,[color,seed]] of Object.entries(hosts)) {
  add(name,k=>k.scale(.125,.125,host(k,name)));
  const variants=name==='dreadrock'?['rogdorium','utherium']:name==='tremblecrust'?['utherium']:
    ['cloggrum','diamond','coal','iron','regalium','utherium',name==='depthrock'?'gold':'froststeel'];
  for(const metal of variants)add(name+'_'+metal+'_ore',k=>{
    const id=Object.keys(ores).indexOf(metal);
    return k.tile('ore',{host:host(k,name),color:ores[metal],seed:441+id*29,count:id%3+6,
      aspect:id>=6?1.67:1,tilt:id>=6?-44:0,glint:metal==='coal'?'65646e':k.shade(ores[metal],66)});
  });
  const brick=(k,cracks=0)=>k.tile('masonry',{color,seed,mortar:k.shade(color,-29),depth:18,cracks});
  add(name+'_bricks',k=>brick(k));
  if(name==='dreadrock')continue;
  add('cracked_'+name+'_bricks',k=>brick(k,3));
  add('chiseled_'+name+'_bricks',k=>k.tile('magic',{spell:'rune',seed,glow:k.shade(color,28),color,power:.4}));
}
add('loose_tremblecrust',k=>k.tile('rock',{color:hosts.tremblecrust[0],aggregate:true,count:23,depth:21}));
add('polished_depthrock',k=>k.fill('344031')+
  k.tile('masonry',{rows:1,columns:1,stagger:0,color:'394635',mortar:'222a1f',depth:14,edge:4}));
for(const [n,c] of Object.entries({depthrock:'364735',cloggrum:'95745e'}))
  add(n+'_tiles',k=>k.tile('masonry',{color:c,mortar:k.shade(c,-34),columns:2,rows:2,stagger:0,edge:4}));
for(const [name,c] of Object.entries({cloggrum:iron,froststeel:'9fbce8',forgotten:'47d8a5',
  rogdorium:'6684ad',utherium:red,regalium:'eaa64a'})) {
  const surface=k=>k.fill(k.shade(c,-61))+k.panel(0,0,16,16,c,.83)+k.gleam(.84,.84,14.3,14.3,.17);
  if(name==='regalium') {
    add('regalium_block_side',k=>k.fill('94572a')+k.repeat(4,i=>k.panel(i*4,0,4,16,c,.51)));
    add('regalium_block_top',k=>k.fill('94572a')+k.repeat(16,i=>k.bauble(i%4*4+2,(i>>2)*4+2,2.1,c)));
  } else add(name+'_block',k=>surface(k)+(name==='forgotten'||name==='rogdorium'?
    k.repeat(3,i=>k.disk(8,8,6-i*1.68,k.shade(c,i*15),name==='forgotten'?8:11)):''));
  if(['cloggrum','froststeel'].includes(name))add('raw_'+name+'_block',k=>
    k.tile('rock',{aggregate:true,count:21,color:c,depth:39}));
}
const dirt=k=>k.tile('rock',{color:'403723',aggregate:true,depth:17,count:18});
add('deepsoil',dirt);
add('coarse_deepsoil',k=>dirt(k)+k.repeat(9,i=>k.disk(i*5%14+1,i*3%13+1,.79,'65503e',6)));
for(const wet of [false,true])add('deepsoil_farmland'+(wet?'_moist':''),k=>
  k.tile('rock',{color:wet?'28251b':'39331f',count:31,aggregate:true,depth:18,seed:813}));
const fringe='M0 0H16V7L15 8 13 6 12 9 10 7 8 8 6 6 5 9 3 7 1 8 0 7Z';
for(const [prefix,c] of [['','b7b7b7'],['ashen_','555554'],['frozen_','cbe6e7']]) {
  const turf=k=>k.tile('rock',{color:c,depth:17,count:28,aggregate:true,seed:215});
  const edge=k=>k.crop(turf(k),fringe);
  add(prefix+'deepturf_block_top',turf);
  add(prefix+'deepturf_block_side',k=>dirt(k)+k.move(0,.64,k.crop(k.fill('292119'),fringe+' '))+
    (prefix?edge(k):''));
  if(!prefix)cut('deepturf_block_side_overlay',edge);
  cut(prefix+'deepturf',k=>k.tile('vegetation',{plant:'grass',color:c,density:10,stage:prefix==='frozen_'?3:6}));
}
add('sediment',k=>k.tile('granular',{color:'777060',depth:13}));
add('sediment_glass',k=>k.r(0,0,16,16,'6b817e',.4)+k.gleam(1,1,13,14,.24)+
  k.pen('M.3 .3H15.7V15.7H.3Z','506667',.6,.83),'translucent');
cut('sediment_glass_pane_top',k=>k.r(7,0,2,16,'475458')+k.r(7.28,0,.54,16,'819090'));
for(const face of ['top','bottom','side'])add('goo_block_'+face,k=>{
  const wave=k.tile('fluid',{color:'675178',glow:'947599',bands:5,flow:face==='side',phase:face==='bottom'?.4:0});
  return '<g opacity=".749">'+wave+'</g>';
},'translucent');

for(const [kind,board,bark,leaf,form,seed] of [
  ['ancient_root','523c31','3a2a24','','',48],['smogstem','526161','333c41','174864','spear',74],
  ['grongle','666637','4f5036','428426','broad',97],['wigglewood','644931','493d32','dc7777','maple',38]
]) {
  const root=kind==='ancient_root',log=kind+(root?'':'_log');
  const timber=(k,color,options)=>k.tile('timber',{color,seed,boards:4,depth:18,...options});
  add(log+'_side',k=>timber(k,bark,{bark:true,angle:90,boards:6}));
  add(log+'_end',k=>timber(k,board,{endgrain:true}));
  add(kind+'_planks',k=>timber(k,board,{}));
  if(!root) {
    add('stripped_'+log+'_side',k=>timber(k,k.shade(board,13),{boards:2,angle:90,groove:0}));
    add('stripped_'+log+'_end',k=>timber(k,k.shade(board,19),{endgrain:true,turns:3.72}));
    cut(kind+'_leaves',k=>k.tile('foliage',{color:leaf,form,seed,density:6,variation:30}));
    cut(kind+'_sapling',k=>k.panel(7.23,5,1.54,11,bark,.31)+k.repeat(5,i=>{
      const side=i%2?1:-1;
      return k.sprig(8,12-i*1.3,side*(5-i*.83),-3.6,1.25,leaf,seed+i);
    }));
  }
  for(const top of [true,false])add(kind+'_door_'+(top?'top':'bottom'),k=>{
    const {door}=k.use('extension/furniture');
    const body=door({style:kind==='smogstem'?'Gothic':'Glazed',color:board,trim:iron,depth:21,seed,boards:4});
    const bars=k.repeat(3,i=>k.panel(3.04+i*4.29,1.4,1.34,14.6,board,.18));
    const cross=k.spin(-45,8,8,k.panel(-1,7.3,18,1.4,board,.21));
    const solid=kind==='wigglewood';
    const extra=root?cross:kind==='grongle'?bars:solid?k.repeat(4,i=>k.panel(2,2+i*3.7,12,3.8,board,.31)):'';
    if(top&&solid)return k.fill(bark)+k.scale(.125,.125,body[0][0])+extra;
    return (top?'':k.fill(bark))+k.scale(.125,.125,body[top?0:1][0])+(top?extra:'');
  },top&&kind!=='wigglewood'?'cutout':'opaque');
  add(kind+'_trapdoor',k=>{
    const bars=k.repeat(2,i=>k.panel(5.21+i*4,1,1.55,14,board,.27));
    const cross=k.repeat(2,i=>k.spin(i*90+45,8,8,k.panel(-1,7,18,2,board,.29)));
    const slats=kind==='grongle'?k.spin(90,8,8,bars):kind==='smogstem'?bars:cross;
    const solid=kind==='wigglewood';
    return (solid?timber(k,board,{}):slats)+k.repeat(4,i=>k.spin(i*90,8,8,
      k.panel(0,0,16,2.91,board,.39)+k.bauble(1.42,1.41,.62,iron)));
  },kind==='wigglewood'?'opaque':'cutout');
}
add('rogdoric_ancient_root_side',k=>k.tile('timber',{color:'473832',bark:true,angle:90,seed:48,boards:6,depth:18})+
  k.pen('M6 2L4 5 5 7 4 9 7 14M11 4L10 8 12 10','87b7e1',1.16));
for(const [name,c] of [['mogmoss_rug','48691f'],['blue_mogmoss_rug','117270']])
  add(name,k=>k.tile('rock',{color:c,aggregate:true,count:39,depth:18}));
for(const [name,c,flower] of [['amorous_bristle','3d7567','ed6698'],['miserabell','277678','73cee8'],
  ['butterbunch','536241','ffeda1']])cut(name,k=>name==='butterbunch'?k.repeat(3,i=>
    k.place(3.7*i,6-i%2*3,8,10+i%2*3,k.tile('vegetation',{plant:'flower',color:c,bloom:flower,seed:74+i}))):
  k.tile('vegetation',{plant:'flower',color:c,bloom:flower,seed:97,petals:8}));
for(const bean of [false,true])for(let age=0;age<4;age++)cut((bean?'underbean':'blisterberry')+'_bush_'+age,
  k=>k.scale(.125,.125,k.use('extension/world').growth({species:'Berries',seed:bean?33:59,stage:1+age*2,
    color:bean?'39483e':'5c716b',accent:bean?'929449':'f36b2b',depth:21,density:4})));
for(const [name,c,stem] of [['blood','f7dfd2','898364'],['indigo','4c74c4','25458a'],
  ['ink','251c38','ddd7ba'],['veil','38272c','ced7de'],['puff','907754','665337']]) {
  const marks=k=>k.repeat(7,i=>k.disk(2+i*5%13,2+i*3%13,.83+i%3*.43,name==='blood'?'a32536':'594379',6));
  add(name+'_mushroom_cap',k=>k.stone(c,13,10)+(['ink','blood'].includes(name)?marks(k):''));
  if(name!=='ink')add(name+'_mushroom_stem',k=>k.tile('timber',{color:stem,bark:true,boards:6,angle:90,depth:15}));
  cut(name+'_mushroom',k=>{
    const small=name==='puff',hang=name==='ink'||name==='veil';
    const cap='M1 7L2 4 6 1 10 1 14 4 15 7 12 8 5 8Z';
    const body=k.pen('M8 16L7 12 8 6',k.shade(stem,-41),3.7)+k.pen('M8 16L7 12 8 6',stem,2.68)+
      k.pen('M7.3 15L6.3 12 7.3 6',k.shade(stem,31),.58)+k.pen(cap,k.shade(c,-45),.72)+
      k.crop(k.fill(c)+k.gleam(1,2,8,5)+(['blood','ink'].includes(name)?marks(k):''),cap)+
      (hang?k.repeat(4,i=>k.leaf(2.5+i*3.61,6,0,4+(i%2),.89,c)):'');
    return small?k.place(4,8,8,8,body):body;
  });
}
for(let i=0;i<3;i++)add('engorged_blood_mushroom_cap'+(i?'_'+(i+1):''),k=>k.stone('f0d9d5',17)+
  k.repeat(6,j=>k.bauble(2+(j*5+i*3)%12,2+(j*2+i*3)%12,1.46+j%2*.38,'a32d46')));

function flower(k,tall,young,bulb,ditch) {
  const x=young?9:ditch?6:10,y=young?9:4;
  const c=ditch?'46603f':'c6c6c6';
  if(bulb)return k.bauble(x,y,young?.93:ditch?1.97:2.54,ditch?amber:'cdd8ff',true);
  const line='M8 16L8 14 6 11 '+(young?'7.6 9.8 ':'8 8 ')+x+' '+y;
  return k.pen(line,k.shade(c,-29),1.2)+k.pen(line,c,.75)+k.leaf(7,12,5,-2,1.24,c)+
    k.leaf(7,11,-3.76,-3.68,1.34,c)+(tall?k.leaf(8,15,5,-6,1.23,c):'');
}
for(const name of ['shimmerweed','tall_shimmerweed','ditchbulb_plant','ditchbulb_plant_ungrown']) {
  const tall=name.startsWith('tall'),young=name.endsWith('ungrown'),ditch=name.startsWith('ditch');
  cut(name+(tall?'_top':''),k=>flower(k,tall,young,false,ditch));
  cut(name+'_bulb',k=>flower(k,tall,young,true,ditch));
}
cut('tall_shimmerweed_bottom',k=>k.pen('M8 16L7 9 9 4 8 0','c6c6c6',1.11)+
  k.repeat(4,i=>k.leaf(8,14-i*2,i%2?5:-5,-5,1.34,'979797')));
for(const top of [true,false])cut('tall_deepturf_'+(top?'top':'bottom'),k=>
  k.move(0,top?0:-16,k.scale(1,2,k.tile('vegetation',{plant:'grass',color:'bebebe',density:13}))));
for(const stem of [true,false]) {
  const vine='droopvine'+(stem?'_plant':'');
  cut(vine,k=>k.pen('M8 0L8 3 10 6 7 9 8 '+(stem?16:12.5),'9a9a9a',1.17)+k.repeat(6,i=>
    k.leaf(8,1+i*1.58,i%2?5:-4.91,3.89,1.63,'b6b6b6')));
  cut(vine+'_glowy',k=>k.repeat(3,i=>k.bauble([5.42,11.46,8][i],3.8+i*4.15,1.04,'aabaff',true)));
  cut('hanging_grongle_leaves'+(stem?'_top':''),k=>k.repeat(5,i=>
    k.sprig(2+i*3,0,i%2?-1.2:1.6,stem?16:11+i%3*2,1.76,'427d32',i+36)));
  cut('mushroom_veil'+(stem?'':'_end'),k=>k.repeat(4,i=>k.move(i*4,0,
    k.pen('M2 0L1 5 3 9 2 '+(stem?16:13),'e9cfbe',1.7)+k.leaf(2,6,i%2?4:-3,4,.9,'fff2e1'))));
  cut('glitterkelp'+(stem?'_plant':''),k=>k.animate(7,{frametime:5},i=>{
    const sway=Math.sin(k.tau*i/7);
    return k.pen('M8 16L'+(8+sway)+' 9 8 '+(stem?0:4),'ae5415',1.06)+k.repeat(stem?6:5,j=>{
      const x=8+sway*Math.sin((14-2*j)*Math.PI/16),dir=j%2?1:-1;
      return k.leaf(x,14-2*j,dir*(4.1+sway),-3.53,1.47,'e49024')+
        k.bauble(x+dir*3.19,11.24-j*2,.57,'ffd674',true);
    });
  }));
}
cut('seeping_ink',k=>k.repeat(5,i=>k.leaf(4+i*2,-2,i%2?-1:1,[8,6,16,9,5][i],2.3,'14141d')));
cut('shard_torch',k=>k.panel(7,7,2,9,'76542b',.27)+k.panel(7,8,2,1.2,iron,.18)+k.bauble(8,7,2,red,true));
cut('cloggrum_bars',k=>k.repeat(4,i=>k.panel(1+4*i,-1,2,18,iron,.29))+
  k.panel(7,-1,2,18,iron,.29)+k.panel(-1,7,18,2,iron,.24)+k.bauble(8,8,.78,'705348'));
add('undergarden_portal',k=>k.animate(32,{},i=>k.tile('fluid',{seed:75,phase:i/32,color:'073928',
  glow:'176541',bands:4,bubbles:0,depth:32})));
add('utherium_growth',k=>k.tile('rock',{count:10,stretch:.64,color:'cc4649',depth:39,aggregate:true}));
for(const name of ['boomgourd','gloomgourd']) {
  const c=name==='boomgourd'?'57592b':'473254';
  add(name+'_side',k=>k.tile('timber',{color:c,angle:90,boards:5,bend:1,depth:15,groove:3}));
  add(name+'_top',k=>k.stone(c,13)+k.repeat(7,i=>k.spin(i*360/7,8,8,k.leaf(8,8,1,-7,1.51,k.shade(c,6))))+
    k.disk(8,8,2.19,'4b4726',6));
}
for(const [name,c] of Object.entries({carved_gloomgourd:'190f23',gloom_o_lantern:amber,gloom_o_lantern_shard:red}))
  add(name,k=>{
    const eye=k.p([[1,8],[1.7,4],[3.6,1.7],[6.4,5],[6.3,8.5]],'180e20')+
      k.p([[1.6,7.7],[2.2,4.3],[3.6,2.6],[5.9,5.2],[5.6,8]],c);
    const grin=[[1,11],[4,10],[6,11],[8,9],[10,11],[13,10],[15,12],[13,14],[10,13],[8,15],[5,13],[2,14]];
    return k.tile('timber',{color:'473254',angle:90,boards:5,bend:1,depth:15,groove:3})+
      eye+k.move(16,.4,k.scale(-1,1,eye))+k.move(0,-.56,k.p(grin,'180e20'))+k.p(grin,c);
  });
for(const on of [true,false])add('denizen_totem_'+(on?'active':'inactive'),k=>{
  const eye=k.disk(3.72,5.36,2.94,'201211',7)+k.disk(3.72,5.65,2.33,'130e0f',7)+
    (on?k.bauble(3.72,5.65,1.97,'99eadb',true):'')+k.leaf(.5,4,6,-2,1,'593827');
  return k.tile('timber',{bark:true,angle:90,color:'482e24',depth:14})+eye+k.move(16,0,k.scale(-1,1,eye))+
    k.panel(5.37,8,5.3,7,'301a15',1)+k.panel(6.09,8.81,3.8,5.41,'160e10',.56);
});
add('denizen_totem_top',k=>k.tile('timber',{endgrain:true,color:'4a3026'}));
add('smog_vent_side',k=>k.stone('23362c',12)+k.repeat(2,i=>k.leaf(1,9+i*3,14,-3,1.55,'1c1f20')));
add('smog_vent_top',k=>k.stone('25292d',17)+k.repeat(5,i=>k.disk(8,8,7-i,'16191e',8+i,13)));

function atlas(name,size,paint) {
  add(name,k=>k.atlas(paint(k),size),'mapped');
}
for(const many of [false,true])atlas('depthrock_pebble'+(many?'s':''),32,k=>{
  const areas=many?[[0,0,6,6],[0,6,6,6],[0,12,6,4],[6,0,5,5],[6,5,5,5],[6,10,6,4],[6,14,5,3],
    [11,0,6,4],[11,4,6,4],[11,14,5,3],[12,8,5,3],[12,11,5,3]]:
    [[14,0,8,8],[14,8,8,8],[14,16,8,6],[22,0,8,6],[22,6,8,6],[22,12,8,6]];
  return areas.map(([x,y,w,h],i)=>k.r(x,y,w,h,'243128')+k.panel(x,y,w,h,i%2?'384837':'40523b',.48)+
    k.p([[x+.6,y+.55],[x+w*.62,y+.62],[x+w*.41,y+1.04],[x+.78,y+1.45]],'536651')).join('');
});
atlas('cloggrum_lantern',32,k=>{
  const metal='72523f';
  const box=(x,y,w,h)=>k.r(x,y,w,h,metal)+k.panel(x,y,w,h,iron,.32);
  const lens=(x,y,h)=>box(x,y,8,h)+k.panel(x+.73,y+.73,6.54,h-1.46,'ffad42',.56)+
    k.bauble(x+4,y+h/2,2.31,'ffea9b',true)+k.gleam(x+1,y+1,6,h-2);
  return box(0,0,5,3)+k.repeat(3,i=>box(6+i*3,0,2,2)+box(6+i*3,3,2,3)+box(1,4+i*3,5,2))+
    box(6,10,2,2)+box(9,7,2,3)+lens(15,0,8)+lens(24,0,8)+lens(15,9,10)+
    k.repeat(2,i=>box(24,9+9*i,8,8)+k.disk(28,13+9*i,3,metal,8)+k.bauble(28,13+9*i,1.34,iron));
});
for(const [state,glow] of [['inactive','24231b'],['infusing_rogdorium','6c9ed6'],['infusing_utherium',red]])
  atlas('infuser_'+state,64,k=>{
    const {panel,r,repeat,move,leaf}=k;
    const stone=(x,y,w,h)=>r(x,y,w,h,'142017')+panel(x,y,w,h,'253125',.48);
    const altar=move(16,0,stone(0,0,16,16)+repeat(4,i=>k.spin(90*i,8,8,
      panel(6,0,4,6,moss,.48)+k.bauble(8,2,.98,'b7c549')))+k.disk(8,8,5.56,'6c7c31',8)+
      k.disk(8,8,4.72,'151714',9)+k.bauble(8,8,3.98,glow,state!=='inactive'));
    return altar+stone(32,0,16,16)+stone(4,0,8,4)+repeat(4,i=>stone(i*4,4,4,12)+
      panel(i*4+1.25,4,1.5,12,'425431',.29)+stone(i*16,16,16,4)+panel(i*16+5,16,6,4,'526929',.48)+
      k.bauble(i*16+8,18,1.31,'9ba852'))+stone(10,20,12,10)+stone(22,20,12,10)+
      stone(0,30,44,4)+repeat(8,i=>move(i%4*8,34+(i>>2)*6,repeat(4,j=>
        leaf(1+2*j,-.06,j%2?.67:-.58,2+(i+j)%4,1.02,j%2?'5c752d':'81973d'))));
  });
atlas('depthrock_bed',64,k=>k.repeat(2,i=>k.move(0,i*25,
  k.r(9,0,32,9,'253421')+k.r(0,9,50,16,'253421')+k.panel(9,0,16,9,'435a38',.61)+
  k.panel(9,9,16,16,'536f34',1.02)+k.panel(0,9,9,16,'354728',.83)+k.panel(25,9,9,16,'354728',.83)+
  k.panel(34,9,16,16,'202c20',.74)+(i?k.repeat(4,j=>k.leaf(12+j*3,22,1,-8,1.77,'617f38')):
    k.panel(10,10,14,6,'789343',.87)))));
for(const [prefix,c] of [['','ffce19'],['rogdoric_','76cee5'],['utheric_',red]])
  atlas(prefix+'gronglet',64,k=>{
    const face=(x,y,w,h)=>k.r(x,y,w,h,k.shade(c,-37))+k.panel(x,y,w,h,c,.42);
    return face(12,0,8,12)+face(20,0,8,12)+face(0,12,40,4)+
      k.repeat(3,i=>k.bauble(16,2.7+3.37*i,1.75,k.shade(c,18),true))+
      k.repeat(4,i=>k.move(i<3?12+i*4:28,i<3?16:0,k.repeat(3,j=>k.leaf(0,2+j*4,2,.31,1.07,c))))+
      k.repeat(5,i=>k.move(24,16+i*2,k.repeat(2,j=>
        k.leaf(1.15+j*5.62,2,j?-.51:.51,-2,1,c))));
  });
module.exports=entries;
