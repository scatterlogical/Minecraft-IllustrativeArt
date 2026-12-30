const portrait=require('../../Workshop/portraits.cjs')
const {at,scale}=require('../../Workshop/surface.cjs')
const entries={
 fin:'cachalot_whale:536081 hammerhead_shark:81acbd orca:384156:mask slabfish:bde1aa cod:c59767 dolphin:779fc1 '+
  'salmon:e27262 tropical_fish:ffb439:stripes tadpole:84644f thrasher:467d95:fang great_thrasher:235677:fang',
 bear:'capuchin_monkey:d39863:mask gorilla:54495b grizzly_bear:965934 raccoon:969097:mask',
 dragon:'crocodile:699534 swampjaw:71844d:fang amphithere:58c584 fire_dragon:dc432e:fang ice_dragon:7ad2f7:fang '+
  'lightning_dragon:9677ee:fang ender_dragon:453760:hostile sea_serpent:3f84ae:fang hydra:36725c:fang',
 bird:'crow:343449 hummingbird:62c299 roadrunner:996441:crest turkey:825039:crest zombie_chicken:8fad6f:crest '+
  'chicken:f0ead3:crest parrot:ea3749:crest stymphalian_bird:a28d6f adelie_penguin:34405b:mask cockatrice:dd9f43:crest',
 horn:'elephant:8d8b9c:trunk moobloom:ffc630:spark yak:75493f goat:eee9d7 sniffer:b45335:sick brute:a26a73:hostile',
 deer:'gazelle:c88547 moose:81512f deer:c7986f',
 slime:'mimicube:9357c8 deeper:4a946b slime:82cd51 shulker:a971c8 sploogie:9e65ac',
 duck:'duck:e6e5dc platypus:94634f',
 cat:'snow_leopard:d7d6cc:stripes skeleton_cat:ddd2bb zombie_cat:94b85f:sick cat:e69c53:stripes '+
  'starbuncle:ff8640:spark',
 dog:'fox:ef773f wolf:b5b1a9 skeleton_wolf:f5ebd2 zombie_wolf:8cac5d:sick foxhound:da3c30:hostile',
 frog:'warped_toad:298a99 booflo:5360aa frog:de854b quark_frog:86ba48 turtle:6eb64d toretoise:7e9062 gloomper:675188',
 gill:'axolotl:ff99bd hippocampus:43c7d4 siren:689ca7',
 ghost:'spectre:accdfe whirlisprig:7fd344:spark necromancer:6c4985:crown wraith:614582 ghost:c3e9ed '+
  'gorgon:4d9868 pixie:f887cd:spark quark_wraith:4c8988 blitz:e6f0fb blizz:92deff basalz:54444b',
 bug:'snail:c49370 endermite:7956af silverfish:919199 nautilus:eca99c scintling:d18e68:spark',
 pig:'hoglin:b98c6c:fang zoglin:c07878:sick zombified_piglin:dd9c88:sick rotbeast:876358:fang',
 horse:'donkey:8a7066 horse:b16e44 llama:eacc91 mule:6f513c skeleton_horse:e9e3c6 trader_llama:ffcda2:mask '+
  'zombie_horse:739965:sick camel:dfaa61',
 bot:'amadrone:f3c558 collector_drone:53c4b3 drone:e6d5b8 guard_drone:de504a harvesting_drone:87c95a '+
  'logistics_drone:6487c9',
 squid:'squid:474578 glow_squid:3cdad7:spark',crab:'crab:ea6041',long:'rabbit:c89976',bat:'bat:685059 phantom:444580',
 owl:'hippogryph:ab825b',stone:'stoneling:868d98 stoneborn:756878 forgotten_guardian:546585:spark nargoyle:8e748a',
 plain:'hostile:e04a51:hostile normal:c1dc97 mime:eae1ca:mask zombie_brute:699567:hostile cyclops:b89d79:cyclops '+
  'rattlesnake:b99644:fang bellringer:ce9958:crown dame_fortuna:d96683:crown bogged:99a879:sick drowned:589e9c '+
  'enderman:564067 forgotten:dec5af:mask wrapped:ebd7af:wrap dweller:9883bd masticator:754265:fang '+
  'muncher:928054:fang rotdweller:836975:sick rotling:625267:sick rotwalker:994345:sick'
}
const catalog={}
for(const [kind,names] of Object.entries(entries)){
 for(const entry of names.split(' ')){
  const [name,colour,detail]=entry.split(':')
  catalog[name]=[kind,colour,detail]
 }
}
module.exports=key=>{
 const name=key.split('/').pop()
 const data=catalog[key.includes('/quark/')&&catalog['quark_'+name]?'quark_'+name:name]
 if(!data)throw Error(key)
 const face=portrait(...data)
 return name==='axolotl'?{body:at(24,0,scale(1.375,1,face)),w:224,h:128}:face
}
