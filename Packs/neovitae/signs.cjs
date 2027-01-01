'use strict';
// Registers use the same outline for the physical engraving and its unshaded outer layer.
const glyphs={
  acceleration:['7ceaff','196ea1','M34 16L30 48 34 67 24 107M15 34L52 32M18 62L45 56M46 103L57 77 55 27 91 26 108 18'+
    'M57 48L94 46 108 52M75 50L94 72 102 106M62 82L78 87'],
  capacity:['ffed62','ca2318','M25 19L28 37 42 47 64 43 82 48 100 33 102 21'+
    'M26 62L28 86 45 100 69 104 93 96 103 74 99 60'+
    'M44 47L58 63 78 75 90 94M86 44L71 61 50 75 38 94'],
  capacity_augmented:['fb4835','8f161f','M24 24L72 21 105 24 104 42 52 41 22 44ZM43 43L39 86 44 107 75 109 94 104'+
    'M44 65L72 66 85 54M39 97L24 101 17 110'],
  charging:['dbf293','147060','M37 23L49 28 46 78 37 108M95 23L81 28 86 77 93 110M48 33L60 39 78 34M43 97L62 89 89 97'+
    'M18 38L26 45 21 52M109 42L104 50M20 78L28 85M106 83L114 74'],
  dislocation:['859afa','30369e','M39 110L29 86 32 47 48 27 61 21 83 30 99 54 97 84 105 106M60 21L69 35 64 54 48 68'+
    ' 55 77 68 71 65 60M64 74L75 89 95 91M31 91L51 88'],
  efficiency:['ff97e5','8a345c','M22 38L31 23 46 22 56 34 52 53 62 77 48 94 37 97'+
    'M56 34L74 24 97 36 105 60 95 95 78 111'],
  orb:['50f8f3','118988','M64 25L84 29 99 43 104 65 98 85 82 100 58 103 35 93 25 74 27 49 39 33Z'],
  sacrifice:['f6493e','701621','M60 18L64 31 79 61 72 86 51 104 36 99 33 87M17 44L25 53 44 35 64 36 80 29 104 49'],
  sacrifice_self:['fff65a','8d7717','M25 17L29 46 22 79 12 63M23 73L43 60 55 39 73 39 99 68 106 84M12 34L43 44 45 65'+
    'M87 28L104 26 108 41M46 79L79 77M25 105L41 98M55 105L72 94M90 93L104 106'],
  speed:['f0fdff','597f87','M17 35L33 21 54 25 36 30M17 54L31 65 69 31 80 36M27 101L48 70 84 50 107 25M50 108L61 89'+
    ' 86 67 108 59M76 111L92 87 111 80M22 92L37 109']
};
function rune(t,name,tier,emissive) {
  const {use,trim,ink,move,shade}=t;
  const color=tier?'685854':'696462';
  const block=use('cut')({color,width:9,depth:24})+(tier?trim({color:'601923',depth:20,width:9}):'');
  if(!name)return block;
  const [hot,cool,signature]=glyphs[name];
  const mark=ink(signature,'ffffff',7).replace('stroke="#ffffff"','stroke="url(#chisel)"');
  const light='<defs><linearGradient id="chisel" x1="20%" x2="60%" y1="0%" y2="100%">'+
    '<stop stop-color="#'+hot+'"/><stop offset="1" stop-color="#'+cool+'"/></linearGradient></defs>'+mark;
  if(emissive)return light;
  const carving=move(1,2,ink(signature,shade(color,27),14))+ink(signature,'261923',12);
  return block+carving+light;
}
const ritual={
  air:['fff990','M37 68L62 38 91 77 36 78ZM39 61L88 59'],
  earth:['53c749','M37 49L89 48 67 85ZM34 60L92 62'],
  fire:['ed4b29','M34 80L60 38 70 46 92 81Z'],
  water:['50bafb','M35 48L89 48 64 85Z'],
  tenebrae:['da6ccc','M89 40L61 45 44 52 48 68 69 81 76 69 65 58 54 64 40 85'],
  deus:['ffad39','M84 43L52 45 48 66 55 78 73 77 77 59 63 56 56 66 42 86'],
  master:null,plain:null
};
function shrine(t,name) {
  const {use,bevel,ink,shade,move,trim}=t;
  const field=ritual[name];
  const pedestal=use('cut')({color:'625d59',depth:22,width:8})+
    bevel(23,25,82,79,7,7,field?'3b3539':'413e44',-22);
  if(name==='master')return use('cut')({color:'474348',width:12,depth:26})+
    trim({color:'77706a',width:4,depth:32,recess:true});
  if(!field)return pedestal;
  const [color,d]=field;
  return pedestal+move(0,3,ink(d,shade(color,-63),9))+ink(d,color,7)+move(-1,-2,ink(d,shade(color,39),2));
}
module.exports=add=>{
  for(const name of Object.keys(glyphs))for(const tier of [false,true])for(const glow of [false,true]) {
    add('rune_'+(tier?'2_':'')+name+(glow?'_e':''),t=>rune(t,name,tier,glow),glow?'cutout':'opaque');
  }
  add('rune_blank',t=>rune(t,null,false,false));
  for(const element of Object.keys(ritual)) {
    add((element==='plain'?'':element+'_')+'ritual_stone',t=>shrine(t,element));
  }
  add('sanguine_deus_block',t=>t.use('cut')({color:'5e5450',depth:22,width:8})+
    t.disk(64,64,49,'502123',10,-23)+t.disk(64,64,41,'c88421',10,40)+t.disk(64,64,34,'981924',10,35)+
    t.ink('M36 78L61 33 70 47 82 63 92 78ZM32 88L53 91 90 88','ffbf3c',6)+
    t.jewel(62,61,9,'fd7225'));
};
