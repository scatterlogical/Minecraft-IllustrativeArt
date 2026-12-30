module.exports=kit=>{
 const f=require('../../Workshop/arcana.cjs')(kit)
 const {d,s,q,b,l,t,j,u,k,m,v,h,e,a}=f.c
 const minerals={...f.metals,coal:'444451',charcoal:'5a4d46',allthemodium:'f7b72a',aluminium:'ccdadf',
  bismuth:'d487af',base:'dbccb2',crimsoniron:'ad3955',emerald:'43bf73',ender:'24978c',lapis:'294db7',
  lead:'565c91',nickel:'baac74',osmium:'83aed5',platinum:'88d9ed',quartz:'f6ecdf',redstone:'de333e',
  silver:'bbccdc',tin:'a8bdc1',unobtainium:'a863d0',uranium:'9ec644',vibranium:'53e2bd',zinc:'91a593'}
 const mash={buried:'gem',desert:'spike',endcity:'eye',fortress:'fire',igloo:'frost',jungle:'plant',
  mansion:'earth',mineshaft:'gear',monument:'water',ocean:'wave',pillager:'blade',shipwreck:'down',
  stronghold:'portal',swamp:'mist',village:'life'}
 return key=>{
  if(key.endsWith('mash'))return f.dust(t)+f.place(38,5,55,f.rune(b,mash[key.split('_')[2]]))
  if(key.endsWith('pestle'))return f.rot(37,f.plate(s,53,8,22,111)+f.round(s,64,95,.46))
  if(key.endsWith('charcoal'))return f.part(d,'raw')
  if(key.endsWith('bezoar'))return f.round(h,64,64,1.08)+f.gem(l,58,55)
  if(key.endsWith('gallbladder'))return f.drop(l)
  if(key.endsWith('feather'))return f.leaf(j,34,114,31,2.53)
  if(key.startsWith('mob_effect'))return f.flask(v)
  const c=f.color(minerals,key.replace('calcinated',''))
  return f.dust(c)+(key.includes('calcinated')?f.place(43,6,48,f.fire(a)):'')
 }
}
