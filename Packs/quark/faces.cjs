const portrait=require('../../Workshop/portraits.cjs')
const {path,at,rect}=require('../../Workshop/surface.cjs')
const stripes={
 acebee:'28202f a5a5a5 ffffff 852c9e',agenbee:'1d1927 aaaaaa ffffff b1ee8a ffffff aaaaaa 1d1927',
 arobee:'33964d a8d477 ffffff 999999 28202f',beefluid:'fd77a5 ffffff b63fd1 222032 436ddd',
 beequeer:'b686d8 ffffff 598c27',beesexual:'d91a70 9d4d9e 245cc7',enbee:'ffeb47 ffffff a450da 222032',
 gaybee:'ff5440 ff9223 ffea3e 58ac54 3c7bea 8d40aa',helen:'fbd036 342334 fdba37',
 interbee:'fecd20 8943ac fecd20',lesbeean:'d33618 fd9752 ffffff d3609e ad175b',panbee:'fd2986 ffea30 289ff4',
 polysexbee:'f74099 27d483 3194ee',transbee:'5acefa f99fbb ffffff f99fbb 5acefa'
}
const tones={red:'e74d38',blue:'5488cc',green:'5eae5a',black:'564961',andesite:'91878c',basalt:'514f64',
 diorite:'d6d5cc',granite:'bc7768',jasper:'d65341',limestone:'cec285',marble:'eee4dc',slate:'5e667a',stone:'838488',
 shiba0:'d9803b',shiba1:'f0ddbf',shiba2:'4b4044',shiba_rare:'c59574'}
const coats={chicken:['faf1d8','c65541','645045','987365','4b4347','a1b8ce','ffcc58'],
 cow:['8f6253','443834','a6673a','deb689','fc94cd'],pig:['ffa392','ad7266','f7c096','72b9ee']}
module.exports=key=>{
 const [,species,variant]=key.split('/'),name=key.split('/').pop()
 if(key.includes('/bees/')){
  const colours=stripes[key.split('/').at(-2)].split(' ')
  const bands=colours.map((c,i)=>rect(35,62+i*31/colours.length,58,31/colours.length+.2,'#'+c)).join('')
  const drop=path("#481f24","M99 69Q132 109 99 119Q65 111 99 69Z")+
   path("#ffe55d","M99 77Q124 109 99 114Q74 109 99 77Z")
  return portrait('bug','f8b93b',name.startsWith('angry')?'hostile':'','ed4135')+
   at(0,-31,'<clipPath id="cap"><path d="M36 62H92V82H36Z"/></clipPath><g clip-path="url(#cap)">'+
    '<g transform="translate(0 22) scale(1 .64)">'+bands+'</g></g>')+
   (name.includes('nectar')?drop:'')
 }
 if(species==='crab')return portrait('crab',tones[name])
 if(species==='foxhound')return portrait('dog',tones[variant],name)
 if(species==='shiba')return portrait('dog',tones[name],name.endsWith('rare')?'spark':'mask')
 if(species==='stoneling')return portrait('stone',tones[name])
 if(species==='variants'){
  const family=name.replace(/(_shiny|[0-9]+)$/,'')
  const colour=coats[family]?.[Number(name.at(-1))-1]||coats[family]?.at(-1)||'90dffa'
  const kind={pig:'pig',cow:'horn',chicken:'bird',dolphin:'fin',rabbit:'long',llama:'horse'}[family]
  return portrait(kind,colour,name.endsWith('shiny')?'spark':family==='chicken'?'crest':'mask')
 }
 const special={forgotten:['plain','dbc9ac','mask'],frog:['frog','83ce42'],toretoise:['frog','909871'],
  wraith:['ghost','507f83'],wrapped:['plain','fbdea7','wrap']}
 if(!special[species])throw Error(key)
 return portrait(...special[species])
}
