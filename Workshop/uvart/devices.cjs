const {path,at,rect,scale,repeat,ramp,bevel}=require('../surface.cjs')
const {ink,ivory,stroke,rune}=require('./materials.cjs')
const glyphs={
 loot:'M3 5H13V12H3ZM3 8H13M8 7V9',
 brittle:'M3 9L9 3 12 6 6 12ZM2 9L4 8M12 3L13 5',
 dark_heart:'M8 6L5 4 2 7 8 12 14 7 11 4Z',
 listener:'M11 10Q7 15 4 9Q1 3 8 3Q13 3 10 7L7 8 9 10',
 snapper:'M2 9L4 4 9 3 13 6 8 7 5 9 8 10 13 8 11 12 6 13Z',
 temple:'M2 7L8 3 14 7ZM3 12H13M5 7V12M8 7V12M11 7V12',
 transmission:'M2 9L8 3 13 8 8 13ZM9 6L13 2M6 8L8 10',
 ward:'M3 4L8 6 13 4 12 10 8 13 4 10ZM6 8H10',
 wayfinder:'M2 8L8 3 14 8 8 13ZM10 5L6 11 9 9Z'
}
function pot(key){
 const name=key.split('/').pop().split('_pottery_pattern')[0],sign=glyphs[name]
 const m=ramp(name==='loot'?'#af5933':'#805345')
 return at(1,0,bevel(m,14,16)+rect(.5,1,13,1,m[4])+rect(.5,13,13,1,m[1]))+
  at(0,.45,stroke(sign,m[4],1.45))+stroke(sign,m[0],1.45)
}
function monitor(key){
 if(key.endsWith('not_found'))return ['#bfc4c6','#fdf54c','#30e9e1','#f348c4','#344ce0'].map(
  (c,i)=>rect(2.8*i,0,2.8,11,c)).join('')+rect(0,11,14,3,ink)+rect(4,11,3,3,ivory)
 if(key.endsWith('inactive'))return path(ink,'M3 1L12 7 3 13Z')+path('#d5e1e6','M4 3L10 7 4 11Z')
 if(key.endsWith('select_camera'))return bevel(ramp('#a8b2b6'),14,14)+repeat(3,y=>repeat(4,x=>
  rect(2+2.8*x,2+y*3.7,2,1.65,y?'#54566a':ink)))
 return path('#595d6a','M2 4H9V6L12 4V10L9 8V10H2Z')+stroke('M2 2L12 12M2 12L12 2','#e22f30',2)
}
const sockets={in:require('./ports_in.json'),out:require('./ports_out.json')}
const hues={
 basic:'#87b1b8',blazing:'#ffb51f',hardened:'#d9803f',niotic:'#3cdff5',nitro:'#f45224',
 spirited:'#68ed40',starter:'#dad1be',filled:'#3ccd43',on:'#33eb8e'
}
function terminal(key){
 if(!key.includes('/energy_cable_'))return ''
 const [,tier,mode]=key.match(/energy_cable_(\w+)_(in|out|all)$/)
 const parts=[]
 for(const name of ['in','out']){
  const live=mode==='all'||name!==mode
  const c=live?hues[tier]:ink
  for(const [x,y,w,h] of sockets[name]){
   const b=rect(x,y,w,h,c)
   parts.push(b+(live?at(x+w/2,y+h/2,scale(w*.46,h*.46,rune(ivory))):''))
  }
 }
 return parts.join('')
}
module.exports={pot,monitor,terminal,hues}
