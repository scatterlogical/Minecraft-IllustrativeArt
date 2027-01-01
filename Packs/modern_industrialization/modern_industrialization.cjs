const {materials,timing}=require('./miData.cjs')
module.exports=(kit,paths)=>{
  const draw=require('./foundry.cjs')(kit)
  const {raw,color,dust,flakes,amber,gearParts,around,at}=draw
  const out={}
  const names=Object.keys({...materials,netherite:1}).sort((a,b)=>b.length-a.length)
  const items=require('./miItems.cjs')(draw)
  const blocks=require('./miFactory.cjs')(draw)
  const rest=require('./miExtra.cjs')(draw,items,blocks)
  for(const path of paths){
    const tail=path.slice(path.indexOf('/')+1)
    const key=names.find(k=>tail.startsWith(k+'_'))
    const suffix=key&&tail.slice(key.length+1)
    const render=i=>{
      if(path.startsWith('item/')){
        if(tail.startsWith('raw_')&&!tail.endsWith('bucket'))return raw(color(tail.slice(4)))
        if(tail==='fire_clay_dust')return dust(color(key))+flakes(amber,[[47,70,-20,.36],[73,54,24,.3]])
        if(gearParts[suffix])return gearParts[suffix](color(key))
        return items(tail,i)
      }
      return rest(path,i)
    }
    if(timing[path]){
      const [frames,frametime]=timing[path]
      const animation={frametime}
      if(frames===20)animation.frames=Array.from({length:38},(_,i)=>i<20?i:38-i)
      out[path]={body:around(frames,i=>at(0,128*i,render(i))),w:128,h:frames*128,mcmeta:{animation}}
    }else{
      const v=render(0)
      out[path]=typeof v==='string'?{body:v,w:128,h:128}:v
    }
  }
  return out
}
