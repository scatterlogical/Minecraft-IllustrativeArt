// Orthographic player viewer. Atlas coordinates use a 128-unit square.
function drawPlayer(context, atlas, slim, degrees, centerX, centerY, unit, layers = true) {
  const radians = degrees * Math.PI / 180
  const cosine = Math.cos(radians), sine = Math.sin(radians)
  const pitch = 6 * Math.PI / 180
  const size = atlas.width / 128
  const surfaces = []
  function project(x, y, z) {
    const depth = z * cosine - x * sine
    return [x * cosine + z * sine, y * Math.cos(pitch) + depth * Math.sin(pitch),
      depth * Math.cos(pitch) - y * Math.sin(pitch)]
  }
  function box(x, y, width, height, depth, u, v, expansion = 0) {
    const a = width / 2 + expansion, b = height / 2 + expansion, c = depth / 2 + expansion
    function face(origin, right, down, s, t, w, h, shade) {
      const p = project(x + origin[0], y + origin[1], origin[2])
      const r = project(...right), d = project(...down)
      if (r[0] * d[1] <= r[1] * d[0] + 0.000001) return
      surfaces.push({distance: p[2] + (r[2] + d[2]) / 2, paint() {
        context.save()
        context.setTransform(r[0] * unit / w, r[1] * unit / w, d[0] * unit / h, d[1] * unit / h,
          centerX + p[0] * unit, centerY + p[1] * unit)
        context.imageSmoothingEnabled = false
        context.drawImage(atlas, (u + s) * size, (v + t) * size, w * size, h * size, 0, 0, w, h)
        if (shade && !expansion) {
          context.fillStyle = 'rgba(12,15,31,0.16)'
          context.fillRect(0, 0, w, h)
        }
        context.restore()
      }})
    }
    face([-a,-b,c], [2*a,0,0], [0,2*b,0], depth, depth, width, height)
    face([a,-b,-c], [-2*a,0,0], [0,2*b,0], 2*depth+width, depth, width, height)
    face([-a,-b,-c], [0,0,2*c], [0,2*b,0], 0, depth, depth, height, true)
    face([a,-b,c], [0,0,-2*c], [0,2*b,0], depth+width, depth, depth, height, true)
    face([-a,-b,-c], [2*a,0,0], [0,0,2*c], depth, 0, width, depth)
  }
  const arm = slim ? 6 : 8
  function part(x,y,w,h,d,u,v,outerU,outerV) {
    box(x,y,w,h,d,u,v)
    if (layers) box(x,y,w,h,d,outerU,outerV,d === 16 ? 1 : 0.5)
  }
  part(0,-24,16,16,16,0,0,64,0)
  part(0,-4,16,24,8,32,32,32,64)
  part(-8-arm/2,-4,arm,24,8,80,32,80,64)
  part(8+arm/2,-4,arm,24,8,64,96,96,96)
  part(-4,20,8,24,8,0,32,0,64)
  part(4,20,8,24,8,32,96,0,96)
  surfaces.sort((first,second) => first.distance - second.distance)
  for (const surface of surfaces) surface.paint()
}

function sheet(canvas, atlas, slim, angle, name, layers = true) {
  const context = canvas.getContext('2d')
  const background = context.createLinearGradient(0,0,0,960)
  background.addColorStop(0,'#101d29')
  background.addColorStop(0.62,'#375761')
  background.addColorStop(1,'#0d1925')
  context.fillStyle = background
  context.fillRect(0,0,1560,960)
  context.textAlign = 'center'
  context.fillStyle = '#ffda93'
  context.font = 'bold 36px Georgia,serif'
  context.fillText(name,780,56)
  for (const [x,yaw,title] of [[266,0,'FRONT'],[780,angle,'DETAIL'],[1294,155,'BACK']]) {
    context.fillStyle = '#0e1b28'
    context.beginPath()
    context.ellipse(x,852,185,26,0,0,Math.PI*2)
    context.fill()
    drawPlayer(context,atlas,slim,yaw,x,493,11,layers)
    context.fillStyle = '#e7e4cc'
    context.font = 'bold 21px sans-serif'
    context.fillText(title === 'DETAIL' ? atlas.width+' PX   /   '+(slim?'SLIM':'CLASSIC') : title,x,920)
  }
}
if (typeof module !== 'undefined') module.exports = {drawPlayer, sheet}
