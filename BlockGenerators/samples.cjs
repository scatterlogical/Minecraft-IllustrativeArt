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
const samples={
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
