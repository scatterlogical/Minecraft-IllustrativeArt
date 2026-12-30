// Horizontal stripe order is stable across a badge, the body and moving Robit frames.
const colors={
 ace:'241d31 92949e fff6e4 8435a3',agender:'2a2631 bbb6c3 fcf4de 9bd88b fcf4de bbb6c3 2a2631',
 aro:'248353 9ad047 fff8e4 a6a5ad 252232',bi:'dc2774 dc2774 9345a4 3854c1 3854c1',
 enby:'ffe147 fff6da 9a5cce 291f34',gay:'177963 2cc1a4 93e4be fffaea 79b9e2 6354c0 422a8f',
 genderfluid:'fd8dbe fffbe8 b844cd 222032 426be3',lesbian:'ce3827 fb7c3d ffa77a fff3dd e974a7 b93d87 982456',
 pan:'fa417e ffd648 36b6ef',pride:'db343b f9823a fcd938 3ead56 3865c0 7f46ae',
 trans:'58c6e3 f8a3bf fffbe8 f8a3bf 58c6e3',poly:'e3429d 2ecd9a 3094dc',
 inter:'ffd347 8433b6 ffd347',queer:'ad73ca fdf8e8 599441',allay:'4adff4 c7f1f1 2368aa',
 robit:'dfe5e6 717b86 393951',helen:'db8337 7c4331 eaba60'
}
const hive={
 acebee:'ace',agenbee:'agender',arobee:'aro',beefluid:'genderfluid',beequeer:'queer',beesexual:'bi',
 enbee:'enby',gaybee:'gay',interbee:'inter',lesbeean:'lesbian',panbee:'pan',polysexbee:'poly',transbee:'trans'
}
module.exports=name=>colors[hive[name]||name].split(' ').map(c=>'#'+c)
