const fs = require('node:fs')
const sharp = require('sharp')
const {createCanvas,loadImage} = require('@napi-rs/canvas')
const {sheet} = require('./renderer.js')
const [name,model,sizeText,normal,talking] = process.argv.slice(2)
const size = Number(sizeText)
if (!normal || !/^[a-z0-9 _-]+$/i.test(name) || !['slim','classic'].includes(model)
    || ![64,128,256,512,1024,2048,4096].includes(size)) throw Error('Check inputs against README.md')
const slim = model === 'slim'
fs.mkdirSync('out',{recursive:true})
async function render() {
  const data = []
  for (const [file,label] of [[normal,'Normal'],[talking,'Talking']]) {
    if (!file) continue
    const {width,height,format} = await sharp(file).metadata()
    if (width !== height || !['svg','png'].includes(format)) throw Error('Expected square PNG or SVG')
    const vector = format === 'svg'
    const density = vector ? Math.max(1,Math.round(72 * Math.min(size*4,8192) / width)) : 72
    const texture = sharp(file,{density}).resize(size,size,{kernel:vector?'lanczos3':'nearest'})
    const png = await texture.ensureAlpha().png().toBuffer()
    if (png.length > 2000000) console.warn('Check DynamicSkins file limit for '+label)
    const stem = 'out/'+name+'-'+label+'-'+size
    fs.writeFileSync(stem+'.png',png)
    const canvas = createCanvas(1560,960)
    sheet(canvas,await loadImage(png),slim,-32,name+'   /   '+label)
    fs.writeFileSync(stem+'-Preview.png',canvas.toBuffer('image/png'))
    data.push('data:image/png;base64,'+png.toString('base64'))
  }
  const renderer = fs.readFileSync(__dirname+'/renderer.js','utf8')
  const html = `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name}</title>
<style>
body{background:#0d1925;color:#fbe5bd;font:16px system-ui;margin:0;text-align:center}
canvas{width:min(100%,130vh);display:block;margin:0 auto 12px}
label{display:inline-block;margin:8px}input{accent-color:#e3b36d;vertical-align:middle}
</style>
<canvas width="1560" height="960"></canvas>
<label>Angle <input id="angle" type="range" min="-180" max="180" value="-32"></label>
<label><input type="checkbox" id="layers" checked> Outer layers</label>
${talking?'<label><input type="checkbox" id="speech"> Talking</label>':''}
<script>
${renderer}
const images = ${JSON.stringify(data)}.map(url => {const image=new Image();image.src=url;return image})
function refresh() {
  const index = document.querySelector('#speech')?.checked ? 1 : 0
  sheet(document.querySelector('canvas'),images[index],${slim},Number(document.querySelector('#angle').value),
    '${name}   /   '+(index?'Talking':'Normal'),document.querySelector('#layers').checked)
}
Promise.all(images.map(image=>image.decode())).then(()=>{
  document.addEventListener('input',refresh)
  refresh()
})
</script></html>`
  fs.writeFileSync('out/'+name+'-'+size+'.html',html)
}
render().catch(error => {console.error(error);process.exitCode=1})
