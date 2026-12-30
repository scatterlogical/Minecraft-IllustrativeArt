// Native UV coordinates are independent of raster density. Each stamp draws within its assigned cell.
const {ink,box,group,trace,palette,blend,shine,dim,on,scale,rot,repeat,fill,alpha,ring,dot,path,full,
  stone,well,strip,frame,stud,pin,spark}=require('./enamel.cjs')
const {button,icon}=require('./signs.cjs')
const illustration=require('./illustrations.cjs')
const patterns=require('./patterns.cjs')
const panelArt=require('./panel_art.cjs')
const viewCamera=require('./view_camera.cjs')
function widget(type,w,h,key){
  const [name,state]=type.split(':'),c=palette(state)
  const local=body=>full(w,h,body)
  const swatch=state?c:palette('paper')
  const m=Math.min(w,h)
  const label=(glyph,style)=>on((w-m)/2,(h-m)/2,full(m,m,button(glyph,style)))
  const panel=panelArt(name,state,c,w,h,key)
  if(panel!==null)return panel
  switch(name){
    case 'viewCamera':return viewCamera(state,palette('light'),w,h)
    case 'response':{
      const term=state==='incremental'?'M12 4H3L9 12L3 20H12':'M6 4L3 20M12 10L5 15L10 20'
      const expression=term+'M15 12L21 20M15 20L21 12'
      return local(path(expression,ink,4.5)+path(expression,palette('white'),2.6))
    }
    case 'slots':{
      const cell=well(18,18,'#877d81')
      return repeat(h/18,j=>repeat(w/18,i=>on(i*18,j*18,cell)))
    }
    case 'screen':return well(w,h,'#211f2c')
    case 'panel':case 'slate':case 'machineFace':return stone(w,h,swatch)
    case 'well':return well(w,h,state?c:'#877d81')
    case 'border':return frame(w,h,state?c:'#e5d5b1')
    case 'stud':case 'knob':return local(stud(swatch))
    case 'tile':return box(0,0,w,h,swatch)+alpha(.32,patterns('fleck',c,w,h,key,state))
    case 'bar':case 'strip':case 'chalk':return strip(w,h,swatch)
    case 'spark':return local(spark(c))
    case 'slider':return strip(w,h,'#80604a')+on(w*.68,0,strip(w*.14,h,'#fff5e2'))
    case 'tintline':return repeat(w,i=>box(i,0,1,h,blend('#161421',c,i/(w-1))))
    case 'volumeRange':return alpha(.5,repeat(w,i=>box(i,0,1,h,blend('#f3241d','#46e531',i/(w-1)))))
    case 'altarMatrix':return repeat(11,j=>repeat(11,i=>on(i*8,j*8,well(8,8,'#211f2c'))))
    case 'factor':{
      const numeral={2:'M4 1H6V3H4V5H6',3:'M4 1H6V5H4M4 3H6',8:'M4 1H6V5H4ZM4 3H6'}
      const operator=state.startsWith('by')?path('M.5 2L2.5 4M2.5 2L.5 4',ink):
        path('M.5 3H2.5',ink)+dot(1.5,1.3,.55,ink)+dot(1.5,4.7,.55,ink)
      return scale(w/7,h/6,operator+path(numeral[state.at(-1)],ink))
    }
    case 'cycleTrade':return local(trace('M2 4L6 7Q16-2 22 10Q26 17 17 22L14 18Q22 10 12 9L10 10L13 13H2Z',
      dim(c),1.5,c)+fill('M3 7L6 9Q13 1 20 10Q13 4 7 11H3Z',shine(c)))
    case 'thumbtack':return local(pin(c))
    case 'star':return local(spark(c))
    case 'ribbon':{
      let art=stone(w,h,c)
      if(key.includes('disabled'))art+=alpha(.48,box(0,0,w,h,ink))
      if(key.includes('creative'))art+=alpha(.4,patterns('hatch',palette('gold'),w,h,key,state))
      if(key.includes('variant'))art+=on(w-h,0,full(h,h,button('gear','paper')))
      if(key.endsWith('_back'))art+=on(w*.25,0,full(w*.5,h,button('revert')))
      return art
    }
    case 'progress':{
      const active=/Hot/.test(state)
      const color=/red/i.test(state)?'#ed4741':/blue/i.test(state)?'#4fc4f2':/gold/i.test(state)?'#ffcc4d':
        /green/i.test(state)?'#5de09e':active?'#fffbe2':/dark/i.test(state)?'#4c3741':'#a19392'
      const arrow=trace('M1 8H14V2L23 12L14 22V16H1Z',dim(color),1,color)+
        fill('M2 9H15V4L21 11H2Z',shine(color,.56))+fill('M2 14H15V18L21 12L15 21V15H2Z',dim(color,.25))
      const degrees=state.startsWith('down')?90:state.startsWith('up')?-90:state.startsWith('left')?180:0
      return local(rot(degrees,arrow))
    }
    case 'stacked3':case 'stacked4':case 'tabs4':case 'tabs6':{
      const n=Number(name.at(-1)),nx=name==='tabs6'||(name==='tabs4'&&w>=40)?2:1
      const kw=w/nx,kh=h/(n/nx)
      return repeat(n,i=>{
        const shade=state==='dark'?['steel','off','dark','navy']:['light','paper','steel','off']
        return on((i%nx)*kw,Math.floor(i/nx)*kh,stone(kw,kh,palette(shade[i%4])))
      })
    }
    case 'speech':case 'speech+check':return stone(w,h,'#b3c2c7')+(name.includes('+')?label('check','green'):'')
    case 'tail':return local(trace('M1 2H23L12 21Z',ink,1.4,'#c0dce4'))
    case 'tab':return stone(w,h,swatch)+box(w*.08,h*.08,w*.85,h*.03,shine(swatch))
    case 'corners':return local(path('M1 6V1H6M18 1H23V6M23 18V23H18M6 23H1V18',swatch,1.2))
    case 'lens':case 'circle':return local(ring(1,1,22,22,11,swatch,1.3))
    case 'needle':return local(fill('M1 12L23 7V17Z',ink)+fill('M5 12L21 9V12Z',swatch))
    case 'blade':return local(repeat(12,i=>rot(i*30,fill('M8 6L10 1L13 5Z',swatch)))+
      ring(4,4,16,16,8,swatch,5))
    case 'scope':return local('<path fill-rule="evenodd" fill="#160f20" '+
      'd="M0 0H24V24H0ZM22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12Z"/>'+path('M2 12H22M12 12V22',ink,.35))
    case 'quads':case 'thirds':{
      const d=name==='quads'?2:3
      return alpha(.52,repeat(d-1,i=>box(w*(i+1)/d,0,.6,h,ink)+box(0,h*(i+1)/d,w,.6,ink)))
    }
    case 'dashes':return box(0,h*.37,w*.2,h*.26,swatch)+box(.8*w,h*.37,w*.2,h*.26,swatch)
    case 'parallels':return repeat(2,i=>box((i?.8:.06)*w,0,w*.13,h,swatch))
    case 'dashed':return '<g stroke-dasharray="1.2 .8">'+ring(.5,.5,w-1,h-1,.6,swatch,.76)+'</g>'
    case 'fireline':case 'firestrip':{
      const n=name==='fireline'?15:3
      return repeat(n,i=>on(i*w/n,0,full(w/n,h,button('fire',state||'orange'))))
    }
    case 'grid2':case 'grid3':case 'grid3v':case 'grid4':case 'crossStud':{
      const n=name==='crossStud'||name==='grid3v'?3:Number(name.at(-1)),nx=name==='grid3v'||n===2?1:n
      return repeat(n,j=>repeat(nx,i=>name==='crossStud'&&i!==1&&j!==1?'':
        on(i*w/nx,j*h/n,scale(w/nx/24,h/n/24,stud(swatch)))))
    }
    case 'dye':return local(ring(2,2,20,20,3,'#dbc3a7',2)+on(4,4,scale(.66,.66,stud(c))))
    case 'rainbow':return local(repeat(12,i=>rot(i*30,fill('M9 1H15L14 6H10Z',
      palette('red orange gold lime green teal blue navy violet purple pink red'.split(' ')[i])))))
    case 'backslash':return local(rot(90,icon('slash','#ffe4b6')))
    case 'heart':{
      const shape='M12 22L3 13C-3 3 7-1 12 6C17-1 27 3 21 13Z'
      let art=trace(shape,ink,1.5,state==='outline'?'none':state?c:'#ff5662')
      if(state!=='outline')art+=fill('M4 9L5 5L9 5L7 7L6 10Z M18 14L20 9L19 13L13 19Z','#fff7ba')
      if(key.includes('hardcore'))art+=path('M6 11L10 13M18 11L14 13',ink,1.3)
      if(key.includes('half')||state==='half'){
        const half=trace('M12 22L3 13C-3 3 7-1 12 6Z',ink,1.4,c)
        return local(w<h*.7?scale(1.9,1,half):half)
      }
      return local(art)
    }
    case 'orb':case 'smoke':case 'shadow':return local(repeat(7,i=>dot(12,12,11.9-i*1.45,
      name==='orb'?shine(dim(c,.65),i*.105):dim(c,i/10))))
    case 'vines':case 'sky':case 'stars':case 'mist':case 'nebula':case 'filigree':case 'wave':case 'film':
    case 'book':case 'leafpage':case 'paper':case 'ledger':case 'planks':case 'barrel':case 'wood':
    case 'hatch':case 'checker':case 'mesh':case 'motes':case 'signboard':case 'banner':case 'leaves':
    case 'dual':case 'ticks':case 'spectrum':case 'gauge':case 'thermometer':case 'woodedge':case 'note':
    case 'panorama':case 'trim':case 'boss':case 'chain':case 'beads':case 'meter':case 'tank':
    case 'glass':case 'cycle':case 'crest':case 'cylinder':case 'brace':case 'turn':case 'dial':
      return patterns(name,c,w,h,key,state)
    case 'creature':case 'familiar':case 'dragon':case 'knight':case 'egg':case 'sprite':case 'bee':
    case 'nether':case 'endstone':case 'soil':case 'bat':case 'coins':case 'food':case 'bulb':case 'pie':
    case 'thread':case 'sketch':case 'sun':case 'rain':case 'storm':case 'dawn':case 'dusk':case 'moonrise':
    case 'moonset':case 'midnight':case 'crystal':case 'sigil':case 'padlock':case 'brewing':case 'toolbelt':
    case 'paddle':case 'live':case 'cheese':
    case 'pane':case 'cup':case 'pan':case 'pot':case 'pitcher':case 'ingot':case 'viewfinder':
      return illustration(name,c,w,h,key,state)
  }
  if(name.startsWith('!')){
    const active=state==='hot'||state==='green'||state==='red'||state==='purple'||state==='gold'
    const face=active?c:state==='off'||state==='dark'?palette('off'):palette('paper')
    return stone(w,h,face)+on(w*.11,h*.11,scale(.78,.78,label(name.slice(1),state)))
  }
  return label(name,state)
}
module.exports=function draw(kit,ns,key,recipe){
  const {w,h,parts,scale:density,mcmeta}=recipe
  const layer=parts.map(([type,x,y,u,v])=>on(x,y,widget(type,u,v,key))).join('')
  return {w:w*density,h:h*density,mcmeta,body:scale(density,density,layer),fixedResolution:!!mcmeta?.nine_slice}
}
