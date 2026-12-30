const marker=require('../../Workshop/waypoints.cjs')
const names={
 waypoint_death:'skull',waypoint_death_old:'x',waypoint_default:'pin',waypoint_default_outside:'triangle_full',
 waypoint_home:'house_full',waypoint_spawn:'spawn',waystone:'loadstone'
}
module.exports=()=>key=>marker(names[key]||key.replace('compass_',''))
