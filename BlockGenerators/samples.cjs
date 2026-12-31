const rock=require('./rock.cjs');
const ore=require('./ore.cjs');
const masonry=require('./masonry.cjs');
const timber=require('./timber.cjs');
const foliage=require('./foliage.cjs');
const panel=require('./panel.cjs');
const frame=require('./frame.cjs');
const device=require('./device.cjs');
const slate=rock({seed:152,color:'3b3a42',stretch:1.8,depth:15,rounded:0.29,
  gap:0.09,count:13,roughness:0.13,coreLight:10});
const rubble=rock({color:'665d57',seed:134,count:19,rounded:0.24,depth:18,variation:23,gap:0.09});
const iron=panel({color:'535353',studs:1,corner:6,shine:0.03});
const brass=panel({color:'ac7139',studs:2,rim:14});
const oak=timber();
const soil=require('./soil.cjs');
const granular=require('./granular.cjs');
const cover=require('./cover.cjs');
const cut=require('./cut.cjs');
const crystal=require('./crystal.cjs');
const ceramic=require('./ceramic.cjs');
const glass=require('./glass.cjs');
const fluid=require('./fluid.cjs');
const layers=require('./layers.cjs');
const edges=require('./edges.cjs');
const samples={
  Soil:{
    Loam:soil(),Coarse:soil({pebbles:4}),Rooted:soil({roots:6}),
    Mud:soil({color:'3a3637',count:13,seed:71}),Packed:soil({color:'835d54',count:21,seed:30}),
    Farmland:granular({color:'613e23',depth:37,stones:54,farmland:true})
  },
  Granular:{
    Sand:granular(),Dunes:granular({color:'d68c50',depth:23,bands:3}),
    Gravel:granular({color:'a29798',depth:37,stones:54,segmented:true}),
    Scree:granular({color:'716e74',depth:17,stones:23,grit:22}),
    Powder:granular({color:'efeef1',depth:9,bands:5}),Ash:granular({color:'797471',depth:11,bands:6,grit:11})
  },
  'Ground cover':{
    Grass:cover(),Meadow:cover({top:true,color:'a2a2a2'}),
    Snow:cover({growth:'snow',color:'bcf1ff',height:27,thickness:6}),
    Mycelium:cover({color:'906d8f',height:29,thickness:27,density:21,seed:7}),
    Moss:cover({top:true,growth:'moss',color:'518038',density:21}),
    Fringe:cover({overlay:true,color:'9d9d9d',height:31})
  },
  'Cut stone':{
    Smooth:cut(),Andesite:cut({color:'83806f',width:6,depth:22}),
    Sandstone:cut({color:'f4e2a3',depth:19}),Fluted:cut({finish:'pillar',color:'e7e4da'}),
    Capital:cut({finish:'seal',color:'ebe5dd',depth:9,width:4}),
    Carved:cut({finish:'coffer',color:'87827f',depth:24,width:7})
  },
  Crystals:{
    Amethyst:crystal(),Citrine:crystal({color:'e59134',glint:'fff2a7',count:5,seed:20}),
    Bud:crystal({height:76,count:1,color:'84b8bf',glint:'f1ffff'}),
    Geode:crystal({habit:'matrix'}),Fluorite:crystal({habit:'matrix',color:'308a82',glint:'8dffdc',bands:5}),
    Jewel:crystal({habit:'jewel',color:'87dddb',glint:'ecffff'})
  },
  Ceramics:{
    Clay:ceramic(),Oxide:ceramic({color:'994838',seed:36}),
    Curl:ceramic({color:'a63428',glaze:'de5645',pattern:'curl',depth:22}),
    Petal:ceramic({color:'17698d',glaze:'ffdf81',pattern:'petal'}),
    Knot:ceramic({color:'303477',glaze:'4a84db',pattern:'knot'}),
    Sun:ceramic({color:'388e92',glaze:'f4ebda',pattern:'star',sides:8})
  },
  Glass:{
    Clear:glass(),Ribbon:glass({edges:[true,false,true,false],width:5}),
    Rose:glass({glazing:'stained',color:'bc3645',opacity:0.32,shine:0.09}),
    Smoke:glass({glazing:'stained',color:'291b39',opacity:0.73,shine:0.065}),
    Frost:glass({glazing:'frost',opacity:0.76,color:'bddbf4'}),
    Leaded:glass({glazing:'leaded',width:4,trim:'4a4e56',opacity:0.52,shine:0.16})
  },
  Fluids:{
    Lava:fluid(),Water:fluid({color:'acacac',glow:'dedede',opacity:0.7,bubbles:0,bands:4,depth:10}),
    Current:fluid({color:'508eb6',glow:'abdfea',flow:true,bubbles:0,bands:7,bend:0.49,opacity:0.78}),
    Copper:fluid({color:'df562a',glow:'ffad4d',bubbles:7,flow:true,seed:45}),
    Oil:fluid({color:'343244',glow:'68717c',bubbles:5,depth:9,bend:0.57}),
    Mana:fluid({color:'305ac1',glow:'53efe5',bubbles:18,seed:18})
  },
  Layers:{
    Crucible:layers(),Vein:layers({base:'stone',overlay:'vein',accent:'66b8a3',shape:'full'}),
    Marquetry:layers({base:'planks',color:'805431',overlay:'glaze',accent:'366457',shape:'gem'}),
    Grille:layers({base:'iron',overlay:'lava',shape:'vent',inset:28}),
    Corners:layers({base:'planks',color:'75563c',overlay:'iron',accent:'747571',shape:'sash',inset:0}),
    Porthole:layers({base:'empty',overlay:'iron',accent:'888578',shape:'face',reverse:true})
  },
  Edges:{
    Chipped:edges(),Recess:edges({recess:true,color:'997969',seed:33}),
    Sill:edges({base:'brick',edges:[false,false,true,false],width:14,color:'b99b77'}),
    Rails:edges({base:'planks',color:'885931',edges:[false,true,false,true],width:9}),
    Moulding:edges({double:true,width:15,color:'c5bfad'}),
    Lip:edges({base:'iron',recess:true,double:true,width:9,color:'5d6264',depth:47})
  },
  Rock:{
    Stone:rock(),Granite:rock({color:'a45e4b',depth:39}),Chalk:rock({color:'ceccd0',depth:37}),
    Slate:slate,Rubble:rubble,Obsidian:rock({color:'32283c',count:10,depth:24,gap:0.1,bevel:0.43})
  },
  Ore:{
    Iron:ore(),Copper:ore({color:'ee784f',patina:'54917a',glint:'ffac74',seed:37}),
    Gold:ore({color:'efbf17',glint:'fff681',seed:234,count:9}),
    Malachite:ore({color:'27b28d',glint:'bbffba',sides:6,host:slate,seed:42}),
    Lapis:ore({color:'324ea1',glint:'769fea',aspect:1.4,sides:4,host:slate,seed:789}),
    Ruby:ore({color:'c42035',glint:'ff737e',count:12,scale:0.76,host:slate,seed:12})
  },
  Masonry:{
    Ashlar:masonry(),Broken:masonry({cracks:1,seed:51}),Moss:masonry({weather:1}),
    Fired:masonry({rows:4,columns:2,color:'934734',joint:3,depth:34,corner:2,edge:4,
      mortar:'c18d7f',variation:28}),
    Fortress:masonry({color:'45434e',rows:4,columns:2,edge:4,mortar:'24222b',seed:7}),
    Sandstone:masonry({color:'dfbf81',mortar:'957149',rows:4,edge:4,corner:4,seed:11,variation:20})
  },
  Timber:{
    Oak:oak,Spruce:timber({seed:12,color:'553b27',depth:16,knot:true}),
    Birch:timber({seed:11,color:'d0aa71',boards:3,groove:4}),
    Cedar:timber({color:'98513a',boards:4,angle:90,groove:3,seed:61}),
    Bark:timber({bark:true,angle:90,boards:7,depth:29,color:'674e2d'}),
    Endgrain:timber({seed:139,endgrain:true,color:'bf9a62',depth:24,turns:5.25})
  },
  Foliage:{
    Oak:foliage({density:5}),Birch:foliage({form:'broad',color:'a9ac94',density:5,seed:9}),
    Spruce:foliage({form:'star',density:6,color:'78876a',vein:false}),
    Maple:foliage({form:'maple',density:5,color:'bf5934',seed:102}),
    Willow:foliage({form:'spear',spread:50,angle:180,color:'839850',seed:9}),
    Laurel:foliage({form:'broad',density:6,size:0.87,color:'46745b',seed:62})
  },
  Panels:{
    Steel:panel(),Brass:brass,Copper:panel({color:'d46d42',studs:1,rim:18,corner:2,shine:0.14}),
    Cut:panel({color:'d67a4b',cut:2,studs:0,rim:6,corner:1,recess:false}),
    Gunmetal:iron,Verdigris:panel({color:'458879',studs:2,style:'square',corner:14,rim:14})
  },
  Frames:{
    Quarry:frame({fill:rubble}),Crate:frame({fill:oak,brace:true,trim:'85774f'}),
    Press:frame({fill:slate,color:'646465',trim:'9c9b94',width:17}),
    Channel:frame({fill:oak,color:'454344',edges:[true,false,true,false]}),
    Lattice:frame({fill:'',brace:true,plates:16,width:8,color:'99602d',trim:'ddad5a'}),
    Lintel:frame({fill:rubble,edges:[true,false,false,false],width:22,color:'97928e'})
  },
  Devices:{
    Cold:device({active:false}),Hot:device(),Radiator:device({vertical:false,slots:5,casing:brass,active:false}),
    Tank:device({kind:'tank',heat:'23979b',casing:iron}),
    Coupling:device({kind:'socket',heat:'eaae38',casing:brass}),
    Kiln:device({kind:'kiln',casing:frame({fill:rubble,plates:0}),trim:'87817d'})
  }
};
module.exports=samples;

